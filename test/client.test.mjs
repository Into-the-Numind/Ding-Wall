import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = fs.readFileSync(path.join(ROOT, 'client.js'), 'utf8');
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const PANEL_ID = 'ding-wall';
const ALLOWED_ART_COLORS = new Set(['#c8402f', '#f4a08e', '#d35b41', '#a53a26', '#7d2a1a']);

function loadClient() {
  let handoff = null;
  const windowStub = {
    __ModuleLoader__: {
      load(value) {
        handoff = value;
      },
    },
  };
  const reactStub = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useState: () => [undefined, () => {}],
    useEffect: () => {},
    useMemo: () => undefined,
    useRef: (initial) => ({ current: initial === undefined ? null : initial }),
    useCallback: (fn) => fn,
  };
  const run = new Function('window', 'document', 'localStorage', 'fetch', 'EventSource', 'navigator', SOURCE);
  run(windowStub, {}, { getItem: () => null, setItem() {}, removeItem() {} }, async () => ({}), undefined, {});
  assert.ok(handoff, 'client bundle 必须调用 window.__ModuleLoader__.load');
  const requested = [];
  const plugin = handoff.factory((specifier) => {
    requested.push(specifier);
    assert.equal(specifier, 'react', '浏览器 bundle 只能向平台模块表要 react');
    return reactStub;
  });
  return { handoff, plugin, requested };
}

function applyPlugin() {
  const { handoff, plugin, requested } = loadClient();
  const registrations = [];
  const dictionaries = {};
  const slots = {
    register(options, Component) {
      registrations.push({ options, Component });
      return () => {};
    },
    inject(_name, factory) {
      const disposer = factory();
      return typeof disposer === 'function' ? disposer : () => {};
    },
  };
  const locale = {
    getLocale: () => ({ active: 'zh' }),
    bind: () => (key) => key,
    register(namespace, dictionary) {
      dictionaries[namespace] = dictionary;
      return () => {};
    },
  };
  const ctx = {
    slots,
    layout: { selectPanel() {} },
    locale,
    effect(factory) {
      factory();
      return () => {};
    },
    inject(_services, callback) {
      callback(ctx);
    },
  };
  plugin.apply(ctx);
  return { handoff, plugin, requested, registrations, dictionaries };
}

test('bundle 契约：id 与包名一致，只依赖 react', () => {
  const { handoff, requested } = applyPlugin();
  assert.equal(handoff.id, PKG.name);
  assert.equal(handoff.id, 'dsh-ding-wall');
  assert.deepEqual(requested, ['react']);
});

test('插件对象：注入 slots/layout/locale，注册 main 面板与侧栏图标且 id 一致', () => {
  const { plugin, registrations } = applyPlugin();
  assert.equal(plugin.name, 'dsh-ding-wall');
  assert.equal(typeof plugin.apply, 'function');
  for (const service of ['slots', 'layout', 'locale']) assert.ok(plugin.inject.includes(service), service);
  const page = registrations.find((item) => item.options && item.options.name === 'main');
  const icon = registrations.find((item) => item.options && item.options.name === 'sidebar.panellist');
  assert.ok(page, '必须注册 main 面板');
  assert.ok(icon, '必须注册侧栏图标');
  assert.equal(page.options.key, PANEL_ID);
  assert.equal(icon.options.id, PANEL_ID, '侧栏 id 与 main key 相同才能互相绑定');
  assert.equal(typeof page.Component, 'function');
  assert.equal(typeof icon.Component, 'function');
  assert.equal(typeof icon.options.label(), 'string');
});

test('语言词典：中英词典齐备，覆盖主要界面文案', () => {
  const { dictionaries } = applyPlugin();
  const dict = dictionaries['dsh-ding-wall'];
  assert.ok(dict && dict.zh && dict.en);
  for (const key of ['brand', 'ideas', 'todos', 'echo', 'pulse', 'newPin', 'morning', 'identityTitle', 'emptyIdeasTitle', 'submit', 'anonymousNote', 'connectTitle', 'accessCodeLabel', 'connectAction', 'noAccessCode', 'updateAvailable', 'updateNow', 'updating', 'updateRestart']) {
    assert.equal(typeof dict.zh[key], 'string', `zh.${key}`);
    assert.equal(typeof dict.en[key], 'string', `en.${key}`);
  }
});

test('品牌版本号与待办：显示版本、无分类、可点状态图标', () => {
  assert.match(SOURCE, /dw-brand__ver/, '品牌旁必须有版本小字');
  assert.match(SOURCE, /statusTodo: '未开始'/, '状态文案：未开始');
  assert.match(SOURCE, /statusDoing: '推进中'/, '状态文案：推进中');
  assert.match(SOURCE, /statusDone: '已完成'/, '状态文案：已完成');
  assert.match(SOURCE, /dw-todo__status/, '每条待办必须有状态图标按钮');
  assert.match(SOURCE, /dw-todo__row/, '每条待办必须按单项渲染状态');
  assert.match(SOURCE, /statusMeta\.next/, '点击状态图标要能更新这条待办的状态');
  assert.doesNotMatch(SOURCE, /dw-sub/, '品牌下的副标题区域必须删除');
  assert.doesNotMatch(SOURCE, /dw-lane__head/, '分类栏头必须删除');
  assert.doesNotMatch(SOURCE, /dw-lane__head|laneDrag|dropLane/, '不再使用按分类拖拽');
});

test('样式：HUM 剪纸 / Chillax / 卡纸控件设计系统', () => {
  for (const token of ['#f7f5ec', '#fcfbf6', '#12161c', '#f7d21a', '#ff5e63', '#0064bf', '#70e093']) {
    assert.ok(SOURCE.includes(token), `缺少 HUM 调色板 ${token}`);
  }
  assert.ok(SOURCE.includes("font-family: 'Chillax'"), '必须内嵌 Chillax 500/600');
  assert.ok(SOURCE.includes('data:font/woff2;base64,'), '字体必须内嵌为 data URI，不能外链');
  assert.ok(SOURCE.includes('--dw-hum-grain'), '纸张必须有本地生成颗粒纹理');
  assert.ok(SOURCE.includes('--dw-hum-fibre'), '纸张必须有本地生成纤维纹理');
  assert.ok(SOURCE.includes('clip-path: polygon'), '撕边必须是不规则剪纸质 edge');
  assert.ok(SOURCE.includes('--dw-hum-shadow'), '纸张必须有向右下落的 cut-paper shadow');
  assert.ok(SOURCE.includes('border-radius: 24px'), 'sheet 必须是 24px 圆角');
  assert.ok(SOURCE.includes('border-radius: 16px'), 'card stock 必须是 16px 圆角');
  assert.ok(SOURCE.includes('border-radius: 14px'), '输入/单元格必须是 14px 圆角');
  assert.ok(SOURCE.includes('.dw-fab'), '必须保留「钉一张」主操作');
  assert.ok(SOURCE.includes('.dw-todo__status'), '待办必须有逐行状态控件');
  for (const name of ['dw-note__text', 'dw-todo__text', 'dw-letter__text']) {
    const rule = (SOURCE.match(new RegExp(`(?:^|\\n)\\.${name} \\{[\\s\\S]*?\\}`)) || [''])[0];
    assert.match(rule, /white-space:\s*pre-wrap/, `${name} 必须保留用户输入的换行`);
  }
});

test('交互：便签详情弹窗 / 桌面顶栏拖拽区', () => {
  assert.ok(SOURCE.includes('function IdeaDetailSheet'), '必须提供便签详情弹窗');
  assert.ok(SOURCE.includes('dw-card--idea'), '便签详情必须有独立弹窗样式');
  assert.ok(SOURCE.includes('actions.openIdea'), '点击便签必须打开详情');
  assert.ok(SOURCE.includes('dw-idea-detail__text'), '详情必须完整展示便签正文');
  assert.ok(SOURCE.includes('-webkit-app-region: drag'), '插件顶栏必须可拖动窗口');
  assert.ok(SOURCE.includes('-webkit-app-region: no-drag'), '顶栏内控件必须禁用拖动区域');
});

test('输入：三类内容上限统一 2000，并在合成器/编辑器显示计数', () => {
  assert.match(SOURCE, /const max = 2000;/, '合成器上限必须是 2000');
  const textareas = SOURCE.match(/maxLength: 2000/g) || [];
  assert.ok(textareas.length >= 2, '便签编辑和待办编辑都必须允许 2000 字');
  assert.ok(SOURCE.includes('maxLength: max'), '合成器输入框必须跟随 2000 字上限');
  assert.ok(SOURCE.includes("textLength(composer.text)"), '合成器必须显示当前字数');
  assert.ok(SOURCE.includes("textLength(draft)"), '编辑器必须显示当前字数');
  assert.ok(SOURCE.includes('.dw-counter'), '字数计数必须有样式');
});

test('匿名信：点击打开详情弹窗，点赞使用纸片拇指 icon，无展开箭头', () => {
  assert.ok(SOURCE.includes('function EchoDetailSheet'), '匿名信必须有独立详情弹窗');
  assert.ok(SOURCE.includes('dw-card--letter'), '匿名信详情必须有弹窗样式');
  assert.ok(SOURCE.includes('function ThumbIcon'), '点赞必须使用自绘 thumb icon');
  assert.ok(SOURCE.includes('dw-echo-detail__text'), '弹窗必须完整展示信件');
  assert.ok(SOURCE.includes("echoSecond: '点赞'"), '点赞文案必须改成点赞');
  assert.ok(!SOURCE.includes("title: open ? t('fold') : t('read')"), '不能保留旧的展开/收起按钮');
});

test('待办右键菜单：跟随鼠标点击点出现', () => {
  assert.ok(SOURCE.includes('event.clientX - sectionRect.left'), '菜单必须读取鼠标 clientX');
  assert.ok(SOURCE.includes('event.clientY - sectionRect.top'), '菜单必须读取鼠标 clientY');
  assert.ok(SOURCE.includes("style: { left: `${menu.x}px`, top: `${menu.y}px` }"), '菜单必须用点击坐标定位');
  assert.ok(SOURCE.includes('className: \'dw-line-menu\''), '菜单要挂在待办区根节点，不能被象限滚动裁掉');
});

test('待办项：每条待办独立可拖到其它象限，不再使用待办卡', () => {
  assert.ok(SOURCE.includes('dw-todo--item'), '每条待办必须是独立项，而不是一张卡');
  assert.ok(SOURCE.includes('dw-todo__row'), '每条待办用单行/单项布局');
  assert.ok(SOURCE.includes('draggable: draggableCard && !editing'), '每条待办必须可拖动（编辑时除外）');
  assert.ok(SOURCE.includes("className: 'dw-quadrant__drop'"), '拖到象限上时必须有投放提示');
  assert.ok(SOURCE.includes("t('dropHere')"), '投放提示要有中英文案');
  assert.ok(!SOURCE.includes('dw-todo__line-grip'), '不再需要行内小把手');
  assert.ok(!SOURCE.includes('hideCard'), '不再有「隐藏整张卡」');
  assert.ok(SOURCE.includes("text.split('\\n')") && SOURCE.includes('parts.slice().reverse()'), '合成器里每行应拆成一条独立待办');
  for (const key of ['dropHere', 'dragLineHint']) {
    const dict = applyPlugin().dictionaries['dsh-ding-wall'];
    assert.equal(typeof dict.zh[key], 'string', 'zh.' + key);
    assert.equal(typeof dict.en[key], 'string', 'en.' + key);
  }
});

test('待办矩阵：2×2 紧急 × 重要，每象限独立滚动且可添加 / 换象限', () => {
  for (const token of ['TODO_QUADRANTS', 'dw-matrix__grid', 'dw-quadrant__scroll', 'QuadrantPicker', 'setEditQuadrant', 'dropOnQuadrant']) {
    assert.ok(SOURCE.includes(token), `缺少矩阵关键实现 ${token}`);
  }
  assert.match(SOURCE, /\.dw-matrix__grid \{[\s\S]*?grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/, '矩阵应为 2×2 网格');
  assert.match(SOURCE, /\.dw-quadrant__scroll \{[\s\S]*?overflow-y: auto/, '每个象限要能独立上下滚动');
  assert.match(SOURCE, /\.dw-quadrant \{[\s\S]*?height: 318px/, '象限需要固定高度才能各自滚动');
  assert.ok(SOURCE.includes("onCompose('todo', quad.id)"), '每个象限要有自己的添加入口');
  assert.ok(SOURCE.includes('quadrant: TODO_QUADRANTS.some'), '合成器提交时要带象限');
  assert.ok(SOURCE.includes('quadrant: quadrantOfTodo(todo)'), '撤销恢复时要保留原象限');
  const dict = applyPlugin().dictionaries['dsh-ding-wall'];
  for (const key of [
    'matrixUrgency', 'matrixImportance', 'matrixNotUrgent', 'matrixUrgent',
    'quadPlan', 'quadPlanHint', 'quadDo', 'quadDoHint', 'quadLater', 'quadLaterHint',
    'quadQuick', 'quadQuickHint', 'quadrantLabel', 'matrixEmpty', 'matrixAddHere', 'matrixHint', 'matrixLabel',
  ]) {
    assert.equal(typeof dict.zh[key], 'string', 'zh.' + key);
    assert.equal(typeof dict.en[key], 'string', 'en.' + key);
  }
});

test('头像：共 62 个可达选择，且不重复', () => {
  const line = SOURCE.match(/const EMOJIS = \[([^\]]+)\];/);
  assert.ok(line, '必须定义 EMOJIS');
  const faces = [...line[1].matchAll(/'([^']+)'/g)].map((match) => match[1]);
  assert.equal(faces.length, 62, '头像应为 12 个原有 + 50 个新增');
  assert.equal(new Set(faces).size, 62, '头像不能重复');
});

test('编辑模式：灵感与待办的编辑框默认高度为 228px（三倍于 76px）', () => {
  const rule = SOURCE.match(/\.dw-idea-detail__editor,\s*\n\.dw-editor \.dw-textarea \{[\s\S]*?\}/);
  assert.ok(rule, '必须有一条同时覆盖灵感和待办编辑框的规则');
  assert.match(rule[0], /min-height:\s*228px/, '编辑框高度必须是原来 76px 的三倍');
});

test('待办矩阵按成员独立：成员名片切换，默认自己，别人的板只读添加', () => {
  for (const token of ['dw-people', 'dw-person', 'selectedAuthorId', 'selectedTodos', 'selectMember', 'matrixPeerHint', 'isOwnBoard']) {
    assert.ok(SOURCE.includes(token), `缺少成员矩阵实现 ${token}`);
  }
  assert.ok(SOURCE.includes('todo.authorId === selectedAuthorId'), '矩阵内容必须按所选成员过滤');
  assert.ok(SOURCE.includes("{ key: selectedAuthorId, className: 'dw-matrix'"), '切换成员时重置矩阵内部滚动');
  assert.ok(SOURCE.includes('pickedAuthor.forMe === meId'), '临时切换必须绑定当前本地登录身份，换账号后自动失效');
  assert.ok(SOURCE.includes("const selectedAuthorId = pickedAuthorId || ownBoardId ||"), '未手动切换时默认永远选本地本人');
  assert.ok(SOURCE.includes('isOwnBoard\n              ? h('), '只有自己的矩阵显示添加按钮');
  const dict = applyPlugin().dictionaries['dsh-ding-wall'];
  for (const key of ['matrixPeople', 'matrixMine', 'matrixPeerHint']) {
    assert.equal(typeof dict.zh[key], 'string', 'zh.' + key);
    assert.equal(typeof dict.en[key], 'string', 'en.' + key);
  }
});

test('产物纯净：无 import、无 Node/平台包、无外链请求', () => {
  assert.ok(!/^\s*import\s/m.test(SOURCE), '浏览器 bundle 不能有 import 语句');
  assert.ok(!/require\(['"](?!react['"])/.test(SOURCE), '不能 require 平台包之外的模块');
  assert.ok(!/node:/.test(SOURCE), '不能引用 Node 内置模块');
  assert.ok(!/@deepseek-ai\//.test(SOURCE), '不能引用 harness 包');
  assert.ok(!/https?:\/\/(?!www\.w3\.org)/.test(SOURCE), 'bundle 内不能写死任何外部地址（SVG 命名空间除外）');
  assert.ok(!/document\.body/.test(SOURCE), '不能在组件外挂 DOM 到 body');
});

test('键盘：输入框内不绑定数字 1/2/3 快捷键', () => {
  // 回归测试：弹层打开时曾把 1/2/3 绑成切换标签的快捷键，导致输入框里打不出数字。
  assert.doesNotMatch(SOURCE, /\[\s*['"]1['"]\s*,\s*['"]2['"]\s*,\s*['"]3['"]\s*\]/);
  assert.doesNotMatch(SOURCE, /event\.key\s*===\s*['"](?:1|2|3)['"]/);
  assert.doesNotMatch(SOURCE, /Digit[123]/);
  assert.match(SOURCE, /isTypingTarget\(event\.target\)/, '输入框判定仍要保留，避免其他单字母快捷键误触');
});

test('manifest 与展示资源：补丁、client 导出、双语 meta、图标齐备', () => {
  assert.equal(PKG.name, 'dsh-ding-wall');
  assert.equal(PKG.type, 'module');
  assert.equal(PKG.exports['./client'], './client.js');
  assert.equal(PKG.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(PKG.dsh.client.platform, 'web');
  assert.ok(Array.isArray(PKG.dsh.client.inject) && PKG.dsh.client.inject.length > 0);
  assert.ok(!PKG.peerDependencies, '不要声明 DSH peer 版本，避免被插件管理器的版本闸门误伤');
  assert.ok(Array.isArray(PKG.files) && PKG.files.includes('client.js') && PKG.files.includes('icon.svg'));

  const patch = fs.readFileSync(path.join(ROOT, 'cordis.patch.yml'), 'utf8');
  assert.match(patch, /id:\s*ding-wall/);
  assert.match(patch, /name:\s*dsh-ding-wall/);

  for (const language of ['zh', 'en']) {
    const locale = JSON.parse(fs.readFileSync(path.join(ROOT, 'locale', `${language}.json`), 'utf8'));
    assert.equal(typeof locale.meta.title, 'string');
    assert.ok(locale.meta.title.length > 0);
    assert.equal(typeof locale.meta.description, 'string');
  }
  const iconPath = path.join(ROOT, 'icon.svg');
  const icon = fs.readFileSync(iconPath);
  assert.ok(icon.length < 256 * 1024);
  assert.match(icon.toString('utf8').slice(0, 120), /<svg/);
});

/* ---------------------------------------------- 预订日历 */

const BOOK_BLOCK = (() => {
  const start = SOURCE.indexOf('/* @dw-bookings:start */');
  const end = SOURCE.indexOf('/* @dw-bookings:end */');
  assert.ok(start >= 0 && end > start, 'client.js 必须有 @dw-bookings 编解码块');
  return SOURCE.slice(start, end);
})();

function loadBookingsModule() {
  const factory = new Function(
    BOOK_BLOCK +
      'return { BOOK_TAG, HIDE_TAG, encodeBooking, decodeBooking, encodeHideIndex, decodeHideIndex, splitBookings, monthGrid, conflictsOf, overlapsWith, hasConflict, bookingsOn, minutesOf, rangeLabel, isDateKey, keyOfDate, BOOK_START_TIMES, BOOK_END_TIMES, timeChoices };',
  );
  return factory();
}

test('预订编解码：进得去出得来，内容里的竖线也不会丢', () => {
  const api = loadBookingsModule();
  const text = api.encodeBooking({ date: '2026-11-24', start: '09:00', end: '10:30', text: '和客户对需求 | 带原型' });
  const booking = api.decodeBooking({ id: 'i1', authorId: 'm1', createdAt: '2026-11-24T01:00:00.000Z', text });
  assert.ok(booking);
  assert.equal(booking.date, '2026-11-24');
  assert.equal(booking.start, '09:00');
  assert.equal(booking.end, '10:30');
  assert.equal(booking.text, '和客户对需求 | 带原型');
  assert.equal(booking.authorId, 'm1');
  assert.equal(booking.id, 'i1');
});

test('预订解析：普通便签不被吞掉，坏记录退回便签', () => {
  const api = loadBookingsModule();
  assert.equal(api.decodeBooking({ id: 'a', text: '普通便签' }), null);
  assert.equal(api.decodeBooking({ id: 'b', text: api.BOOK_TAG + '2026-11-24|10:00|09:00|倒着的时间' }), null);
  assert.equal(api.decodeBooking({ id: 'c', text: api.BOOK_TAG + '2026-02-31|09:00|10:00|不存在的日期' }), null);
  const split = api.splitBookings([
    { id: 'a', text: '普通便签' },
    { id: 'b', text: api.encodeBooking({ date: '2026-11-25', start: '14:00', end: '15:00', text: '评审' }) },
  ]);
  assert.equal(split.ideas.length, 1);
  assert.equal(split.bookings.length, 1);
  assert.equal(split.ideas[0].id, 'a');
});

test('预订冲突：同日重叠才算冲突，首尾相接不算', () => {
  const api = loadBookingsModule();
  const a = { id: 'a', date: '2026-11-24', start: '09:00', end: '10:00' };
  assert.equal(api.overlapsWith(a, { id: 'b', date: '2026-11-24', start: '10:00', end: '11:00' }), false);
  assert.equal(api.overlapsWith(a, { id: 'b', date: '2026-11-24', start: '09:30', end: '10:30' }), true);
  assert.equal(api.overlapsWith(a, { id: 'b', date: '2026-11-25', start: '09:30', end: '10:30' }), false);
  assert.equal(api.overlapsWith(a, { ...a }), false, '自己不算和自己冲突');
  assert.equal(api.hasConflict([a, { id: 'b', date: '2026-11-24', start: '09:30', end: '10:30' }]), true);
  assert.equal(api.hasConflict([a, { id: 'b', date: '2026-11-24', start: '10:00', end: '11:00' }]), false);
});

test('月历排布：周一在左，42 格，跨月补齐', () => {
  const api = loadBookingsModule();
  for (const [year, month] of [[2026, 10], [2026, 1], [2024, 1]]) {
    const cells = api.monthGrid(year, month);
    assert.equal(cells.length, 42);
    assert.equal(new Date(cells[0].key + 'T00:00:00').getDay(), 1, '第一格必须是周一');
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    assert.equal(cells.filter((cell) => cell.inMonth).length, daysInMonth);
    const firstIndex = cells.findIndex((cell) => cell.inMonth && cell.day === 1);
    assert.ok(firstIndex >= 0 && firstIndex < 7, '每月 1 号必须落在第一行');
    for (const cell of cells) assert.equal(api.isDateKey(cell.key), true);
  }
});

test('日历界面：日历方块、星期行与时间段格完整', () => {
  assert.ok(SOURCE.includes("className: 'dw-cal'"), '必须有日历方框');
  assert.ok(SOURCE.includes('dw-cal__chip'), '格子里必须显示时间段');
  assert.ok(SOURCE.includes('dw-cal__week'), '必须有星期行');
  assert.ok(SOURCE.includes('function CalendarSection'), '必须有日历组件');
  assert.ok(SOURCE.includes('calendarConflictWarn'), '预订冲突要有提示');
  assert.ok(SOURCE.includes('CalendarSection, { data: view'), '面板里必须挂上日历');
  assert.ok(SOURCE.includes("className: 'dw-input dw-select'"), '起止时间必须是下拉选择');
  assert.ok(!SOURCE.includes("type: 'time'"), '不要再用可手填的时间输入框');
  const dict = applyPlugin().dictionaries['dsh-ding-wall'];
  for (const key of ['calendar', 'calendarConflict', 'calendarConflictWarn', 'calendarWeekdays', 'calendarEmptyDay', 'calendarBookDay']) {
    assert.equal(typeof dict.zh[key], 'string', 'zh.' + key);
    assert.equal(typeof dict.en[key], 'string', 'en.' + key);
  }
});

test('页面布局：第一行待办（宽）+ 预订日历（窄），第二行灵感与匿名信箱完全平分', () => {
  const topAt = SOURCE.indexOf("className: 'dw-row dw-row--top'");
  const bottomAt = SOURCE.indexOf("className: 'dw-row dw-row--bottom'");
  const pulseAt = SOURCE.indexOf('h(PulseSection, { data: view', bottomAt);
  assert.ok(topAt > 0 && bottomAt > topAt && pulseAt > bottomAt, '面板顺序必须是第一行 → 第二行 → 团队脉搏');
  const topBlock = SOURCE.slice(topAt, bottomAt);
  assert.match(topBlock, /h\(TodosSection[\s\S]*h\(CalendarSection/, '第一行必须先是待办矩阵、再是预订日历');
  const bottomBlock = SOURCE.slice(bottomAt, pulseAt);
  assert.match(bottomBlock, /h\(IdeasSection[\s\S]*h\(EchoSection/, '第二行必须是灵感与匿名信箱');
  assert.ok(!SOURCE.includes("className: 'dw-rail'"), '旧的三栏 rail 必须移除');
  assert.match(SOURCE, /\.dw-row--top \{ grid-template-columns: minmax\(0, 2fr\) minmax\(260px, 1fr\); \}/, '待办应约为日历两倍宽，日历保留合适最小宽度');
  assert.match(SOURCE, /\.dw-row--top \{ grid-template-columns: minmax\(0, 2fr\) minmax\(300px, 1fr\); \}/, '宽屏时日历最小宽度要合适');
  const equalRule = SOURCE.match(/\.dw-row--bottom \{ grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1fr\); \}/g);
  assert.ok(equalRule && equalRule.length >= 2, '第二行两栏必须完全平分（普通和宽屏断点）');
});

test('时间下拉：30 分钟一档，开始到 23:00、结束到 23:30，怎么选都还有合法的结束时间', () => {
  const api = loadBookingsModule();
  const starts = api.BOOK_START_TIMES;
  const ends = api.BOOK_END_TIMES;
  assert.equal(starts[0], '00:00');
  assert.equal(starts[starts.length - 1], '23:00');
  assert.equal(ends[0], '00:30');
  assert.equal(ends[ends.length - 1], '23:30');
  assert.equal(starts.length, 47);
  assert.equal(ends.length, 47);
  for (const value of starts.concat(ends)) assert.ok(api.minutesOf(value) >= 0, value);
  assert.ok(api.minutesOf(ends[ends.length - 1]) > api.minutesOf(starts[starts.length - 1]), '最晚的开始时间之后仍然有结束时间');
  for (let index = 1; index < starts.length; index += 1) {
    assert.equal(api.minutesOf(starts[index]) - api.minutesOf(starts[index - 1]), 30, '节奏必须是 30 分钟');
  }
});

test('时间下拉：历史手填的 09:15 也补进选项里，且不重复插入', () => {
  const api = loadBookingsModule();
  const starts = api.BOOK_START_TIMES;
  const mixed = api.timeChoices(starts, '09:15');
  assert.ok(mixed.includes('09:15'));
  assert.equal(mixed[mixed.indexOf('09:15') - 1], '09:00');
  assert.equal(mixed[mixed.indexOf('09:15') + 1], '09:30');
  assert.equal(api.timeChoices(starts, '09:00'), starts, '已在列表里就原样返回');
  assert.equal(api.timeChoices(starts, ''), starts, '空值不插入');
});

test('预订内容：2000 字可编码，编码长度不超过服务端记录上限', () => {
  const api = loadBookingsModule();
  const content = '钉'.repeat(2000);
  const text = api.encodeBooking({ date: '2026-12-04', start: '09:00', end: '10:00', text: content });
  const decoded = api.decodeBooking({ id: 'big', authorId: 'm1', createdAt: '2026-12-04T00:00:00.000Z', text });
  assert.ok(decoded);
  assert.equal(decoded.text, content);
  assert.ok(Array.from(text).length <= 2100, `编码后 ${Array.from(text).length} 字，超过 2100 的便签上限`);
});

test('待办项：可拖动、右键隐藏，并提供隐藏列表', () => {
  assert.ok(SOURCE.includes('TODO_PREFS_KEY'), '排序/隐藏要持久化');
  assert.ok(SOURCE.includes('function loadTodoPrefs') && SOURCE.includes('function saveTodoPrefs'), '要有读写本地偏好');
  assert.ok(SOURCE.includes('function todoLineKey'), '隐藏项要用 id + 文本当键');
  assert.ok(SOURCE.includes('hiddenLines'), '旧的隐藏偏好字段仍可迁移');
  assert.ok(SOURCE.includes('onDragStart') && SOURCE.includes('onDrop') && SOURCE.includes('onDragOver'), '拖动事件要接上');
  assert.ok(SOURCE.includes('draggable'), '待办项要可拖动');
  assert.ok(SOURCE.includes('onContextMenu'), '右键要能唤出菜单');
  assert.ok(SOURCE.includes("className: 'dw-line-menu'"), '待办项右键要有菜单');
  assert.ok(SOURCE.includes("t('hideThis')") && !SOURCE.includes("t('hideCard')"), '单项菜单只保留「隐藏这一条」');
  assert.ok(SOURCE.includes('dw-hidden-list') && SOURCE.includes('dw-hidden-tray'), '隐藏列表要能列出来');
  assert.ok(SOURCE.includes("t('hiddenList')") && SOURCE.includes('showHidden'), '隐藏列表要能切换');
  const dict = applyPlugin().dictionaries['dsh-ding-wall'];
  for (const key of ['hide', 'unhide', 'hiddenList', 'backToTodos', 'hiddenEmpty', 'dragHint']) {
    assert.equal(typeof dict.zh[key], 'string', 'zh.' + key);
    assert.equal(typeof dict.en[key], 'string', 'en.' + key);
  }
});

test('删除可撤销：三类内容都有 10 秒撤销入口，并把内容挂回原作者', () => {
  assert.ok(SOURCE.includes('function offerUndo'), '必须有统一的撤销入口');
  assert.ok(SOURCE.includes('action ? 10000 : 3200'), '撤销窗口必须拉长到 10 秒');
  for (const name of ['restoreIdea', 'restoreTodo', 'restoreOpinion']) {
    assert.ok(SOURCE.includes(`async function ${name}`), `缺少 ${name}`);
  }
  assert.ok(SOURCE.includes('offerUndo(() => restoreIdea(idea))'), '便签删除要能撤销');
  assert.ok(SOURCE.includes('offerUndo(() => restoreTodo(todo))'), '待办删除要能撤销');
  assert.ok(SOURCE.includes('restoreOpinion(opinion)'), '匿名信删除要能撤销');
  assert.match(SOURCE, /memberId: authorId \|\| undefined/, '恢复时沿用原作者');
  assert.match(SOURCE, /authorIdFor\(idea\.authorId\)/, '便签恢复要沿用作者');
  assert.match(SOURCE, /authorIdFor\(todo\.authorId\)/, '待办恢复要沿用作者');
  const dict = applyPlugin().dictionaries['dsh-ding-wall'];
  for (const key of ['deletedToast', 'restoredToast', 'undo']) {
    assert.equal(typeof dict.zh[key], 'string', 'zh.' + key);
    assert.equal(typeof dict.en[key], 'string', 'en.' + key);
  }
});

test('隐藏清单：编码成一条标记便签，和其他便签分开，并带上记录 id', () => {
  const api = loadBookingsModule();
  const text = api.encodeHideIndex([{ todoId: 't1', text: '第一行' }, { todoId: 't1', text: '第二行' }]);
  assert.ok(text.startsWith(api.HIDE_TAG));
  const idea = { id: 'h1', text, createdAt: '2026-12-07T00:00:00.000Z', updatedAt: '2026-12-07T00:00:00.000Z' };
  const decoded = api.decodeHideIndex(idea);
  assert.equal(decoded.entries.length, 2);
  const split = api.splitBookings([{ id: 'a', text: '普通便签' }, idea]);
  assert.equal(split.ideas.length, 1);
  assert.equal(split.hidden.length, 2);
  assert.equal(split.hideRecord.id, 'h1');
  // 重复项去重；超长时丢最早的，保证还能写进墙
  const dup = api.encodeHideIndex([{ todoId: 't1', text: 'x' }, { todoId: 't1', text: 'x' }]);
  assert.equal(JSON.parse(dup.slice(api.HIDE_TAG.length)).hidden.length, 1);
});
