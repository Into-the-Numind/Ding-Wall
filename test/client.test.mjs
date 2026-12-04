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
  assert.match(SOURCE, /dw-todo__status/, '每行待办必须有状态图标按钮');
  assert.match(SOURCE, /dw-todo__line/, '待办必须按行渲染状态');
  assert.match(SOURCE, /lineStatuses/, '待办必须使用逐行状态字段');
  assert.doesNotMatch(SOURCE, /dw-sub/, '品牌下的副标题区域必须删除');
  assert.doesNotMatch(SOURCE, /dw-lane__head/, '分类栏头必须删除');
  assert.doesNotMatch(SOURCE, /draggable:/, '不再使用拖拽分类');
});

test('样式：Coral 毛毡桌面 / 棉纸文具 / letterpress 设计系统', () => {
  for (const token of ['#f0ebe7', '#fdfbf8', '#1d1614', '#ba4a34', '#615955', '#d9d3cf']) {
    assert.ok(SOURCE.includes(token), `缺少 Coral 细节 token ${token}`);
  }
  assert.ok(SOURCE.includes("font-family: 'General Sans'"), '必须内嵌 General Sans 400/500/600');
  assert.ok(SOURCE.includes("font-family: 'Geist Mono'"), '必须内嵌 Geist Mono 数字字体');
  assert.ok(SOURCE.includes('data:font/woff2;base64,'), '字体必须内嵌为 data URI，不能外链');
  assert.ok(SOURCE.includes('--dw-cotton-tex'), '棉纸必须有本地生成纹理');
  assert.ok(SOURCE.includes('--dw-felt-tex'), '桌面必须有本地生成毛毡纹理');
  assert.ok(SOURCE.includes('--dw-edge-stock'), '纸张必须有受光边与压印边');
  assert.ok(SOURCE.includes('border-radius: 2px'), '卡片/纸张应当是 2px 切边，而不是大圆角');
  assert.ok(SOURCE.includes('border-radius: 8px'), 'letterpress 控件应当是 8px 圆角');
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
