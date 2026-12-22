/**
 * 墙的状态存储：内存 state + data/wall.json 持久化。
 *
 * 持久化约定（BRIEF §4.1）：
 * - 原子写：先写同目录临时文件，再 rename 覆盖，避免半截文件；
 * - 防抖：每次变更后 200ms 内合并写盘，`flush()` / `close()` 可立即落盘；
 * - 启动加载：文件存在则读入；文件损坏则备份为 wall.json.corrupt-<时间> 并以空墙启动；
 * - 匿名保证：opinions 序列化时只保留白名单字段，永不写入任何作者信息。
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { deriveTodoStatus } from './validate.js';

export const SAVE_DEBOUNCE_MS = 200;
export const WALL_VERSION = 1;

const MOODS = ['casual', 'worry', 'suggest', 'vent'];
const STATUSES = ['todo', 'doing', 'done'];
const QUADRANTS = ['plan', 'do', 'later', 'quick'];
const HIDE_TAG = '⟦DW-HIDE/1⟧';

/** 空墙。 */
export function emptyState() {
  return { version: WALL_VERSION, members: [], ideas: [], todos: [], opinions: [] };
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function str(value, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function optionalIso(value) {
  if (typeof value !== 'string') return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function normalizeReactions(raw, kinds) {
  const source = isPlainObject(raw) ? raw : {};
  const reactions = {};
  for (const kind of kinds) {
    const entry = isPlainObject(source[kind]) ? source[kind] : {};
    const by = Array.isArray(entry.by)
      ? [...new Set(entry.by.filter((id) => typeof id === 'string' && id))]
      : [];
    // count 永远由 by 推导，避免文件里 count/by 不一致。
    reactions[kind] = { count: by.length, by };
  }
  return reactions;
}

function normalizeMember(raw) {
  if (!isPlainObject(raw) || typeof raw.id !== 'string' || !raw.id) return null;
  return {
    id: raw.id,
    name: str(raw.name),
    emoji: str(raw.emoji),
    color: str(raw.color),
    joinedAt: optionalIso(raw.joinedAt) ?? new Date(0).toISOString(),
    ...(raw.demo === true ? { demo: true } : {}),
  };
}

function normalizeIdea(raw) {
  if (!isPlainObject(raw) || typeof raw.id !== 'string' || !raw.id) return null;
  return {
    id: raw.id,
    text: str(raw.text),
    authorId: str(raw.authorId),
    createdAt: optionalIso(raw.createdAt) ?? new Date(0).toISOString(),
    updatedAt: optionalIso(raw.updatedAt) ?? optionalIso(raw.createdAt) ?? new Date(0).toISOString(),
    pinned: raw.pinned === true,
    reactions: normalizeReactions(raw.reactions, ['spark', 'fire']),
    ...(raw.demo === true ? { demo: true } : {}),
  };
}

function normalizeTodo(raw) {
  if (!isPlainObject(raw) || typeof raw.id !== 'string' || !raw.id) return null;
  const text = str(raw.text);
  const lines = text.split('\n');
  const fallback = STATUSES.includes(raw.status) ? raw.status : 'todo';
  const source = Array.isArray(raw.lineStatuses) ? raw.lineStatuses : [];
  const lineStatuses = lines.map((line, index) => (STATUSES.includes(source[index]) ? source[index] : fallback));
  const status = deriveTodoStatus(lineStatuses, lines);
  return {
    id: raw.id,
    text,
    authorId: str(raw.authorId),
    status,
    lineStatuses,
    quadrant: QUADRANTS.includes(raw.quadrant) ? raw.quadrant : 'plan',
    createdAt: optionalIso(raw.createdAt) ?? new Date(0).toISOString(),
    updatedAt: optionalIso(raw.updatedAt) ?? optionalIso(raw.createdAt) ?? new Date(0).toISOString(),
    completedAt: optionalIso(raw.completedAt),
    reactions: normalizeReactions(raw.reactions, ['fire']),
    ...(raw.demo === true ? { demo: true } : {}),
  };
}

/** 匿名意见：只保留白名单字段，任何作者相关字段都被丢弃。 */
function normalizeOpinion(raw) {
  if (!isPlainObject(raw) || typeof raw.id !== 'string' || !raw.id) return null;
  return {
    id: raw.id,
    text: str(raw.text),
    mood: MOODS.includes(raw.mood) ? raw.mood : 'casual',
    createdAt: optionalIso(raw.createdAt) ?? new Date(0).toISOString(),
    reactions: normalizeReactions(raw.reactions, ['echo']),
    ...(raw.demo === true ? { demo: true } : {}),
  };
}

/**
 * v0.8：待办不再有「一张卡多行」的概念，每条待办就是一个可独立拖到象限的项。
 * 旧数据在读取时一次性拆开：每个非空行 → 一条独立 todo（保持原作者/象限/逐行状态）；
 * 同时把 ⟦DW-HIDE/1⟧ 隐藏记录里的旧 todoId 重映射到拆分后的新 id。
 */
function migrateLegacyTodos(rawTodos, ideas) {
  const idMap = new Map(); // oldTodoId + \0 + lineText -> [newIds]
  const items = [];
  for (const raw of Array.isArray(rawTodos) ? rawTodos : []) {
    const todo = normalizeTodo(raw);
    if (!todo) continue;
    const lineEntries = todo.text
      .split('\n')
      .map((line, index) => ({ line, index }))
      .filter((entry) => entry.line.trim() !== '');
    if (lineEntries.length === 0) continue;
    lineEntries.forEach((entry, order) => {
      const status = todo.lineStatuses[entry.index] || 'todo';
      const id = order === 0 ? todo.id : randomUUID();
      items.push({
        id,
        text: entry.line,
        authorId: todo.authorId,
        status,
        lineStatuses: [status],
        quadrant: todo.quadrant,
        createdAt: todo.createdAt,
        updatedAt: todo.updatedAt,
        completedAt: status === 'done' ? todo.completedAt || todo.updatedAt : null,
        reactions: order === 0 ? todo.reactions : normalizeReactions(null, ['fire']),
        ...(todo.demo === true ? { demo: true } : {}),
      });
      const key = `${todo.id}\u0000${entry.line}`;
      if (!idMap.has(key)) idMap.set(key, []);
      idMap.get(key).push(id);
    });
  }

  let changed = items.length !== (Array.isArray(rawTodos) ? rawTodos.length : 0);
  const nextIdeas = ideas.map((idea) => {
    if (!idea.text.startsWith(HIDE_TAG)) return idea;
    try {
      const payload = JSON.parse(idea.text.slice(HIDE_TAG.length));
      if (!payload || !Array.isArray(payload.hidden)) return idea;
      const hidden = [];
      const seen = new Set();
      for (const entry of payload.hidden) {
        if (!entry || typeof entry.todoId !== 'string' || typeof entry.text !== 'string') continue;
        const mapped = idMap.get(`${entry.todoId}\u0000${entry.text}`);
        const ids = mapped && mapped.length > 0 ? mapped : [entry.todoId];
        for (const todoId of ids) {
          const key = `${todoId}\u0000${entry.text}`;
          if (seen.has(key)) continue;
          seen.add(key);
          hidden.push({ todoId, text: entry.text });
          if (mapped && mapped.length > 0) changed = true;
        }
      }
      let text = `${HIDE_TAG}${JSON.stringify({ ...payload, version: 1, hidden })}`;
      while (hidden.length > 0 && Array.from(text).length > 1900) {
        hidden.shift();
        text = `${HIDE_TAG}${JSON.stringify({ ...payload, version: 1, hidden })}`;
        changed = true;
      }
      return text === idea.text ? idea : { ...idea, text };
    } catch {
      return idea;
    }
  });
  return { items, ideas: nextIdeas, changed };
}

function normalizeState(parsed) {
  if (!isPlainObject(parsed)) throw new Error('顶层不是对象');
  if (parsed.version !== WALL_VERSION) throw new Error(`不支持的数据版本：${parsed.version}`);
  for (const key of ['members', 'ideas', 'todos', 'opinions']) {
    if (!Array.isArray(parsed[key])) throw new Error(`缺少 ${key} 数组`);
  }
  const ideas = parsed.ideas.map(normalizeIdea).filter(Boolean);
  const migrated = migrateLegacyTodos(parsed.todos, ideas);
  return {
    version: WALL_VERSION,
    members: parsed.members.map(normalizeMember).filter(Boolean),
    ideas: migrated.ideas,
    todos: migrated.items,
    opinions: parsed.opinions.map(normalizeOpinion).filter(Boolean),
  };
}

/**
 * 生成干净、可序列化的状态快照（用于 HTTP 响应与写盘）。
 * 只输出数据模型白名单字段，匿名意见绝不带作者信息。
 */
export function snapshotState(state) {
  return {
    version: WALL_VERSION,
    members: state.members.map(normalizeMember).filter(Boolean),
    ideas: state.ideas.map(normalizeIdea).filter(Boolean),
    todos: state.todos.map(normalizeTodo).filter(Boolean),
    opinions: state.opinions.map(normalizeOpinion).filter(Boolean),
  };
}

export class Store {
  /**
   * @param {{ dataDir: string, now?: () => Date | string | number }} options
   */
  constructor({ dataDir, now = () => new Date() } = {}) {
    if (typeof dataDir !== 'string' || !dataDir) throw new TypeError('Store 需要 dataDir');
    this.dataDir = path.resolve(dataDir);
    this.filePath = path.join(this.dataDir, 'wall.json');
    this.tmpPath = path.join(this.dataDir, `wall.json.tmp-${process.pid}`);
    this._now = now;
    this.state = emptyState();
    this.loadedFromFile = false;
    this._dirty = false;
    this._saveTimer = null;
    this._writeChain = Promise.resolve();
    this._closePromise = null;
    this._closed = false;
  }

  /** 当前时间（由 createWallServer 注入，便于测试固定时钟）。 */
  now() {
    const value = this._now();
    return value instanceof Date ? value : new Date(value);
  }

  nowIso() {
    return this.now().toISOString();
  }

  /**
   * 同步加载 data/wall.json；损坏时备份并空墙启动。
   * 由 createWallServer 在 listen 之前调用，保证首个请求就能看到历史数据。
   */
  load() {
    fs.mkdirSync(this.dataDir, { recursive: true });
    let raw;
    try {
      raw = fs.readFileSync(this.filePath, 'utf8');
    } catch (error) {
      if (error && error.code === 'ENOENT') return this.state;
      throw error;
    }
    try {
      const parsed = JSON.parse(raw);
      this.state = normalizeState(parsed);
      this.loadedFromFile = true;
      const hadMultiLineTodos = Array.isArray(parsed.todos)
        && parsed.todos.some((todo) => String(todo && todo.text ? todo.text : '').split('\n').filter((line) => line.trim() !== '').length > 1);
      if (hadMultiLineTodos) {
        // 一次性把旧的多行卡数据拆成单项，立刻落盘，避免每次重启重新生成 id。
        this._dirty = true;
        this.touch();
      }
    } catch (error) {
      this._quarantineCorruptFile(error);
      this.state = emptyState();
    }
    return this.state;
  }

  _quarantineCorruptFile(error) {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(this.dataDir, `wall.json.corrupt-${stamp}`);
    try {
      fs.renameSync(this.filePath, backupPath);
      console.error(
        `[ding-wall] data/wall.json 无法解析（${error.message}），已备份为 ${path.basename(backupPath)}，将以空墙启动。`,
      );
    } catch (renameError) {
      console.error('[ding-wall] data/wall.json 损坏，且备份失败：', renameError);
    }
  }

  /** 深拷贝的干净状态快照。 */
  snapshot() {
    return snapshotState(this.state);
  }

  /** 标记变更并按 200ms 防抖排一次写盘。 */
  touch() {
    this._dirty = true;
    if (this._closed) return;
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      void this.flush();
    }, SAVE_DEBOUNCE_MS);
  }

  /** 立即写盘（有未落盘变更时）；返回写盘 Promise，永不 reject。 */
  flush() {
    if (this._saveTimer) {
      clearTimeout(this._saveTimer);
      this._saveTimer = null;
    }
    if (!this._dirty) return this._writeChain;
    this._dirty = false;
    const payload = JSON.stringify(snapshotState(this.state), null, 2) + '\n';
    this._writeChain = this._writeChain
      .then(() => this._atomicWrite(payload))
      .catch((error) => {
        console.error('[ding-wall] 写入 data/wall.json 失败：', error);
      });
    return this._writeChain;
  }

  async _atomicWrite(payload) {
    await fs.promises.mkdir(this.dataDir, { recursive: true });
    await fs.promises.writeFile(this.tmpPath, payload, 'utf8');
    await fs.promises.rename(this.tmpPath, this.filePath);
  }

  /** 关闭：取消防抖计时器并刷盘（幂等）。 */
  close() {
    if (!this._closePromise) {
      this._closed = true;
      if (this._saveTimer) {
        clearTimeout(this._saveTimer);
        this._saveTimer = null;
      }
      this._closePromise = this.flush();
    }
    return this._closePromise;
  }
}
