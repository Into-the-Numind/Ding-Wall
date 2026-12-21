/*
 * 钉一钉 · 三个人的墙 —— 浏览器半侧 bundle
 *
 * 形态：注册进 DSH 的 `main` 面板（key = ding-wall）与 `sidebar.panellist`
 * 图标（id = ding-wall），两者 id 相同即互相绑定。
 *
 * 约束：只向平台模块表要 `react`；不引 Node 模块。视觉层完整复原网页版
 * 「Coral 桌面工作室」设计（毛毡桌面、棉纸文具、letterpress 控件、墨色 board、
 * 方格纸心律、晨报排版），是一块自包含的纸面，不跟随 Harness 明暗主题。
 */
window.__ModuleLoader__.load({
  id: 'dsh-ding-wall',
  factory: (require) => {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useMemo, useRef, useState } = React;

    const NAMESPACE = 'dsh-ding-wall';
    const PANEL_ID = 'ding-wall';
    const API = '/api/ding-wall';
    const MEMBER_KEY = 'ding-wall.member';
    const CLIENT_ID = `dw-${Math.random().toString(36).slice(2, 10)}`;
    const EMOJIS = ['🦊', '🐻', '🐼', '🐸', '🦉', '🐙', '🦁', '🐧', '🐳', '🦋', '🌻', '🍄', '🐯', '🐨', '🐹', '🐰', '🐷', '🐮', '🐵', '🐔', '🐣', '🦄', '🦓', '🦒', '🦔', '🦦', '🦥', '🦩', '🦚', '🦜', '🐢', '🦖', '🍉', '🍓', '🍑', '🥑', '🥕', '🍞', '🧀', '🍕', '🍩', '🧁', '🌵', '🌴', '🌊', '🌈', '🌟', '🌙', '🍀', '🌸', '🎈', '🎨', '🎸', '🚀', '🛸', '🧩', '🔮', '😎', '🥳', '🤓', '👻', '🤖'];

    // 待办矩阵：从左到右是不紧急 → 紧急，从上到下是重要 → 不重要。
    const TODO_QUADRANTS = [
      { id: 'plan', labelKey: 'quadPlan', hintKey: 'quadPlanHint' },
      { id: 'do', labelKey: 'quadDo', hintKey: 'quadDoHint' },
      { id: 'later', labelKey: 'quadLater', hintKey: 'quadLaterHint' },
      { id: 'quick', labelKey: 'quadQuick', hintKey: 'quadQuickHint' },
    ];
    function quadrantOfTodo(todo) {
      const id = todo && todo.quadrant;
      return TODO_QUADRANTS.some((item) => item.id === id) ? id : 'plan';
    }

    /* ------------------------------------------------------------ 文案 */
    const ZH = {
      sidebarLabel: '钉一钉',
      brand: '钉一钉',
      subtitle: '三个人的墙',
      newPin: '钉一张',
      morning: '晨会',
      morningShort: '晨报',
      claim: '认领名片',
      editCard: '名片',
      ideas: '灵感',
      todos: '待办',
      echo: '匿名信箱',
      pulse: '团队',
      ideasHint: '随手一贴，先记下来。',
      todosHint: '拖到别的象限，就能调整紧急和重要程度；每一格都可以独立滚动。',
      matrixUrgency: '紧急程度',
      matrixImportance: '重要性',
      matrixNotUrgent: '不紧急',
      matrixUrgent: '紧急',
      quadPlan: '计划做',
      quadPlanHint: '重要 · 不紧急',
      quadDo: '马上做',
      quadDoHint: '重要 · 紧急',
      quadLater: '以后再说',
      quadLaterHint: '不重要 · 不紧急',
      quadQuick: '抽空做',
      quadQuickHint: '不重要 · 紧急',
      quadrantLabel: '放在哪个象限？',
      matrixEmpty: '这个象限还空着',
      matrixAddHere: '点这里加一张待办',
      addHere: '在此象限添加待办',
      matrixHint: '整张卡片都可以拖到别的象限，调整紧急 / 重要程度；点编辑也能改。',
      dropHere: '松手，放到这个象限',
      dragLineHint: '拖动这一行调整行序',
      matrixLabel: '待办象限矩阵',
      matrixPeople: '选择成员',
      matrixMine: '我',
      matrixPeerHint: '正在看 {name} 的矩阵；只有本人能在自己的矩阵里添加待办。',
      echoHint: '不方便当面说的，投进来。不记名字。',
      pulseHint: '墙上发生了什么，这里会知道。',
      drawIdea: '抽一张灵感',
      addIdea: '钉一张',
      addTodo: '加一张',
      hide: '隐藏',
      hideThis: '隐藏这一条',
      hideCard: '隐藏整张卡',
      hiddenHint: '看被隐藏的条目',
      unhide: '取消隐藏',
      hiddenList: '隐藏列表',
      showHiddenList: '显示隐藏',
      backToTodos: '返回待办',
      hiddenEmpty: '隐藏列表还是空的',
      allHidden: '都收起来了，点上面的「隐藏列表」可以翻看',
      dragHint: '拖动调整顺序或换象限',
      drawLetter: '拆一封',
      writeLetter: '投一封信',
      fire: '有戏',
      echoSecond: '点赞',
      viewLetter: '查看信件',
      letterDetailTitle: '匿名信',
      pinned: '已钉到最前',
      pin: '钉到最前',
      unpin: '取消置顶',
      edit: '编辑',
      delete: '删除',
      confirmDelete: '再点一次确认',
      save: '保存',
      cancel: '取消',
      open: '展开',
      viewDetail: '查看详情',
      ideaDetailTitle: '便签详情',
      close: '收起',
      fold: '合上',
      read: '拆开读',
      anonymous: '匿名',
      anonymousShort: '匿名',
      people: '人',
      online: '在线',
      today: '今天上墙',
      week: '近七日',
      weekTotal: '本周共',
      sheets: '张',
      completion: '待办完成率',
      doneOf: '已划掉',
      members: '成员活跃',
      nothing: '还没有数据',
      emptyIdeasTitle: '这面墙还在等第一张纸',
      emptyIdeasDesc: '想到什么先钉上来。半句话、一个名字、一张草图，都算数。',
      emptyTodosTitle: '待办卡还是空的',
      emptyTodosDesc: '一张卡一件事，拖来拖去就好。',
      emptyLettersTitle: '信箱还是空的',
      emptyLettersDesc: '那些不方便当面说的话，投进来。没有署名，也查不到是谁。',
      loadDemo: '贴几张示例',
      clearDemo: '一键撕掉示例',
      demoBanner: '正在展示示例素材',
      demoTag: '示例',
      composerIdeaTitle: '钉一张想法',
      composerTodoTitle: '加一张待办',
      composerOpinionTitle: '投一封匿名信',
      composerIdeaPlaceholder: '先写下来，再慢慢变好。',
      composerTodoPlaceholder: '这周要往前推的一件事。',
      composerOpinionPlaceholder: '不方便当面说的，写在这里。',
      idea: '想法',
      todo: '待办',
      opinion: '匿名意见',
      moodCasual: '随口一说',
      moodSuggest: '强烈建议',
      moodWorry: '有点在意',
      moodVent: '纯吐槽',
      submit: '钉上墙',
      submitting: '钉上墙…',
      composerHint: 'Ctrl/⌘ + Enter 提交 · Esc 关闭',
      anonymousNote: '这封信不会记录作者或任何身份信息。',
      identityTitle: '你是墙上哪位？',
      identityDesc: '留一个名字和头像，你的便签与事项卡会挂上它。匿名意见不会。',
      identityEditTitle: '改一张名片',
      nameLabel: '你的名字',
      namePlaceholder: '例如：大川',
      emojiLabel: '挑一个头像',
      identitySubmit: '钉上我的名片',
      identitySaving: '正在钉…',
      nameRequired: '先写一个名字吧。',
      nameTooLong: '名字最多 24 个字。',
      justNow: '刚刚',
      yesterday: '昨天',
      minutesAgo: '分钟前',
      hoursAgo: '小时前',
      daysAgo: '天前',
      statusTodo: '未开始',
      statusDoing: '推进中',
      statusDone: '已完成',
      cycleStatus: '切换状态',
      doneToast: '划掉一张，干得漂亮',
      undo: '撤销',
      moveDone: '这张卡已完成',
      undoDone: '已撤销',
      offRefresh: '刷新',
      sharedMode: '共享墙',
      localMode: '本机墙',
      sharedHint: '连着团队墙服务',
      localHint: '数据只存在这台设备',
      connectKicker: '团队墙 · 连接',
      connectTitle: '连接到团队墙',
      connectDesc: '输入团队访问码，加入这面共享墙。访问码只保存在本机，不会显示在界面上。',
      accessCodeLabel: '团队访问码',
      accessCodePlaceholder: '粘贴团队访问码',
      accessCodeRequired: '请先输入团队访问码。',
      connectAction: '连接',
      connecting: '连接中…',
      connectedToast: '已连上团队墙',
      connectTarget: '目标：',
      noAccessCode: '没有访问码？找团队管理员要。',
      noMembers: '墙上只有你',
      identityHint: '点右上角改名片',
      morningTitle: '钉一钉 · 晨报',
      morningIssue: '第 {n} 期',
      morningEditor: '编辑部：全体成员',
      headline: '今日头条',
      ideasGlance: '灵感速览',
      todoBoard: '待办战况',
      echoLetter: '匿名来信',
      pulseLine: '团队心律',
      noTodo: '没有排队的待办，松一口气。',
      noEcho: '信箱里还没有信。',
      noIdea: '墙上还没有想法，钉第一张吧。',
      page: '页',
      prev: '上一页',
      next: '下一页',
      autoPlay: '自动播放',
      autoPlaying: '暂停播放',
      exit: '退出',
      footerHint: 'N 钉一张 · M 晨会 · Esc 关闭',
      offline: '连不上墙，正在重试…',
      errorPrefix: '出了点问题：',
      demoToast: '示例素材贴上墙了，随便点',
      demoCleared: '示例撕掉了',
      ideaAdded: '想法钉上墙了',
      todoAdded: '待办加上墙了',
      letterSent: '信投进信箱了',
      letterDeleted: '匿名信已销毁',
      deletedToast: '已删除',
      restoredToast: '已恢复，回到墙上了',
      updateAvailable: '发现新版本',
      updateNow: '更新',
      updating: '更新中…',
      updateLatest: '已经是最新版本',
      updateRestart: '更新完成，请完全退出并重启 Harness 后生效',
      updateReload: '更新完成，正在刷新…',
      updateFailed: '更新失败',
      reactNeedIdentity: '先认领一张名片，才能盖章',
      morningRequires: '墙上还没有内容，先钉一张吧',
      loading: '正在打开这面墙…',
      retry: '重试',
      anonSeal: '没有署名',
      calendar: '预订日历',
      calendarHint: '谁在哪天哪段时间占了，扫一眼就知道，别撞车。',
      calendarToday: '今天',
      calendarPrev: '上个月',
      calendarNext: '下个月',
      calendarBook: '预订',
      calendarBookDay: '预订这一天',
      calendarEditTitle: '改这张预订',
      calendarEmptyDay: '这一天还没有预订',
      calendarDayHint: '点一天看当天安排',
      calendarMonthCount: '本月 {n} 个预订',
      calendarDate: '哪一天',
      calendarStart: '开始',
      calendarEnd: '结束',
      calendarContent: '安排内容',
      calendarContentPlaceholder: '例如：和客户对需求、用会议室 A 做评审',
      calendarContentRequired: '写一下这段时间安排什么。',
      calendarDateInvalid: '日期不对，重选一天。',
      calendarTimeInvalid: '结束时间要晚于开始时间。',
      calendarConflict: '冲突',
      calendarConflictWith: '与 {who} 的 {range} 重叠',
      calendarConflictWarn: '注意：这段时间和 {who} 的 {range} 重叠，仍然可以订。',
      calendarSaved: '预订已上墙',
      calendarSaving: '正在订…',
      calendarUpdated: '预订已更新',
      calendarRemoved: '预订已撤掉',
      calendarMine: '我订的',
      calendarRemove: '撤掉',
      calendarNeedIdentity: '先认领一张名片，才能预订。',
      calendarUnknownAuthor: '一位同事',
      calendarDayKicker: '预订 · 这一天',
      calendarFormKicker: '预订 · 填一张',
      calendarWeekdays: '一,二,三,四,五,六,日',
    };
    const EN = {
      sidebarLabel: 'Ding Wall',
      brand: 'Ding Wall',
      subtitle: 'for three',
      newPin: 'New pin',
      morning: 'Morning',
      morningShort: 'Paper',
      claim: 'Claim card',
      editCard: 'My card',
      ideas: 'Ideas',
      todos: 'To-dos',
      echo: 'Anonymous box',
      pulse: 'Team',
      ideasHint: 'Pin it first, polish later.',
      todosHint: 'Drag a card to another quadrant to change urgency and importance. Each quadrant scrolls on its own.',
      matrixUrgency: 'Urgency',
      matrixImportance: 'Importance',
      matrixNotUrgent: 'Not urgent',
      matrixUrgent: 'Urgent',
      quadPlan: 'Plan',
      quadPlanHint: 'Important · not urgent',
      quadDo: 'Do now',
      quadDoHint: 'Important · urgent',
      quadLater: 'Later',
      quadLaterHint: 'Not important · not urgent',
      quadQuick: 'Quick win',
      quadQuickHint: 'Not important · urgent',
      quadrantLabel: 'Which quadrant?',
      matrixEmpty: 'This quadrant is empty',
      matrixAddHere: 'Click to add a to-do here',
      addHere: 'Add a to-do in this quadrant',
      matrixHint: 'Drag any card to another quadrant to change urgency / importance, or use Edit.',
      dropHere: 'Drop into this quadrant',
      dragLineHint: 'Drag this line to reorder',
      matrixLabel: 'To-do urgency and importance matrix',
      matrixPeople: 'Choose a member',
      matrixMine: 'Me',
      matrixPeerHint: 'Viewing {name}’s matrix. Only they can add to their own board.',
      echoHint: 'Say what is hard to say. No names.',
      pulseHint: 'What happened on the wall, at a glance.',
      drawIdea: 'Draw one',
      addIdea: 'Pin one',
      addTodo: 'Add card',
      hide: 'Hide',
      hideThis: 'Hide this line',
      hideCard: 'Hide the whole card',
      hiddenHint: 'Show hidden lines',
      unhide: 'Unhide',
      hiddenList: 'Hidden',
      showHiddenList: 'Show hidden',
      backToTodos: 'Back to to-dos',
      hiddenEmpty: 'Nothing hidden yet',
      allHidden: 'Everything is tucked away — open Hidden above',
      dragHint: 'Drag to reorder or change quadrant',
      drawLetter: 'Draw a letter',
      writeLetter: 'Write a letter',
      fire: 'Love it',
      echoSecond: 'Like',
      viewLetter: 'View letter',
      letterDetailTitle: 'Anonymous letter',
      pinned: 'Pinned to top',
      pin: 'Pin to top',
      unpin: 'Unpin',
      edit: 'Edit',
      delete: 'Delete',
      confirmDelete: 'Click again',
      save: 'Save',
      cancel: 'Cancel',
      open: 'Open',
      viewDetail: 'View note',
      ideaDetailTitle: 'Note details',
      close: 'Close',
      fold: 'Fold',
      read: 'Read',
      anonymous: 'Anonymous',
      anonymousShort: 'Anonymous',
      people: 'people',
      online: 'online',
      today: 'Pinned today',
      week: 'Last 7 days',
      weekTotal: 'This week',
      sheets: '',
      completion: 'Done rate',
      doneOf: 'done',
      members: 'Members',
      nothing: 'No data yet',
      emptyIdeasTitle: 'The wall is waiting for its first paper',
      emptyIdeasDesc: 'Half a sentence, a name, a sketch — everything counts.',
      emptyTodosTitle: 'No to-do cards yet',
      emptyTodosDesc: 'One card, one thing. Drag it along.',
      emptyLettersTitle: 'The box is empty',
      emptyLettersDesc: 'Say what is hard to say. No signature, no trace.',
      loadDemo: 'Load sample pins',
      clearDemo: 'Tear off samples',
      demoBanner: 'Showing sample pins',
      demoTag: 'Sample',
      composerIdeaTitle: 'Pin an idea',
      composerTodoTitle: 'Add a to-do',
      composerOpinionTitle: 'Write an anonymous letter',
      composerIdeaPlaceholder: 'Write it down first.',
      composerTodoPlaceholder: 'One thing to push forward this week.',
      composerOpinionPlaceholder: 'Say what you cannot say out loud.',
      idea: 'Idea',
      todo: 'To-do',
      opinion: 'Anonymous',
      moodCasual: 'Passing thought',
      moodSuggest: 'Strong suggestion',
      moodWorry: 'A bit worried',
      moodVent: 'Just venting',
      submit: 'Pin it',
      submitting: 'Pinning…',
      composerHint: 'Ctrl/⌘ + Enter to submit · Esc to close',
      anonymousNote: 'No author or identity is stored for this letter.',
      identityTitle: 'Who are you on the wall?',
      identityDesc: 'A name and a face for your notes and cards. Anonymous letters never use it.',
      identityEditTitle: 'Edit my card',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. River',
      emojiLabel: 'Pick a face',
      identitySubmit: 'Pin my card',
      identitySaving: 'Pinning…',
      nameRequired: 'Write a name first.',
      nameTooLong: 'At most 24 characters.',
      justNow: 'just now',
      yesterday: 'yesterday',
      minutesAgo: ' min ago',
      hoursAgo: ' h ago',
      daysAgo: ' d ago',
      statusTodo: 'Not started',
      statusDoing: 'In progress',
      statusDone: 'Done',
      cycleStatus: 'Change status',
      doneToast: 'One card done. Nice.',
      undo: 'Undo',
      moveDone: 'Card completed',
      undoDone: 'Undone',
      offRefresh: 'Refresh',
      sharedMode: 'Shared wall',
      localMode: 'Local wall',
      sharedHint: 'Connected to the team wall service',
      localHint: 'Stored on this device only',
      connectKicker: 'TEAM WALL · CONNECT',
      connectTitle: 'Connect to the team wall',
      connectDesc: 'Enter the team access code to join this shared wall. The code stays on this computer and is never shown in the UI.',
      accessCodeLabel: 'Team access code',
      accessCodePlaceholder: 'Paste the team access code',
      accessCodeRequired: 'Enter the team access code first.',
      connectAction: 'Connect',
      connecting: 'Connecting…',
      connectedToast: 'Connected to the team wall',
      connectTarget: 'Target: ',
      noAccessCode: 'No access code? Ask your team admin.',
      noMembers: 'Only you here',
      identityHint: 'Click your card to edit',
      morningTitle: 'Ding Wall · Morning Paper',
      morningIssue: 'Issue {n}',
      morningEditor: 'By the whole team',
      headline: 'Today\'s headline',
      ideasGlance: 'Ideas at a glance',
      todoBoard: 'To-do front',
      echoLetter: 'An anonymous letter',
      pulseLine: 'Team pulse',
      noTodo: 'Nothing queued. Breathe.',
      noEcho: 'No letters yet.',
      noIdea: 'The wall is empty. Pin the first note.',
      page: '/',
      prev: 'Prev',
      next: 'Next',
      autoPlay: 'Auto play',
      autoPlaying: 'Pause',
      exit: 'Exit',
      footerHint: 'N new pin · M morning · Esc close',
      offline: 'Cannot reach the wall, retrying…',
      errorPrefix: 'Something went wrong: ',
      demoToast: 'Sample pins loaded. Click around.',
      demoCleared: 'Samples torn off',
      ideaAdded: 'Idea pinned',
      todoAdded: 'To-do added',
      letterSent: 'Letter delivered',
      letterDeleted: 'Letter deleted',
      deletedToast: 'Deleted',
      restoredToast: 'Restored to the wall',
      updateAvailable: 'New version',
      updateNow: 'Update',
      updating: 'Updating…',
      updateLatest: 'You are on the latest version',
      updateRestart: 'Updated. Fully quit and restart Harness to apply it.',
      updateReload: 'Updated, reloading…',
      updateFailed: 'Update failed',
      reactNeedIdentity: 'Claim a card first',
      morningRequires: 'Nothing on the wall yet.',
      loading: 'Opening the wall…',
      retry: 'Retry',
      anonSeal: 'No signature',
      calendar: 'Booking calendar',
      calendarHint: 'See who holds which slot before you plan your own.',
      calendarToday: 'Today',
      calendarPrev: 'Previous month',
      calendarNext: 'Next month',
      calendarBook: 'Book',
      calendarBookDay: 'Book this day',
      calendarEditTitle: 'Edit booking',
      calendarEmptyDay: 'Nothing booked this day',
      calendarDayHint: 'Click a day to see its slots',
      calendarMonthCount: '{n} booked this month',
      calendarDate: 'Date',
      calendarStart: 'From',
      calendarEnd: 'To',
      calendarContent: 'What is it',
      calendarContentPlaceholder: 'e.g. client call, room A review',
      calendarContentRequired: 'Say what happens in this slot.',
      calendarDateInvalid: 'Pick a valid date.',
      calendarTimeInvalid: 'End time must be after start time.',
      calendarConflict: 'Overlap',
      calendarConflictWith: 'Overlaps {who} · {range}',
      calendarConflictWarn: 'Heads up: this overlaps {who} · {range}. You can still book it.',
      calendarSaved: 'Booking pinned',
      calendarSaving: 'Booking…',
      calendarUpdated: 'Booking updated',
      calendarRemoved: 'Booking removed',
      calendarMine: 'mine',
      calendarRemove: 'Remove',
      calendarNeedIdentity: 'Claim a card before booking.',
      calendarUnknownAuthor: 'A teammate',
      calendarDayKicker: 'BOOKINGS · DAY',
      calendarFormKicker: 'BOOKINGS · NEW',
      calendarWeekdays: 'Mon,Tue,Wed,Thu,Fri,Sat,Sun',
    };

    /* ------------------------------------------------------------ 工具 */
    function cx(...values) {
      return values.filter(Boolean).join(' ');
    }
    function textLength(value) {
      return Array.from(String(value || '')).length;
    }
    function loadSavedMember() {
      try {
        const raw = window.localStorage.getItem(MEMBER_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.id === 'string' && typeof parsed.name === 'string') return parsed;
      } catch {
        /* 忽略坏数据 */
      }
      return null;
    }
    function saveMember(member) {
      try {
        if (member) window.localStorage.setItem(MEMBER_KEY, JSON.stringify(member));
        else window.localStorage.removeItem(MEMBER_KEY);
      } catch {
        /* 隐私模式等：忽略 */
      }
    }
    function dayKey(date) {
      const d = date instanceof Date ? date : new Date(date);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    function relTime(iso, lang) {
      const then = new Date(iso).getTime();
      if (!Number.isFinite(then)) return '';
      const diff = Math.max(0, Date.now() - then);
      const minutes = Math.floor(diff / 60000);
      if (minutes < 1) return lang === 'zh' ? '刚刚' : 'just now';
      if (minutes < 60) return lang === 'zh' ? `${minutes} 分钟前` : `${minutes} min ago`;
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return lang === 'zh' ? `${hours} 小时前` : `${hours} h ago`;
      const days = Math.floor(hours / 24);
      if (days === 1) return lang === 'zh' ? '昨天' : 'yesterday';
      const d = new Date(then);
      if (days < 7) return lang === 'zh' ? `${days} 天前` : `${days} d ago`;
      return lang === 'zh' ? `${d.getMonth() + 1}月${d.getDate()}日` : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    function fullTime(iso, lang) {
      const d = new Date(iso);
      if (!Number.isFinite(d.getTime())) return '';
      return d.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    function todayLabel(lang) {
      return new Date().toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
      });
    }
    function truncate(text, max) {
      return text.length > max ? `${text.slice(0, max)}…` : text;
    }
    function isTypingTarget(target) {
      if (!target) return false;
      const tag = String(target.tagName || '').toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable === true;
    }
    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    /* @dw-bookings:start */
    /**
     * 预订复用共享墙上已有的「便签」记录来存：团队墙服务端只认 ideas/todos/opinions，
     * 加一个新接口就得重新部署服务端；用一条带标记的便签存预订，三位队友立刻能共享，
     * 也不用改仓库外的那台墙服务。记录长这样：
     *
     *   ⟦DW-BOOK/1⟧2026-11-24|09:00|10:00|和客户对需求
     *
     * 渲染前把这批便签从「灵感便签」里摘出来，只放进日历，所以墙上看到的还是干净的。
     * 想换成正规的 /bookings 接口时，只要替换本段里的 encode/decode 两个函数。
     */
    const BOOK_TAG = '⟦DW-BOOK/1⟧';
    const BOOK_CONTENT_MAX = 2000;
    const BOOK_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
    const BOOK_TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
    /** 单元格里只放时间段，内容留在点开后的详情里。 */
    const BOOK_CHIPS_PER_DAY = 2;

    function pad2(value) {
      return String(value).padStart(2, '0');
    }

    function keyOfDate(date) {
      const value = date instanceof Date ? date : new Date(date);
      if (!Number.isFinite(value.getTime())) return '';
      return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}`;
    }

    function isDateKey(value) {
      if (typeof value !== 'string' || !BOOK_DATE_RE.test(value)) return false;
      const date = new Date(`${value}T00:00:00`);
      return Number.isFinite(date.getTime()) && keyOfDate(date) === value;
    }

    function minutesOf(value) {
      const match = BOOK_TIME_RE.exec(typeof value === 'string' ? value : '');
      if (!match) return -1;
      return Number(match[1]) * 60 + Number(match[2]);
    }

    function rangeLabel(booking) {
      return `${booking.start}–${booking.end}`;
    }

    function encodeBooking(booking) {
      const text = String(booking && booking.text ? booking.text : '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, BOOK_CONTENT_MAX);
      return `${BOOK_TAG}${booking.date}|${booking.start}|${booking.end}|${text}`;
    }

    function decodeBooking(idea) {
      if (!idea || typeof idea.text !== 'string' || idea.text.slice(0, BOOK_TAG.length) !== BOOK_TAG) return null;
      const parts = idea.text.slice(BOOK_TAG.length).split('|');
      if (parts.length < 4) return null;
      const date = parts[0];
      const start = parts[1];
      const end = parts[2];
      const text = parts.slice(3).join('|').trim();
      if (!isDateKey(date) || minutesOf(start) < 0 || minutesOf(end) < 0 || text === '') return null;
      if (minutesOf(end) <= minutesOf(start)) return null;
      return {
        id: idea.id,
        authorId: typeof idea.authorId === 'string' ? idea.authorId : '',
        date,
        start,
        end,
        text,
        createdAt: idea.createdAt || '',
        updatedAt: idea.updatedAt || idea.createdAt || '',
        demo: idea.demo === true,
      };
    }

    /** 拆成「墙上真正的便签」「日历预订」和「共享隐藏清单」三部分。 */
    const HIDE_TAG = '⟦DW-HIDE/1⟧';

    /** 共享的「隐藏行」清单：一条带标记的便签，内容是 JSON；全队看到同一份。 */
    function encodeHideIndex(entries) {
      const clean = [];
      const seen = new Set();
      for (const entry of Array.isArray(entries) ? entries : []) {
        if (!entry || typeof entry.todoId !== 'string' || typeof entry.text !== 'string') continue;
        if (!entry.todoId || !entry.text) continue;
        const key = `${entry.todoId}\u0000${entry.text}`;
        if (seen.has(key)) continue;
        seen.add(key);
        clean.push({ todoId: entry.todoId, text: entry.text });
      }
      // 记录本身就是一条便签，受便签长度上限约束：超了就从最早的开始丢。
      let payload = JSON.stringify({ version: 1, hidden: clean });
      while (clean.length > 0 && HIDE_TAG.length + payload.length > 1900) {
        clean.shift();
        payload = JSON.stringify({ version: 1, hidden: clean });
      }
      return `${HIDE_TAG}${payload}`;
    }

    function decodeHideIndex(idea) {
      if (!idea || typeof idea.text !== 'string' || idea.text.slice(0, HIDE_TAG.length) !== HIDE_TAG) return null;
      try {
        const parsed = JSON.parse(idea.text.slice(HIDE_TAG.length));
        const list = parsed && Array.isArray(parsed.hidden) ? parsed.hidden : [];
        const entries = list
          .filter((entry) => entry && typeof entry.todoId === 'string' && typeof entry.text === 'string' && entry.todoId && entry.text)
          .map((entry) => ({ todoId: entry.todoId, text: entry.text }));
        return { entries };
      } catch {
        return null;
      }
    }

    function splitBookings(ideas) {
      const list = Array.isArray(ideas) ? ideas : [];
      const wallIdeas = [];
      const bookings = [];
      let hideRecord = null;
      let hidden = [];
      for (const idea of list) {
        const booking = decodeBooking(idea);
        if (booking) {
          bookings.push(booking);
          continue;
        }
        const hideIndex = decodeHideIndex(idea);
        if (hideIndex) {
          const stamp = String(idea.updatedAt || idea.createdAt || '');
          const current = hideRecord ? String(hideRecord.updatedAt || hideRecord.createdAt || '') : '';
          if (!hideRecord || stamp > current) {
            hideRecord = idea;
            hidden = hideIndex.entries;
          }
          continue;
        }
        wallIdeas.push(idea);
      }
      bookings.sort((a, b) => (a.date === b.date ? minutesOf(a.start) - minutesOf(b.start) : a.date < b.date ? -1 : 1));
      return { ideas: wallIdeas, bookings, hidden, hideRecord };
    }

    function overlapsWith(a, b) {
      if (!a || !b || !a.id || a.id === b.id) return false;
      if (a.date !== b.date) return false;
      return minutesOf(a.start) < minutesOf(b.end) && minutesOf(b.start) < minutesOf(a.end);
    }

    /** 与某条预订时间重叠的其它预订。 */
    function conflictsOf(booking, bookings) {
      return (Array.isArray(bookings) ? bookings : []).filter((other) => overlapsWith(booking, other));
    }

    /** 同一天里有没有互相重叠的预订。 */
    function hasConflict(bookings) {
      const list = Array.isArray(bookings) ? bookings : [];
      for (let i = 0; i < list.length; i += 1) {
        for (let j = i + 1; j < list.length; j += 1) {
          if (overlapsWith({ ...list[i], id: list[i].id || `a${i}` }, { ...list[j], id: list[j].id || `b${j}` })) return true;
        }
      }
      return false;
    }

    function bookingsOn(bookings, dateKey) {
      return (Array.isArray(bookings) ? bookings : []).filter((booking) => booking.date === dateKey);
    }

    /** 一个月的 6×7 格子，周一在左、周日在右。 */
    function monthGrid(year, month) {
      const first = new Date(year, month, 1);
      const offset = (first.getDay() + 6) % 7;
      const cells = [];
      for (let index = 0; index < 42; index += 1) {
        const date = new Date(year, month, 1 - offset + index);
        cells.push({
          key: keyOfDate(date),
          day: date.getDate(),
          inMonth: date.getMonth() === month,
          weekend: date.getDay() === 0 || date.getDay() === 6,
        });
      }
      return cells;
    }

    /**
     * 时间下拉的档位：30 分钟一档，整天可选。
     * 开始只能到 23:00、结束从 00:30 起，这样「结束晚于开始」永远有解。
     */
    const BOOK_STEP_MINUTES = 30;
    const BOOK_DAY_MINUTES = 24 * 60;

    function timeOptions(from, to, step) {
      const options = [];
      for (let minutes = from; minutes <= to; minutes += step) {
        options.push(`${pad2(Math.floor(minutes / 60))}:${pad2(minutes % 60)}`);
      }
      return options;
    }

    const BOOK_START_TIMES = timeOptions(0, BOOK_DAY_MINUTES - 60, BOOK_STEP_MINUTES);
    const BOOK_END_TIMES = timeOptions(BOOK_STEP_MINUTES, BOOK_DAY_MINUTES - 30, BOOK_STEP_MINUTES);

    /** 下拉要能显示历史值（比如以前手填的 09:15），所以把当前值补进选项里。 */
    function timeChoices(options, value) {
      if (typeof value !== 'string' || minutesOf(value) < 0 || options.includes(value)) return options;
      return [...options, value].sort((a, b) => minutesOf(a) - minutesOf(b));
    }
    /* @dw-bookings:end */

    /* -------------------------------------------------------------- API */
    async function request(path, { method = 'GET', body, memberId } = {}) {
      const headers = { accept: 'application/json', 'x-client-id': CLIENT_ID };
      if (body !== undefined) headers['content-type'] = 'application/json';
      if (memberId) headers['x-member-id'] = memberId;
      const response = await fetch(`${API}${path}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = payload && payload.error && payload.error.message;
        const error = new Error(typeof message === 'string' ? message : `request failed (${response.status})`);
        error.code = payload && payload.error && payload.error.code;
        error.status = response.status;
        throw error;
      }
      return payload;
    }

    /* ---------------------------------------------------------- 样式表 */
    const CSS = String.raw`
/* ============================================================
   钉一钉 · 三个人的墙 —— 面板视觉层（Coral 纸张文具主题）
   纸感底色 / 宋体标题 / 便签 / 图钉 / 胶带 / 牛皮纸信箱 / 方格纸
   ============================================================ */
.dw-root {
  --dw-paper: #f3ecdf;
  --dw-paper-deep: #e9dfcd;
  --dw-paper-warm: #f7f1e5;
  --dw-card: #faf6ec;
  --dw-ink: #22201c;
  --dw-ink-soft: #5c554a;
  --dw-ink-faint: #8a8175;
  --dw-rule: rgba(34, 32, 28, 0.16);
  --dw-rule-soft: rgba(34, 32, 28, 0.09);
  --dw-red: #c3472f;
  --dw-red-deep: #9e3524;
  --dw-red-wash: rgba(195, 71, 47, 0.1);
  --dw-amber: #d99a2b;
  --dw-amber-deep: #a9711a;
  --dw-amber-wash: rgba(217, 154, 43, 0.16);
  --dw-blue: #2f5375;
  --dw-blue-deep: #223e58;
  --dw-green: #57795f;
  --dw-green-deep: #405d47;
  --dw-kraft: #d8c3a1;
  --dw-kraft-deep: #c3a880;
  --dw-sticky-1: #f0d9a8;
  --dw-sticky-2: #e8c3b8;
  --dw-sticky-3: #c9d8dd;
  --dw-sticky-4: #d6dfc8;
  --dw-sticky-5: #efe3c2;
  --dw-font-display: "Songti SC", "Songti TC", "STSong", "Noto Serif SC",
    "Source Han Serif SC", "SimSun", serif;
  --dw-font-body: "PingFang SC", "Hiragino Sans GB", "Noto Sans SC",
    "Microsoft YaHei", system-ui, -apple-system, "Segoe UI", sans-serif;
  --dw-font-label: "Avenir Next Condensed", "Arial Narrow", "PingFang SC",
    "Hiragino Sans GB", sans-serif;
  --dw-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --dw-shadow-note: 0 1px 0 rgba(34, 32, 28, 0.1),
    0 2px 3px -1px rgba(34, 32, 28, 0.16),
    0 14px 20px -16px rgba(34, 32, 28, 0.5);
  --dw-shadow-lift: 0 2px 0 rgba(34, 32, 28, 0.07),
    0 22px 30px -18px rgba(34, 32, 28, 0.5);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  color-scheme: light;
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 13px;
  line-height: 1.65;
  background-color: var(--dw-paper);
  background-image:
    radial-gradient(120% 90% at 18% 0%, rgba(255, 249, 232, 0.9) 0%, rgba(255, 249, 232, 0) 55%),
    radial-gradient(80% 70% at 92% 12%, rgba(232, 205, 166, 0.28) 0%, rgba(232, 205, 166, 0) 60%),
    radial-gradient(120% 120% at 50% 105%, rgba(150, 126, 94, 0.18) 0%, rgba(150, 126, 94, 0) 55%),
    repeating-linear-gradient(92deg, rgba(124, 103, 76, 0.035) 0 1px, transparent 1px 4px),
    repeating-linear-gradient(2deg, rgba(255, 255, 255, 0.05) 0 1px, transparent 1px 5px);
  container-type: inline-size;
  -webkit-font-smoothing: antialiased;
}
.dw-root::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.5;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.055'/%3E%3C/svg%3E");
}
.dw-root *,
.dw-root *::before,
.dw-root *::after {
  box-sizing: border-box;
}
.dw-root button,
.dw-root input,
.dw-root textarea,
.dw-root select {
  font: inherit;
}
.dw-root h1,
.dw-root h2,
.dw-root h3,
.dw-root p {
  margin: 0;
}
.dw-root :focus-visible {
  outline: 2px solid var(--dw-red);
  outline-offset: 2px;
}
.dw-root ::selection {
  background: var(--dw-amber-wash);
  color: var(--dw-ink);
}
.dw-spacer {
  flex: 1;
}

/* ------------------------------------------------------------- 顶栏 */
.dw-head {
  position: relative;
  z-index: 1;
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
  flex-wrap: wrap;
  padding: 20px clamp(16px, 2.4cqw, 30px) 13px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-brand {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  min-width: 0;
}
.dw-pin {
  flex: none;
  width: clamp(18px, 2.1cqw, 26px);
  height: clamp(18px, 2.1cqw, 26px);
  margin-top: 9px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, #f4a08e 0%, #d35b41 34%, #a53a26 78%, #7d2a1a 100%);
  box-shadow:
    0 2px 2px rgba(34, 32, 28, 0.35),
    0 6px 8px -4px rgba(34, 32, 28, 0.45),
    inset 0 -1px 2px rgba(80, 20, 10, 0.5);
  transform: rotate(-9deg);
}
.dw-brand h1 {
  font-family: var(--dw-font-display);
  font-size: clamp(34px, 4.6cqw, 56px);
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: 0.015em;
  color: var(--dw-ink);
}
.dw-brand__ver {
  margin-left: 9px;
  font-family: var(--dw-font-label);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.1em;
  color: var(--dw-ink-faint);
  vertical-align: middle;
  white-space: nowrap;
}
.dw-head-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 9px;
  min-width: 0;
}
.dw-date {
  display: flex;
  align-items: baseline;
  gap: 9px;
  font-family: var(--dw-font-display);
  font-size: 12.5px;
  letter-spacing: 0.04em;
  color: var(--dw-ink-soft);
  white-space: nowrap;
}
.dw-date::before {
  content: "TODAY";
  font-family: var(--dw-font-label);
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--dw-ink-faint);
}
.dw-head-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}
.dw-presence {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-right: 2px;
}
.dw-face {
  position: relative;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid rgba(34, 32, 28, 0.24);
  background: var(--dw-card);
  box-shadow: 0 1px 2px rgba(34, 32, 28, 0.16);
  font-size: 14px;
  line-height: 1;
}
.dw-face.is-online::after {
  content: "";
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dw-green);
  border: 1.5px solid var(--dw-paper);
}
.dw-people-count {
  margin-left: 2px;
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--dw-ink-faint);
  white-space: nowrap;
}

/* ------------------------------------------------------------- 按钮 */
.dw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 6px 13px;
  border: 1px solid var(--dw-ink);
  border-radius: 3px;
  background: transparent;
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 12px;
  letter-spacing: 0.03em;
  cursor: pointer;
  white-space: nowrap;
  transition:
    transform 0.16s var(--dw-ease),
    background-color 0.16s var(--dw-ease),
    color 0.16s var(--dw-ease),
    border-color 0.16s var(--dw-ease),
    box-shadow 0.16s var(--dw-ease);
}
.dw-btn:hover {
  background: var(--dw-ink);
  color: var(--dw-paper-warm);
}
.dw-btn:active {
  transform: translate(1px, 1px);
}
.dw-btn--primary {
  background: var(--dw-red);
  border-color: var(--dw-red-deep);
  color: #fff7ec;
  box-shadow: 2px 2px 0 rgba(158, 53, 36, 0.35);
}
.dw-btn--primary:hover {
  background: var(--dw-red-deep);
  color: #fff7ec;
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 rgba(158, 53, 36, 0.32);
}
.dw-btn--ink {
  background: var(--dw-ink);
  border-color: var(--dw-ink);
  color: var(--dw-paper-warm);
  box-shadow: 2px 2px 0 rgba(34, 32, 28, 0.16);
}
.dw-btn--ink:hover {
  background: var(--dw-red-deep);
  border-color: var(--dw-red-deep);
  color: #fff7ec;
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 rgba(34, 32, 28, 0.2);
}
.dw-btn--quiet {
  border-color: transparent;
  color: var(--dw-ink-soft);
}
.dw-btn--quiet:hover {
  background: rgba(34, 32, 28, 0.06);
  color: var(--dw-ink);
  border-color: transparent;
}
.dw-btn--small {
  min-height: 29px;
  padding: 4px 10px;
  font-size: 11.5px;
}
.dw-btn--collapse:last-child {
  border-color: rgba(34, 32, 28, 0.22);
  background: rgba(255, 255, 255, 0.35);
}
.dw-btn--collapse:last-child:hover {
  background: var(--dw-ink);
  color: var(--dw-paper-warm);
}
.dw-kbd {
  font-family: var(--dw-font-label);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  line-height: 1.4;
  padding: 0 3px;
  border: 1px solid currentColor;
  border-radius: 2px;
  opacity: 0.6;
}

/* ------------------------------------------------------------- 主体 */
.dw-scroll {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 18px clamp(14px, 2.2cqw, 28px) 96px;
  scrollbar-width: thin;
  scrollbar-color: rgba(34, 32, 28, 0.24) transparent;
}
.dw-scroll::-webkit-scrollbar {
  width: 10px;
}
.dw-scroll::-webkit-scrollbar-thumb {
  background: rgba(34, 32, 28, 0.22);
  border: 3px solid transparent;
  background-clip: content-box;
  border-radius: 99px;
}
.dw-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 22px;
  align-items: start;
}
.dw-rail {
  display: flex;
  flex-direction: column;
  gap: 26px;
  min-width: 0;
}
.dw-section {
  min-width: 0;
}

/* ------------------------------------------------------- 区块标题 */
.dw-section__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    "label tools"
    "title tools"
    "hint tools";
  align-items: end;
  gap: 2px 16px;
  padding-bottom: 10px;
  margin-bottom: 14px;
  border-bottom: 1px dashed var(--dw-rule);
}
.dw-section__label {
  grid-area: label;
  display: flex;
  align-items: baseline;
  gap: 9px;
}
.dw-num {
  font-family: var(--dw-font-label);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--dw-red);
}
.dw-tag {
  font-family: var(--dw-font-label);
  font-size: 8.5px;
  letter-spacing: 0.26em;
  color: var(--dw-ink-faint);
}
.dw-section__title {
  grid-area: title;
  display: block;
}
.dw-section__title h2 {
  font-family: var(--dw-font-display);
  font-size: clamp(20px, 2cqw, 26px);
  font-weight: 600;
  letter-spacing: 0.05em;
  line-height: 1.25;
}
.dw-section__hint {
  grid-area: hint;
  display: block;
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--dw-ink-soft);
  line-height: 1.6;
}
.dw-tools {
  grid-area: tools;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
  align-self: end;
}
.dw-demo {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin: 0 0 14px;
  padding: 8px 12px;
  border: 1px dashed var(--dw-amber-deep);
  background: var(--dw-amber-wash);
  border-radius: 2px;
  font-size: 11.5px;
  color: var(--dw-ink-soft);
}
.dw-banner {
  margin-bottom: 12px;
  padding: 7px 12px;
  border: 1px solid rgba(195, 71, 47, 0.3);
  background: var(--dw-red-wash);
  border-radius: 2px;
  font-size: 11.5px;
  color: var(--dw-red-deep);
}
.dw-update {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  padding: 7px 10px 7px 12px;
  border: 1px solid rgba(195, 71, 47, 0.28);
  background: var(--dw-red-wash);
  border-radius: 2px;
  font-size: 11.5px;
  color: var(--dw-red-deep);
}
.dw-update__text {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  gap: 8px;
  align-items: baseline;
}
.dw-update__msg {
  color: var(--dw-ink-soft);
}
.dw-update .dw-btn {
  flex: none;
}
.dw-in {
  animation: dw-in 0.22s var(--dw-ease) both;
}
@keyframes dw-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* --------------------------------------------------------- 01 便签 */
.dw-notes {
  columns: 2;
  column-gap: 14px;
  padding-top: 14px;
}
.dw-note {
  --dw-tilt: 0deg;
  --dw-sticky: var(--dw-sticky-1);
  position: relative;
  break-inside: avoid;
  margin: 0 0 16px;
  padding: 20px 14px 12px;
  background-color: var(--dw-sticky);
  background-image:
    linear-gradient(158deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 46%),
    radial-gradient(125% 95% at 92% 102%, rgba(120, 96, 60, 0.18) 0%, rgba(120, 96, 60, 0) 56%),
    radial-gradient(90% 70% at 0% 0%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 60%),
    repeating-linear-gradient(0deg, rgba(34, 32, 28, 0.02) 0 1px, transparent 1px 3px);
  border-radius: 1px 2px 3px 1px;
  box-shadow: var(--dw-shadow-note);
  transform: rotate(var(--dw-tilt));
  transform-origin: 50% 10%;
  transition:
    transform 0.24s var(--dw-ease),
    box-shadow 0.24s var(--dw-ease);
  cursor: pointer;
  overflow-wrap: anywhere;
}
.dw-note--tone-1 {
  --dw-sticky: var(--dw-sticky-1);
}
.dw-note--tone-2 {
  --dw-sticky: var(--dw-sticky-2);
}
.dw-note--tone-3 {
  --dw-sticky: var(--dw-sticky-3);
}
.dw-note--tone-4 {
  --dw-sticky: var(--dw-sticky-4);
}
.dw-note--tone-5 {
  --dw-sticky: var(--dw-sticky-5);
}
/* 右下角微翘 */
.dw-note::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 24px;
  height: 24px;
  border-radius: 0 0 3px 0;
  background: linear-gradient(
    315deg,
    rgba(255, 255, 255, 0.62) 0%,
    rgba(255, 255, 255, 0.12) 42%,
    rgba(255, 255, 255, 0) 60%
  );
  box-shadow: -1px -1px 3px rgba(120, 96, 60, 0.16) inset;
  pointer-events: none;
}
/* 图钉 / 胶带 */
.dw-notes .dw-note:nth-child(3n + 1)::before {
  content: "";
  position: absolute;
  top: -6px;
  left: 50%;
  z-index: 3;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  transform: translateX(-50%) rotate(-8deg);
  background: radial-gradient(circle at 34% 30%, #f4a08e 0%, #d35b41 34%, #a53a26 78%, #7d2a1a 100%);
  box-shadow:
    0 2px 2px rgba(34, 32, 28, 0.35),
    0 6px 8px -4px rgba(34, 32, 28, 0.45),
    inset 0 -1px 2px rgba(80, 20, 10, 0.5);
}
.dw-notes .dw-note:nth-child(3n + 2)::before {
  content: "";
  position: absolute;
  top: -7px;
  left: 16px;
  z-index: 3;
  width: 66px;
  height: 20px;
  transform: rotate(-3deg);
  background:
    linear-gradient(180deg, rgba(255, 253, 240, 0.62), rgba(244, 235, 205, 0.5)),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.16) 0 2px, rgba(0, 0, 0, 0.03) 2px 4px);
  border-left: 1px solid rgba(120, 100, 70, 0.14);
  border-right: 1px solid rgba(120, 100, 70, 0.14);
  box-shadow: 0 1px 2px rgba(34, 32, 28, 0.12);
  clip-path: polygon(2% 8%, 98% 0%, 100% 92%, 4% 100%);
}
.dw-note:hover {
  transform: rotate(calc(var(--dw-tilt) * 0.25)) translateY(-3px);
  box-shadow:
    0 1px 0 rgba(34, 32, 28, 0.1),
    0 4px 6px -2px rgba(34, 32, 28, 0.18),
    0 22px 28px -20px rgba(34, 32, 28, 0.55);
}
.dw-note.is-open {
  z-index: 5;
  transform: rotate(0deg) translateY(-1px);
  box-shadow: var(--dw-shadow-lift);
  cursor: default;
}
.dw-note.is-pinned {
  box-shadow:
    0 0 0 1px rgba(195, 71, 47, 0.18),
    0 2px 3px -1px rgba(34, 32, 28, 0.18),
    0 14px 20px -14px rgba(34, 32, 28, 0.48);
}
.dw-note__top {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  font-size: 10.5px;
  color: var(--dw-ink-soft);
}
.dw-face-mini {
  font-size: 12px;
  line-height: 1;
}
.dw-note__time {
  font-size: 10px;
  color: var(--dw-ink-faint);
}
.dw-pin-note {
  font-size: 11px;
  line-height: 1;
}
.dw-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--dw-rule);
  font-size: 9.5px;
  letter-spacing: 0.03em;
  color: var(--dw-ink-soft);
  white-space: nowrap;
}
.dw-chip--demo {
  position: absolute;
  top: -1px;
  right: -1px;
  z-index: 6;
  padding: 2px 7px 2px 6px;
  border: 0;
  border-radius: 0 2px 0 7px;
  font-family: var(--dw-font-label);
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--dw-ink);
  background: var(--dw-amber);
  box-shadow: 0 1px 2px rgba(34, 32, 28, 0.2);
  pointer-events: none;
}
.dw-note__text {
  margin: 8px 0 10px;
  font-size: 13.5px;
  line-height: 1.68;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dw-ink);
}
.dw-note__text.is-clamped {
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.dw-note__foot {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.dw-react {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 27px;
  padding: 2px 8px;
  border: 1px solid rgba(34, 32, 28, 0.22);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.34);
  font-size: 10.5px;
  line-height: 1;
  color: var(--dw-ink-soft);
  cursor: pointer;
  transition:
    transform 0.16s var(--dw-ease),
    background-color 0.16s var(--dw-ease),
    border-color 0.16s var(--dw-ease),
    color 0.16s var(--dw-ease);
}
.dw-react:hover {
  transform: translateY(-1px);
  border-color: var(--dw-ink-soft);
  background: rgba(255, 255, 255, 0.62);
  color: var(--dw-ink);
}
.dw-react.is-mine {
  border-color: var(--dw-red);
  color: var(--dw-red-deep);
  background: var(--dw-red-wash);
}
.dw-react.is-stamping {
  animation: dw-stamp 0.55s var(--dw-ease);
}
@keyframes dw-stamp {
  0% {
    transform: scale(1.28) rotate(-4deg);
  }
  45% {
    transform: scale(0.9) rotate(1deg);
  }
  100% {
    transform: scale(1) rotate(0);
  }
}
.dw-react__count {
  font-family: var(--dw-font-display);
  font-size: 10.5px;
  opacity: 0.82;
}
.dw-note__expand {
  margin-left: auto;
  padding: 3px 2px;
  border: 0;
  background: transparent;
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--dw-ink-faint);
  text-decoration: underline;
  text-decoration-style: dotted;
  text-decoration-color: var(--dw-rule);
  text-underline-offset: 3px;
  cursor: pointer;
}
.dw-note__expand:hover {
  color: var(--dw-ink);
  text-decoration-color: currentColor;
}
.dw-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px dashed rgba(34, 32, 28, 0.18);
}
.dw-linkbtn {
  padding: 2px 5px;
  border: 0;
  border-radius: 2px;
  background: transparent;
  font-size: 11px;
  color: var(--dw-ink-soft);
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 3px;
}
.dw-linkbtn:hover {
  color: var(--dw-ink);
  text-decoration-color: var(--dw-rule);
}
.dw-linkbtn--danger:hover {
  color: var(--dw-red-deep);
}
.dw-linkbtn.is-armed {
  color: var(--dw-red);
  font-weight: 600;
}
.dw-editor {
  cursor: auto;
}
.dw-textarea {
  width: 100%;
  min-height: 84px;
  resize: vertical;
  padding: 9px 10px;
  border: 1px solid rgba(34, 32, 28, 0.28);
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.42);
  font-family: var(--dw-font-body);
  font-size: 13px;
  line-height: 1.65;
  color: var(--dw-ink);
}
.dw-textarea:focus {
  outline: none;
  border-color: var(--dw-ink);
  background: rgba(255, 255, 255, 0.68);
}
.dw-form-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed var(--dw-rule);
}

/* --------------------------------------------------------- 02 待办 */
.dw-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dw-todo {
  position: relative;
  padding: 13px 13px 10px 30px;
  background-color: var(--dw-card);
  background-image:
    linear-gradient(
      90deg,
      transparent 0 27px,
      rgba(195, 71, 47, 0.26) 27px 28px,
      transparent 28px 100%
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0 27px,
      rgba(47, 83, 117, 0.12) 27px 28px
    );
  border: 1px solid rgba(34, 32, 28, 0.16);
  border-radius: 2px;
  box-shadow:
    0 1px 0 rgba(34, 32, 28, 0.08),
    0 3px 5px -3px rgba(34, 32, 28, 0.28);
  cursor: default;
  overflow-wrap: anywhere;
  transition:
    transform 0.2s var(--dw-ease),
    box-shadow 0.2s var(--dw-ease),
    opacity 0.2s var(--dw-ease);
}
.dw-todo::before {
  content: "";
  position: absolute;
  left: 8px;
  top: 14px;
  bottom: 14px;
  width: 10px;
  pointer-events: none;
  opacity: 0.55;
  background-image: radial-gradient(circle at 50% 50%, rgba(34, 32, 28, 0.2) 1.6px, transparent 2.2px);
  background-size: 10px 26px;
}
.dw-todo:hover {
  transform: translateY(-2px);
  box-shadow:
    0 2px 0 rgba(34, 32, 28, 0.08),
    0 16px 22px -16px rgba(34, 32, 28, 0.42);
}
.dw-todo.is-done {
  opacity: 0.78;
}
.dw-todo__status {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid rgba(34, 32, 28, 0.22);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.38);
  font-size: 12px;
  line-height: 1;
  color: var(--dw-ink-faint);
  cursor: pointer;
  transition:
    background-color 0.18s var(--dw-ease),
    border-color 0.18s var(--dw-ease),
    color 0.18s var(--dw-ease),
    transform 0.18s var(--dw-ease);
}
.dw-todo__status:hover {
  transform: scale(1.08);
  border-color: var(--dw-ink-soft);
}
.dw-todo__status.is-doing {
  color: var(--dw-amber-deep);
  border-color: rgba(169, 113, 26, 0.45);
  background: var(--dw-amber-wash);
}
.dw-todo__status.is-done {
  color: var(--dw-green-deep);
  border-color: rgba(64, 93, 71, 0.42);
  background: rgba(87, 121, 95, 0.14);
  font-weight: 700;
}
.dw-todo__top {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  font-size: 10.5px;
  color: var(--dw-ink-soft);
}
.dw-todo__text {
  margin: 6px 0 8px;
  font-size: 12.5px;
  line-height: 1.62;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dw-todo__line {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}
.dw-todo__line + .dw-todo__line {
  margin-top: 2px;
}
.dw-todo__line .dw-todo__status {
  width: 17px;
  height: 17px;
  margin-top: 1px;
  font-size: 10px;
}
.dw-todo__line.is-blank {
  height: 1.62em;
}
.dw-todo__line-text {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.dw-todo__line.is-done .dw-todo__line-text {
  color: var(--dw-ink-soft);
  text-decoration: line-through;
  text-decoration-color: var(--dw-red);
  text-decoration-thickness: 2px;
  text-decoration-skip-ink: none;
}
.dw-todo__line.is-doing .dw-todo__line-text {
  color: var(--dw-ink);
}
.dw-todo__foot {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  margin-top: 2px;
  padding-top: 7px;
  border-top: 1px dotted rgba(34, 32, 28, 0.13);
}


/* --------------------------------------------------------- 03 信箱 */
.dw-mailbox {
  position: relative;
  padding: 14px;
  background-color: var(--dw-kraft);
  background-image:
    radial-gradient(90% 120% at 0% 0%, rgba(255, 246, 226, 0.42) 0%, rgba(255, 246, 226, 0) 52%),
    radial-gradient(120% 100% at 100% 100%, rgba(107, 79, 45, 0.22) 0%, rgba(107, 79, 45, 0) 60%),
    repeating-linear-gradient(0deg, rgba(91, 66, 36, 0.06) 0 1px, transparent 1px 3px);
  border-radius: 2px;
  box-shadow:
    0 0 0 1px rgba(34, 32, 28, 0.12),
    0 14px 24px -22px rgba(34, 32, 28, 0.7);
}
.dw-slot {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  margin: 0 10px 12px;
  border: 1px solid rgba(34, 32, 28, 0.34);
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(34, 32, 28, 0.16), rgba(255, 255, 255, 0.18));
  box-shadow: inset 0 2px 4px rgba(34, 32, 28, 0.28);
}
.dw-slot::after {
  content: "LETTERS";
  font-family: var(--dw-font-label);
  font-size: 8px;
  letter-spacing: 0.34em;
  color: rgba(34, 32, 28, 0.5);
  transform: translateY(1px);
}
.dw-letters {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: clamp(280px, 44cqw, 560px);
  overflow-y: auto;
  padding-right: 2px;
  scrollbar-width: thin;
  scrollbar-color: rgba(34, 32, 28, 0.24) transparent;
}
.dw-letter {
  position: relative;
  padding: 12px 12px 9px;
  background-color: var(--dw-card);
  background-image:
    linear-gradient(164deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0) 52%),
    repeating-linear-gradient(0deg, rgba(34, 32, 28, 0.018) 0 1px, transparent 1px 3px);
  border: 1px solid rgba(34, 32, 28, 0.2);
  border-radius: 2px 2px 5px 2px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.5) inset,
    0 2px 3px -2px rgba(34, 32, 28, 0.35),
    0 8px 12px -12px rgba(34, 32, 28, 0.5);
  cursor: pointer;
  overflow-wrap: anywhere;
  transition:
    transform 0.2s var(--dw-ease),
    box-shadow 0.2s var(--dw-ease);
}
.dw-letter::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 24px;
  pointer-events: none;
  opacity: 0.5;
  background:
    linear-gradient(150deg, transparent 49.5%, rgba(34, 32, 28, 0.08) 50%, transparent 50.5%),
    linear-gradient(30deg, transparent 49.5%, rgba(34, 32, 28, 0.08) 50%, transparent 50.5%);
}
.dw-letter:hover {
  transform: translateY(-2px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.5) inset,
    0 14px 20px -16px rgba(34, 32, 28, 0.5);
}
.dw-letter.is-open {
  background-color: var(--dw-paper-warm);
  cursor: default;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.5) inset,
    var(--dw-shadow-lift);
}
.dw-letter__head {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  font-size: 10px;
  color: var(--dw-ink-faint);
}
.dw-mood {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 6px;
  border: 1px solid var(--dw-rule);
  border-radius: 999px;
  font-size: 9.5px;
  color: var(--dw-ink-soft);
}
.dw-mood--suggest {
  color: var(--dw-red-deep);
  border-color: rgba(195, 71, 47, 0.3);
  background: var(--dw-red-wash);
}
.dw-mood--worry {
  color: var(--dw-amber-deep);
  border-color: rgba(217, 154, 43, 0.35);
  background: var(--dw-amber-wash);
}
.dw-mood--vent {
  color: var(--dw-ink-soft);
  border-color: rgba(34, 32, 28, 0.2);
  background: rgba(34, 32, 28, 0.04);
}
.dw-mood--casual {
  color: var(--dw-ink-soft);
}
.dw-letter__text {
  margin: 8px 0;
  font-size: 12.5px;
  line-height: 1.66;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dw-letter__text.is-clamped {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.dw-letter__foot {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.dw-letter__seal {
  margin-left: auto;
  padding: 0 6px;
  border: 1px dashed var(--dw-rule);
  border-radius: 999px;
  font-size: 9.5px;
  color: var(--dw-ink-faint);
}
.dw-letter__stamp-line {
  margin-top: 8px;
  font-size: 10px;
  color: var(--dw-ink-faint);
}
.dw-mailbox .dw-empty {
  border-color: rgba(34, 32, 28, 0.28);
  background: rgba(255, 255, 255, 0.25);
}

/* --------------------------------------------------------- 04 心律 */
.dw-pulse {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(170px, 0.72fr) minmax(200px, 1fr);
  grid-template-areas:
    "charthead today members"
    "chart completion members"
    "chart completion members";
  gap: 4px 24px;
  align-items: start;
  padding: 16px 18px;
  background-color: #f6f0e3;
  background-image:
    linear-gradient(rgba(47, 83, 117, 0.13) 1px, transparent 1px),
    linear-gradient(90deg, rgba(47, 83, 117, 0.13) 1px, transparent 1px),
    linear-gradient(rgba(47, 83, 117, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(47, 83, 117, 0.05) 1px, transparent 1px);
  background-size:
    48px 48px,
    48px 48px,
    12px 12px,
    12px 12px;
  border-radius: 2px;
  box-shadow: 0 0 0 1px rgba(34, 32, 28, 0.1);
}
.dw-pulse__head {
  grid-area: charthead;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--dw-blue-deep);
}
.dw-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 9.5px;
  color: var(--dw-ink-soft);
}
.dw-legend span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.dw-dot {
  display: inline-block;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dw-ink-faint);
}
.dw-dot--idea {
  background: var(--dw-amber);
}
.dw-dot--todo {
  background: var(--dw-blue);
}
.dw-dot--opinion {
  background: var(--dw-green);
}
.dw-dot--online {
  background: var(--dw-green);
}
.dw-week-wrap {
  grid-area: chart;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 132px;
  padding-top: 10px;
  padding-right: 18px;
  border-right: 1px solid rgba(47, 83, 117, 0.18);
}
.dw-week {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 118px;
  padding-bottom: 2px;
  border-bottom: 1px solid rgba(47, 83, 117, 0.28);
}
.dw-week__col {
  flex: 1;
  display: flex;
  flex-direction: column-reverse;
  gap: 1px;
  height: 100%;
}
.dw-week__bar {
  width: 100%;
  border-radius: 2px 3px 1px 2px;
  opacity: 0.88;
}
.dw-week__bar--ideas {
  background: var(--dw-amber);
}
.dw-week__bar--todos {
  background: var(--dw-blue);
}
.dw-week__bar--opinions {
  background: var(--dw-green);
}
.dw-week__labels {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}
.dw-week__label {
  flex: 1;
  text-align: center;
  font-size: 8.5px;
  color: var(--dw-ink-faint);
  white-space: nowrap;
}
.dw-stats {
  display: contents;
}
.dw-stats > div:nth-child(1) {
  grid-area: today;
  padding-top: 6px;
}
.dw-stats > div:nth-child(2) {
  grid-area: completion;
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid rgba(47, 83, 117, 0.18);
}
.dw-stat__label {
  font-size: 10px;
  letter-spacing: 0.06em;
  color: var(--dw-blue-deep);
}
.dw-stat__value {
  margin-top: 2px;
  font-family: var(--dw-font-display);
  font-size: clamp(26px, 3cqw, 36px);
  line-height: 1.1;
}
.dw-stat__unit {
  margin-left: 3px;
  font-family: var(--dw-font-body);
  font-size: 11px;
  color: var(--dw-ink-soft);
}
.dw-ring {
  position: relative;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  margin: 8px 0 4px;
  border-radius: 50%;
  background: conic-gradient(var(--dw-red) var(--dw-ratio), rgba(34, 32, 28, 0.12) 0);
}
.dw-ring::before {
  content: "";
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: #f6f0e3;
}
.dw-ring__label {
  position: relative;
  z-index: 1;
  font-family: var(--dw-font-display);
  font-size: 16px;
  color: var(--dw-ink);
}
.dw-meter {
  font-size: 10.5px;
  color: var(--dw-ink-soft);
}
.dw-members-wrap {
  grid-area: members;
  align-self: stretch;
  padding-left: 18px;
  border-left: 1px solid rgba(47, 83, 117, 0.18);
}
.dw-members {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
}
.dw-member {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--dw-ink-soft);
}
.dw-member__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dw-ink);
}
.dw-member__bar {
  flex: none;
  width: 64px;
  height: 4px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(34, 32, 28, 0.12);
}
.dw-member__bar i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--dw-red);
  opacity: 0.8;
}
.dw-member__count {
  font-family: var(--dw-font-display);
  font-size: 11px;
  color: var(--dw-ink-faint);
}

/* ------------------------------------------------------- 空状态 */
.dw-empty {
  grid-column: 1 / -1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 0 0 16px;
  padding: 26px 22px 20px;
  border: 1px dashed rgba(34, 32, 28, 0.28);
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.22);
  text-align: center;
}
.dw-empty::before {
  content: "";
  position: absolute;
  top: -7px;
  left: 50%;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  transform: translateX(-50%) rotate(-6deg);
  background: radial-gradient(circle at 34% 30%, #f4a08e 0%, #d35b41 34%, #a53a26 78%, #7d2a1a 100%);
  box-shadow:
    0 2px 2px rgba(34, 32, 28, 0.35),
    0 6px 8px -4px rgba(34, 32, 28, 0.45);
}
.dw-empty strong {
  font-family: var(--dw-font-display);
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.dw-empty p {
  max-width: 34em;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--dw-ink-soft);
}
.dw-empty__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
}

/* -------------------------------------------------- 合成器 / 名片 */
.dw-scrim {
  position: absolute;
  inset: 0;
  z-index: 4;
  background: rgba(34, 32, 28, 0.34);
  backdrop-filter: blur(1.5px);
}
.dw-card {
  position: absolute;
  z-index: 5;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(520px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  overflow-y: auto;
  padding: 26px 28px 22px;
  background-color: var(--dw-paper-warm);
  border: 1px solid rgba(34, 32, 28, 0.2);
  border-radius: 3px;
  box-shadow:
    0 2px 0 rgba(34, 32, 28, 0.08),
    0 30px 60px -30px rgba(34, 32, 28, 0.55);
}
.dw-card::before {
  content: "";
  position: absolute;
  top: -8px;
  left: 50%;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  transform: translateX(-50%) rotate(-8deg);
  background: radial-gradient(circle at 34% 30%, #f4a08e 0%, #d35b41 34%, #a53a26 78%, #7d2a1a 100%);
  box-shadow:
    0 2px 2px rgba(34, 32, 28, 0.35),
    0 6px 8px -4px rgba(34, 32, 28, 0.45);
}
.dw-card--sheet {
  top: 50%;
  bottom: auto;
  transform: translate(-50%, -50%);
  width: min(620px, calc(100% - 32px));
  max-height: min(86%, 760px);
  border-radius: 4px;
}
.dw-card--sheet::before {
  left: 50%;
  top: -8px;
  width: 72px;
  height: 20px;
  border-radius: 0;
  transform: translateX(-50%) rotate(-2deg);
  background:
    linear-gradient(180deg, rgba(255, 253, 240, 0.62), rgba(244, 235, 205, 0.5)),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.16) 0 2px, rgba(0, 0, 0, 0.03) 2px 4px);
  border-left: 1px solid rgba(120, 100, 70, 0.14);
  border-right: 1px solid rgba(120, 100, 70, 0.14);
  box-shadow: 0 1px 2px rgba(34, 32, 28, 0.12);
  clip-path: polygon(2% 8%, 98% 0%, 100% 92%, 4% 100%);
}
.dw-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dw-card__kicker {
  font-family: var(--dw-font-label);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--dw-red);
}
.dw-card__title {
  margin-top: 4px;
  font-family: var(--dw-font-display);
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.2;
}
.dw-card__desc {
  margin-top: 8px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--dw-ink-soft);
}
.dw-close {
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: transparent;
  font-size: 20px;
  line-height: 1;
  color: var(--dw-ink-soft);
  cursor: pointer;
}
.dw-close:hover {
  background: rgba(34, 32, 28, 0.07);
  color: var(--dw-ink);
}
.dw-tabs {
  display: flex;
  gap: 2px;
  margin: 16px 0 12px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-tab {
  padding: 7px 10px 9px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  font-size: 12px;
  color: var(--dw-ink-soft);
  cursor: pointer;
}
.dw-tab:hover {
  color: var(--dw-ink);
}
.dw-tab.is-active {
  color: var(--dw-ink);
  border-bottom-color: var(--dw-red);
}
.dw-tab__num {
  margin-right: 4px;
  font-family: var(--dw-font-label);
  font-size: 9px;
  letter-spacing: 0.08em;
  color: var(--dw-ink-faint);
}
.dw-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 10px;
}
.dw-field__label {
  font-family: var(--dw-font-label);
  font-size: 9.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dw-ink-faint);
}
.dw-input {
  height: 36px;
  padding: 0 10px;
  border: 1px solid rgba(34, 32, 28, 0.26);
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.45);
  font-family: var(--dw-font-body);
  font-size: 13px;
  color: var(--dw-ink);
}
.dw-input:focus {
  outline: none;
  border-color: var(--dw-ink);
  background: rgba(255, 255, 255, 0.7);
}
.dw-composer__text {
  min-height: 110px;
}
.dw-counter {
  margin-top: 3px;
  text-align: right;
  font-size: 10px;
  color: var(--dw-ink-faint);
  font-variant-numeric: tabular-nums;
}
.dw-moods {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dw-mood-btn {
  padding: 4px 10px;
  border: 1px solid var(--dw-rule);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.3);
  font-size: 11px;
  color: var(--dw-ink-soft);
  cursor: pointer;
}
.dw-mood-btn.is-active {
  border-color: var(--dw-ink);
  background: var(--dw-ink);
  color: var(--dw-paper-warm);
}
.dw-anon-note {
  margin-top: 8px;
  font-size: 11px;
  color: var(--dw-green-deep);
}
.dw-anon-note::before {
  content: "✉ ";
}
.dw-error {
  margin-top: 8px;
  font-size: 11.5px;
  color: var(--dw-red-deep);
}
.dw-hint {
  font-size: 10.5px;
  color: var(--dw-ink-faint);
}
.dw-emoji-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dw-emoji {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid var(--dw-rule);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
  font-size: 19px;
  cursor: pointer;
  transition:
    transform 0.16s var(--dw-ease),
    background-color 0.16s var(--dw-ease),
    border-color 0.16s var(--dw-ease);
}
.dw-emoji:hover {
  transform: translateY(-1px);
}
.dw-emoji.is-active {
  border-color: var(--dw-ink);
  background: var(--dw-amber-wash);
  box-shadow: 0 0 0 2px rgba(34, 32, 28, 0.06);
}
.dw-card .dw-form-foot {
  margin-top: 16px;
}

/* ------------------------------------------------------------- 晨报 */
.dw-morning {
  position: absolute;
  inset: 0;
  z-index: 6;
  display: flex;
  flex-direction: column;
  background: rgba(26, 23, 19, 0.78);
}
.dw-paper {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  width: min(820px, calc(100% - 34px));
  margin: 18px auto 8px;
  padding: 30px clamp(22px, 3.5cqw, 48px) 26px;
  background-color: #f7f0e1;
  background-image:
    radial-gradient(120% 80% at 50% 0%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 60%),
    repeating-linear-gradient(0deg, rgba(34, 32, 28, 0.012) 0 1px, transparent 1px 3px);
  border-radius: 2px;
  box-shadow:
    0 0 0 1px rgba(34, 32, 28, 0.2),
    0 40px 80px -30px rgba(0, 0, 0, 0.65);
  color: var(--dw-ink);
}
.dw-paper__kicker {
  text-align: center;
  font-family: var(--dw-font-label);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: var(--dw-red);
}
.dw-paper__title {
  margin-top: 8px;
  text-align: center;
  font-family: var(--dw-font-display);
  font-size: clamp(32px, 4.4cqw, 46px);
  font-weight: 700;
  letter-spacing: 0.05em;
  line-height: 1.15;
}
.dw-paper__meta {
  margin-top: 8px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--dw-ink);
  text-align: center;
  font-size: 10px;
  color: var(--dw-ink-soft);
}
.dw-paper__section {
  margin-top: 18px;
}
.dw-paper__label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--dw-font-label);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--dw-red);
}
.dw-paper__label::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--dw-rule);
}
.dw-paper__headline {
  margin-top: 9px;
  font-family: var(--dw-font-display);
  font-size: clamp(20px, 2.6cqw, 26px);
  font-weight: 600;
  line-height: 1.45;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.dw-paper__byline {
  margin-top: 6px;
  font-size: 10.5px;
  color: var(--dw-ink-soft);
}
.dw-paper__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
}
.dw-paper__row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-bottom: 5px;
  border-bottom: 1px dotted var(--dw-rule);
  font-size: 12px;
  line-height: 1.6;
}
.dw-paper__row .dw-index {
  font-family: var(--dw-font-label);
  font-size: 9px;
  color: var(--dw-ink-faint);
}
.dw-paper__row .dw-who {
  margin-left: auto;
  font-size: 10px;
  white-space: nowrap;
  color: var(--dw-ink-faint);
}
.dw-paper__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.dw-paper__empty {
  margin-top: 6px;
  font-size: 11.5px;
  color: var(--dw-ink-faint);
}
.dw-paper__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 8px;
}
.dw-paper__stat b {
  display: block;
  font-family: var(--dw-font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
}
.dw-paper__stat span {
  font-size: 9.5px;
  letter-spacing: 0.04em;
  color: var(--dw-ink-soft);
}
.dw-morning__bar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
  padding: 10px 12px 16px;
}
.dw-morning__bar .dw-btn {
  border-color: rgba(34, 32, 28, 0.35);
  background: rgba(247, 240, 225, 0.92);
  color: var(--dw-ink);
}
.dw-morning__bar .dw-btn:hover {
  background: var(--dw-paper-warm);
}
.dw-morning__page {
  min-width: 54px;
  text-align: center;
  font-size: 11px;
  color: rgba(247, 240, 225, 0.72);
}

/* -------------------------------------------------- toast / FAB / 页脚 */
.dw-toast {
  position: absolute;
  right: 18px;
  bottom: 88px;
  z-index: 7;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: min(360px, calc(100% - 36px));
  padding: 11px 15px;
  border-radius: 2px;
  background: var(--dw-ink);
  color: var(--dw-paper-warm);
  box-shadow: 0 14px 30px -16px rgba(34, 32, 28, 0.8);
  font-size: 12px;
}
.dw-toast__action {
  border: 0;
  background: transparent;
  font-size: 12px;
  font-weight: 600;
  color: var(--dw-amber);
  cursor: pointer;
}
.dw-fab {
  position: absolute;
  right: clamp(18px, 2.4cqw, 30px);
  bottom: 20px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 50px;
  padding: 11px 18px 11px 14px;
  border: 1px solid var(--dw-red-deep);
  border-radius: 999px;
  background: var(--dw-red);
  color: #fff7ec;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.05em;
  cursor: pointer;
  box-shadow:
    3px 3px 0 rgba(34, 32, 28, 0.22),
    0 20px 30px -18px rgba(158, 53, 36, 0.9);
  transition:
    transform 0.2s var(--dw-ease),
    background-color 0.2s var(--dw-ease),
    box-shadow 0.2s var(--dw-ease);
}
.dw-fab:hover {
  transform: translate(-1px, -2px) rotate(-1deg);
  background: var(--dw-red-deep);
  box-shadow:
    4px 5px 0 rgba(34, 32, 28, 0.22),
    0 24px 34px -18px rgba(158, 53, 36, 0.95);
}
.dw-fab__plus {
  font-size: 16px;
  line-height: 1;
  font-weight: 500;
}
.dw-fab__kbd {
  padding: 1px 4px;
  border: 1px solid rgba(255, 247, 236, 0.4);
  border-radius: 2px;
  font-family: var(--dw-font-label);
  font-size: 8px;
  letter-spacing: 0.1em;
  opacity: 0.72;
}
.dw-foot {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px 22px;
  flex-wrap: wrap;
  margin-top: 28px;
  padding-top: 14px;
  border-top: 1px solid var(--dw-rule);
  font-size: 10.5px;
  color: var(--dw-ink-faint);
}
.dw-foot__mode {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.dw-foot__mode .dw-dot {
  width: 5px;
  height: 5px;
}
.dw-loading {
  position: relative;
  z-index: 1;
  flex: 1;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 10px;
  font-size: 12px;
  color: var(--dw-ink-soft);
}
.dw-loading__dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, #f4a08e 0%, #d35b41 34%, #a53a26 78%, #7d2a1a 100%);
  box-shadow: 0 2px 3px rgba(34, 32, 28, 0.3);
  animation: dw-breathe 1.5s ease-in-out infinite;
}
@keyframes dw-breathe {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.86);
  }
  50% {
    opacity: 1;
    transform: scale(1.08);
  }
}
.dw-sidebar-icon {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
}

/* ------------------------------------------------------- 响应式 */
@container (min-width: 760px) {
  .dw-grid {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.95fr);
    grid-template-areas:
      "ideas todos"
      "echo echo"
      "pulse pulse";
    gap: 26px 24px;
  }
  .dw-rail {
    display: contents;
  }
  .dw-section--ideas {
    grid-area: ideas;
  }
  .dw-section--todos {
    grid-area: todos;
  }
  .dw-section--echo {
    grid-area: echo;
  }
  .dw-section--pulse {
    grid-area: pulse;
  }
  .dw-section--echo .dw-letters {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    max-height: none;
    overflow: visible;
  }
  .dw-mailbox {
    padding: 18px;
  }
}
@container (min-width: 1060px) {
  .dw-grid {
    grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr) minmax(240px, 0.85fr);
    grid-template-areas:
      "ideas todos echo"
      "pulse pulse pulse";
    gap: 26px;
  }
  .dw-section--echo {
    align-self: start;
  }
  .dw-section--echo .dw-letters {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .dw-section--ideas {
    min-height: 380px;
  }
  .dw-notes {
    columns: 2;
  }
  .dw-card--sheet {
    max-height: min(86%, 780px);
  }
}
@container (max-width: 759px) {
  .dw-notes {
    columns: 1;
  }
  .dw-head {
    align-items: flex-start;
    padding: 14px 16px 11px;
    gap: 10px;
  }
  .dw-head-right {
    align-items: flex-start;
    width: 100%;
  }
  .dw-date {
    display: none;
  }
  .dw-head-actions {
    justify-content: flex-start;
    width: 100%;
  }
  .dw-brand h1 {
    font-size: clamp(30px, 7cqw, 42px);
  }

  .dw-pulse {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .dw-stats {
    display: flex;
    gap: 22px;
    flex-wrap: wrap;
  }
  .dw-week-wrap {
    border-right: 0;
    padding-right: 0;
    min-height: 0;
  }
  .dw-members-wrap {
    padding-left: 0;
    padding-top: 10px;
    border-left: 0;
    border-top: 1px solid rgba(47, 83, 117, 0.18);
  }
  .dw-paper__cols {
    grid-template-columns: 1fr;
  }
  .dw-paper {
    width: calc(100% - 20px);
    padding: 20px 18px;
  }
  .dw-card--sheet {
    top: 50%;
    bottom: auto;
    transform: translate(-50%, -50%);
    width: calc(100% - 20px);
    max-height: calc(100% - 32px);
    border-radius: 4px;
  }
  .dw-card {
    width: calc(100% - 20px);
  }
  .dw-fab {
    right: 14px;
    bottom: 14px;
    min-height: 46px;
    padding: 9px 14px 9px 12px;
    font-size: 12px;
  }
  .dw-scroll {
    padding-bottom: 84px;
  }
}
/* 便签：图钉只保留装订视觉，不再显示 emoji 重复标记 */
.dw-pin-note {
  display: none;
}
.dw-notes .dw-note.is-pinned::before {
  content: "";
  position: absolute;
  top: -6px;
  left: 50%;
  z-index: 3;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  transform: translateX(-50%) rotate(-8deg);
  background: radial-gradient(circle at 34% 30%, #f4a08e 0%, #d35b41 34%, #a53a26 78%, #7d2a1a 100%);
  box-shadow:
    0 2px 2px rgba(34, 32, 28, 0.35),
    0 6px 8px -4px rgba(34, 32, 28, 0.45),
    inset 0 -1px 2px rgba(80, 20, 10, 0.5);
}

/* 反应文字标签：展开便签时出现 */
.dw-react__label {
  display: none;
  letter-spacing: 0.04em;
}
.dw-note.is-open .dw-react__label {
  display: inline;
}

/* 待办操作行：鼠标设备上悬停/聚焦才出现，触屏常显 */
@media (hover: hover) and (pointer: fine) {
  .dw-todo__foot {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.16s var(--dw-ease);
  }
  .dw-todo:hover .dw-todo__foot,
  .dw-todo:focus-within .dw-todo__foot {
    opacity: 1;
    pointer-events: auto;
  }
  .dw-todo.is-done .dw-todo__foot {
    opacity: 0;
    pointer-events: none;
  }
  .dw-todo.is-done:hover .dw-todo__foot,
  .dw-todo.is-done:focus-within .dw-todo__foot {
    opacity: 1;
    pointer-events: auto;
  }
}

/* 晨报：纸张按内容高度居中悬浮 */
.dw-paper {
  flex: 0 1 auto;
  margin: auto;
  max-height: calc(100% - 96px);
}
.dw-paper__foot {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 22px;
  padding-top: 10px;
  border-top: 1px solid var(--dw-rule);
  font-size: 9.5px;
  color: var(--dw-ink-faint);
  letter-spacing: 0.03em;
}

@media (prefers-reduced-motion: reduce) {
  .dw-root *,
  .dw-root *::before,
  .dw-root *::after {
    animation: none !important;
    transition: none !important;
  }
}
/* ============================================================
   CORAL 主题覆盖层
   暖灰毛毡桌面 / 棉纸文具 / letterpress 控件 / 墨色 board
   珊瑚色只用于「已落定」状态、链接下划线与焦点
   ============================================================ */
.dw-root {
  --dw-paper: #ece6dc;
  --dw-paper-deep: #e2dbcf;
  --dw-paper-warm: #f6f1e8;
  --dw-card: #fdfbf7;
  --dw-ink: #24211e;
  --dw-ink-soft: #4a443d;
  --dw-ink-faint: #7b7369;
  --dw-rule: #d8d0c4;
  --dw-rule-soft: #e7e0d5;
  --dw-red: #b34a34;
  --dw-red-deep: #8f3827;
  --dw-red-wash: rgba(179, 74, 52, 0.10);
  --dw-amber: #8d7a62;
  --dw-amber-deep: #6e5e49;
  --dw-amber-wash: rgba(141, 122, 98, 0.12);
  --dw-blue: #4a443d;
  --dw-blue-deep: #39342f;
  --dw-green: #4a443d;
  --dw-green-deep: #39342f;
  --dw-kraft: #efe7da;
  --dw-kraft-deep: #e1d6c4;
  --dw-sticky-1: #fdfbf7;
  --dw-sticky-2: #fbf7ef;
  --dw-sticky-3: #f8f3e9;
  --dw-sticky-4: #fcf8f1;
  --dw-sticky-5: #faf5ec;
  --dw-font-display: "General Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, sans-serif;
  --dw-font-body: "General Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, -apple-system, sans-serif;
  --dw-font-label: "General Sans", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
  --dw-font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --dw-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --dw-well: #f3ede3;
  --dw-well-2: #ebe3d6;
  --dw-well-ink: #24211e;
  --dw-well-muted: #6c6257;
  --dw-well-rule: #d8cdbd;
  --dw-card-light: #fdfbf7;
  --dw-desk: #ece6dc;
  --dw-cotton: #fdfbf7;
  --dw-cotton-env: #f4eee4;
  --dw-board: #24211e;
  --dw-board-type: #f7f3eb;
  --dw-paid: #b34a34;
  --dw-paid-deep: #8f3827;
  --dw-edge-stock: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(74, 58, 42, 0.07),
    0 0 0 0.5px rgba(74, 58, 42, 0.22), 0 1px 0 rgba(74, 58, 42, 0.12);
  --dw-cast-stock: 6px 5px 10px -6px rgba(74, 58, 42, 0.30);
  --dw-cast-stock-lift: 12px 10px 18px -8px rgba(74, 58, 42, 0.30);
  --dw-press-groove: inset 1px 1.5px 2px rgba(74, 58, 42, 0.16), inset -1px -1px 0 rgba(255, 255, 255, 0.9),
    0 0 0 0.5px rgba(74, 58, 42, 0.20);
  --dw-cotton-tex: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.011 0.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)' opacity='0.035'/%3E%3C/svg%3E");
  --dw-felt-tex: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.018' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)' opacity='0.05'/%3E%3C/svg%3E");
  color-scheme: light;
  background-color: var(--dw-desk);
  background-image:
    radial-gradient(90% 120% at 0% 30%, rgba(255, 252, 246, 0.98), transparent 62%),
    linear-gradient(105deg, rgba(255, 252, 247, 0.72), transparent 55%),
    var(--dw-felt-tex);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
}
.dw-root::before { display: none; }
.dw-root :focus-visible { outline: 2px solid var(--dw-red); outline-offset: 2px; }
.dw-root ::selection { background: rgba(179, 74, 52, 0.18); color: var(--dw-ink); }

/* 顶部：桌面上的字与 letterpress 卡 */
.dw-head {
  align-items: center;
  padding: 20px clamp(18px, 2.4cqw, 30px) 12px;
  border-bottom: 1px solid rgba(74, 58, 42, 0.14);
}
.dw-brand { align-items: center; gap: 10px; }
.dw-pin {
  width: 9px;
  height: 9px;
  margin-top: 0;
  border-radius: 50%;
  background: var(--dw-ink);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.7), 0 2px 3px rgba(74, 58, 42, 0.22);
  transform: none;
}
.dw-brand h1 {
  font-family: var(--dw-font-display);
  font-size: clamp(26px, 2.9cqw, 36px);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.03em;
  color: var(--dw-ink);
}
.dw-brand__ver {
  margin-left: 8px;
  font-family: var(--dw-font-body);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--dw-ink-faint);
}
.dw-head-right { flex-direction: row; align-items: center; gap: 12px; }
.dw-head-actions { gap: 8px; align-items: center; }
.dw-presence { gap: 3px; }
.dw-presence .dw-face {
  width: 24px;
  height: 24px;
  font-size: 11px;
  border-color: rgba(255, 255, 255, 0.8);
  background: var(--dw-cotton);
  box-shadow: 0 0 0 0.5px rgba(74, 58, 42, 0.2), 0 1px 2px rgba(74, 58, 42, 0.12);
}
.dw-presence .dw-face.is-online::after { background: var(--dw-red); box-shadow: 0 0 0 2px var(--dw-desk); }
.dw-people-count { display: none; }

/* 控件：letterpress 卡，不是胶囊 */
.dw-btn,
.dw-btn--ink {
  min-height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 253, 249, 0.9), transparent 45%), var(--dw-cotton-tex);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-shadow: 0.5px 0.75px 0 rgba(255, 253, 246, 0.85);
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
  transition: transform 0.16s var(--dw-ease), box-shadow 0.16s var(--dw-ease);
}
.dw-btn:hover,
.dw-btn--ink:hover {
  background-color: #fffdf9;
  color: var(--dw-ink);
  transform: translateY(-1px);
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift);
}
.dw-btn:active { transform: translateY(1px); box-shadow: var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-btn--primary,
.dw-btn--primary:hover {
  border: 0;
  background: var(--dw-board);
  background-image: none;
  color: var(--dw-board-type);
  text-shadow: 0 -0.75px 0 rgba(36, 33, 30, 0.9);
  box-shadow: var(--dw-cast-stock);
}
.dw-btn--primary:hover { background: #312d28; }
.dw-btn--quiet {
  border: 1px solid transparent;
  background: transparent;
  background-image: none;
  color: var(--dw-muted, #7b7369);
  box-shadow: none;
  text-shadow: none;
}
.dw-btn--quiet:hover { background: rgba(255, 253, 247, 0.55); border-color: rgba(74, 58, 42, 0.10); box-shadow: none; }
.dw-btn--small { min-height: 30px; padding: 0 10px; font-size: 11.5px; }
.dw-kbd, .dw-fab__kbd { display: none; }

/* 桌面上的棉纸主面 */
.dw-scroll { padding: 14px clamp(16px, 2.4cqw, 28px) 36px; scrollbar-color: #bdb3a5 transparent; }
.dw-scroll::-webkit-scrollbar-thumb { background: #bdb3a5; border-radius: 8px; }
.dw-grid {
  gap: 28px;
  padding: clamp(18px, 2.2cqw, 28px);
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 253, 249, 0.95), transparent 46%), var(--dw-cotton-tex);
  border: 0;
  border-radius: 8px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dw-section { min-width: 0; }
.dw-section__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 10px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-section__head h2 {
  font-family: var(--dw-font-body);
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--dw-ink-faint);
}
.dw-tools { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.dw-section__label, .dw-section__title, .dw-section__hint { display: none; }

/* 便签：桌面上的棉纸索引卡 */
.dw-notes { column-gap: 14px; }
.dw-note {
  padding: 14px 15px;
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 253, 249, 0.9), transparent 45%), var(--dw-cotton-tex);
  border: 0;
  border-radius: 8px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
  rotate: calc(var(--dw-tilt, 0deg) * 0.5);
  transition: rotate 0.22s var(--dw-ease), translate 0.22s var(--dw-ease), box-shadow 0.22s var(--dw-ease);
}
.dw-note:hover {
  rotate: 0deg;
  translate: 0 -1px;
  background-color: #fffdf9;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift);
}
.dw-note::before, .dw-note::after, .dw-note__tape { display: none; }
.dw-pin-note { display: inline; font-size: 10px; filter: grayscale(1); opacity: 0.6; }
.dw-note__top { font-size: 10.5px; color: var(--dw-ink-faint); gap: 5px; }
.dw-note__top .dw-face-mini { width: 18px; height: 18px; font-size: 9px; }
.dw-note__text { margin: 10px 0 12px; font-size: 13.5px; line-height: 1.68; color: var(--dw-ink); }
.dw-note__time { color: var(--dw-ink-faint); }
.dw-note__foot { border-top-color: var(--dw-rule-soft); padding-top: 9px; }
.dw-note__expand { color: var(--dw-ink-faint); font-size: 16px; text-decoration: none; }
.dw-note__expand:hover { color: var(--dw-ink); }
.dw-note.is-open { background-color: #fffdf9; box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift); }
.dw-note.is-pinned { box-shadow: inset 3px 0 0 var(--dw-ink), var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-react {
  border: 0;
  border-radius: 6px;
  background-color: #f5efe5;
  background-image: var(--dw-cotton-tex);
  color: var(--dw-ink-faint);
  padding: 4px 8px;
  gap: 5px;
  font-size: 10.5px;
  box-shadow: var(--dw-edge-stock);
}
.dw-react:hover { color: var(--dw-ink); background-color: #fffdf9; box-shadow: var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-react.is-mine { color: var(--dw-red-deep); background-color: #f9efe9; box-shadow: inset 0 0 0 1px rgba(179, 74, 52, 0.28); }
.dw-react__label { display: none; }
.dw-chip { background: #f4eee4; color: var(--dw-ink-faint); border: 1px solid var(--dw-rule-soft); border-radius: 4px; }
.dw-chip--demo { color: var(--dw-ink-faint); background: #f1eadf; }
.dw-actions { border-top-color: var(--dw-rule-soft); }
.dw-linkbtn { color: var(--dw-ink-faint); text-decoration-color: transparent; }
.dw-linkbtn:hover { color: var(--dw-ink); text-decoration-color: var(--dw-red); }

/* 待办：棉纸上的横线簿 */
.dw-cards { gap: 0; }
.dw-todo {
  padding: 13px 2px;
  background: transparent;
  background-image: none;
  border: 0;
  border-bottom: 1px solid var(--dw-rule-soft);
  border-radius: 0;
  box-shadow: none;
  cursor: default;
}
.dw-todo:last-child { border-bottom: 0; }
.dw-todo:hover { background: rgba(255, 253, 247, 0.45); box-shadow: none; transform: none; }
.dw-todo::before { display: none; }
.dw-todo.is-done { opacity: 0.62; }
.dw-todo__top { color: var(--dw-ink-faint); font-size: 10.5px; gap: 5px; }
.dw-todo__top .dw-face-mini { width: 18px; height: 18px; font-size: 9px; }
.dw-todo__text { margin: 8px 0 9px; font-size: 13px; line-height: 1.68; color: var(--dw-ink); }
.dw-todo__line.is-done .dw-todo__line-text { color: var(--dw-ink-soft); text-decoration-color: rgba(179, 74, 52, 0.55); }
.dw-todo__foot { border-top-color: transparent; padding-top: 2px; opacity: 0; transition: opacity 0.16s var(--dw-ease); }
.dw-todo:hover .dw-todo__foot, .dw-todo:focus-within .dw-todo__foot { opacity: 1; }
@media (hover: none) { .dw-todo__foot { opacity: 0.8; } }
.dw-todo__status {
  border: 1px solid rgba(74, 58, 42, 0.32);
  background: transparent;
  color: var(--dw-ink-faint);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
.dw-todo__status:hover { border-color: var(--dw-ink); color: var(--dw-ink); }
.dw-todo__status.is-doing { color: var(--dw-ink); border-color: var(--dw-ink); background: #f1ebe1; }
.dw-todo__status.is-done {
  color: var(--dw-cotton);
  border-color: transparent;
  background: var(--dw-paid);
  box-shadow: var(--dw-press-groove);
}
.dw-todo__line .dw-todo__status { width: 17px; height: 17px; font-size: 10px; }

/* 匿名信箱：桌上的窗口信封 */
.dw-mailbox {
  padding: 14px;
  background-color: var(--dw-cotton-env);
  background-image: linear-gradient(180deg, rgba(255, 252, 246, 0.7), transparent 42%), var(--dw-cotton-tex);
  border: 1px solid rgba(74, 58, 42, 0.16);
  border-radius: 8px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
  color: var(--dw-ink);
}
.dw-slot { display: none; }
.dw-letters { gap: 8px; }
.dw-letter {
  background-color: var(--dw-cotton);
  background-image: var(--dw-cotton-tex);
  border: 0;
  border-radius: 6px;
  padding: 13px 14px;
  box-shadow: var(--dw-edge-stock), 0 1px 2px rgba(74, 58, 42, 0.06);
  color: var(--dw-ink);
}
.dw-letter::before, .dw-letter::after, .dw-letter__flap, .dw-letter__seal { display: none; }
.dw-letter:hover { transform: none; box-shadow: var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-letter.is-open { background-color: #fffdf9; box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift); }
.dw-letter__head { color: var(--dw-ink-faint); font-size: 10px; }
.dw-letter__text { color: var(--dw-ink); font-size: 12.5px; line-height: 1.7; }
.dw-letter__foot { border-top: 1px solid var(--dw-rule-soft); padding-top: 8px; }
.dw-letter__foot .dw-react { background-color: #f6f0e7; color: var(--dw-ink-faint); box-shadow: var(--dw-edge-stock); }
.dw-letter__foot .dw-react:hover { background-color: #fffdf9; color: var(--dw-ink); }
.dw-letter__foot .dw-react.is-mine { background-color: #f9efe9; color: var(--dw-red-deep); box-shadow: inset 0 0 0 1px rgba(179, 74, 52, 0.28); }
.dw-letter__foot .dw-linkbtn { color: var(--dw-ink-faint); font-size: 15px; }
.dw-letter__foot .dw-linkbtn:hover { color: var(--dw-ink); }
.dw-letter__stamp-line { color: var(--dw-ink-faint); border-top-color: var(--dw-rule-soft); }
.dw-mood { border: 1px solid var(--dw-rule-soft); border-radius: 4px; background: #f6f0e7; color: var(--dw-ink-faint); font-size: 9.5px; }
.dw-mood--casual, .dw-mood--suggest, .dw-mood--worry, .dw-mood--vent { background: #f6f0e7; color: var(--dw-ink-faint); }
.dw-mailbox .dw-empty strong { color: var(--dw-ink); }
.dw-mailbox .dw-empty .dw-btn { background-color: var(--dw-cotton); }
.dw-mailbox .dw-empty .dw-btn--primary { background: var(--dw-board); color: var(--dw-board-type); }
.dw-mailbox .dw-hint, .dw-mailbox .dw-empty p { color: var(--dw-ink-faint); }

/* 团队脉搏：唯一一块墨色 board */
.dw-pulse {
  padding: 18px 20px 16px;
  background-color: var(--dw-board);
  background-image: var(--dw-felt-tex);
  border: 0;
  border-radius: 8px;
  box-shadow: 0 18px 34px -24px rgba(36, 33, 30, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  color: var(--dw-board-type);
  gap: 6px 26px;
}
.dw-pulse__head { color: #c6bdb1; font-size: 11px; font-weight: 500; letter-spacing: 0; }
.dw-legend { color: #b6aca0; font-size: 9.5px; }
.dw-legend span { color: #c6bdb1; }
.dw-dot--idea { background: #f3ede3; }
.dw-dot--todo { background: #9b8b76; }
.dw-dot--opinion { background: #6c6257; }
.dw-dot--online { background: var(--dw-red); }
.dw-week-wrap { border-right: 1px solid rgba(247, 243, 235, 0.14); padding-right: 20px; }
.dw-week { border-bottom: 1px solid rgba(247, 243, 235, 0.18); }
.dw-week__bar { border-radius: 1px; opacity: 0.95; }
.dw-week__bar--ideas { background: #f3ede3; }
.dw-week__bar--todos { background: #9b8b76; }
.dw-week__bar--opinions { background: #6c6257; }
.dw-week__label { color: #b6aca0; font-family: var(--dw-font-mono); font-size: 8.5px; }
.dw-stats > div:nth-child(2) { border-top-color: rgba(247, 243, 235, 0.16); }
.dw-stat__label { color: #b6aca0; font-size: 10px; letter-spacing: 0; }
.dw-stat__value { font-family: var(--dw-font-display); font-weight: 600; color: var(--dw-board-type); letter-spacing: -0.03em; }
.dw-stat__unit { color: #b6aca0; }
.dw-ring { background: conic-gradient(var(--dw-paid) var(--dw-ratio), rgba(247, 243, 235, 0.15) 0); }
.dw-ring::before { background: var(--dw-board); }
.dw-ring__label { color: var(--dw-board-type); font-family: var(--dw-font-mono); }
.dw-meter { color: #b6aca0; }
.dw-members-wrap { border-left: 1px solid rgba(247, 243, 235, 0.14); }
.dw-member { color: #c6bdb1; }
.dw-member__name { color: var(--dw-board-type); }
.dw-member__bar { background: rgba(247, 243, 235, 0.15); }
.dw-member__bar i { background: var(--dw-paid); }
.dw-member__count { color: #b6aca0; font-family: var(--dw-font-mono); }

/* 主操作：墨色 letterpress 卡 */
.dw-fab {
  right: 24px;
  bottom: 24px;
  min-height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: 8px;
  background: var(--dw-board);
  color: var(--dw-board-type);
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 500;
  text-shadow: 0 -0.75px 0 rgba(36, 33, 30, 0.9);
  box-shadow: var(--dw-cast-stock);
  transition: transform 0.16s var(--dw-ease), box-shadow 0.16s var(--dw-ease);
}
.dw-fab:hover { background: #312d28; transform: translateY(-1px); box-shadow: var(--dw-cast-stock-lift); }
.dw-fab:active { transform: translateY(1px); }
.dw-fab__plus { font-size: 15px; line-height: 1; }

/* 更新 / 离线提示：棉纸小条，珊瑚只做焦点与下划线 */
.dw-update {
  margin-bottom: 12px;
  border: 1px solid var(--dw-rule-2, #c9c1b5);
  border-radius: 8px;
  background-color: var(--dw-cotton);
  background-image: var(--dw-cotton-tex);
  color: var(--dw-ink);
  font-size: 11.5px;
  box-shadow: var(--dw-edge-stock);
}
.dw-update__msg { color: var(--dw-ink-faint); }
.dw-banner {
  border: 1px solid var(--dw-rule-2, #c9c1b5);
  border-radius: 8px;
  background-color: #f6efe7;
  color: var(--dw-ink-soft);
  font-size: 11px;
  box-shadow: var(--dw-edge-stock);
}
.dw-loading { color: var(--dw-ink-faint); }
.dw-loading__dot { background: var(--dw-red); }

/* 弹层：棉纸卡片，不是玻璃 */
.dw-scrim { background: rgba(48, 40, 32, 0.28); -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); }
.dw-card {
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 253, 249, 0.92), transparent 45%), var(--dw-cotton-tex);
  border: 0;
  border-radius: 8px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  color: var(--dw-ink);
}
.dw-card::before, .dw-card--sheet::before { display: none; }
.dw-card__kicker, .dw-card__desc { display: none; }
.dw-card__title { font-family: var(--dw-font-display); font-weight: 600; letter-spacing: -0.03em; color: var(--dw-ink); }
.dw-close {
  border: 0;
  border-radius: 6px;
  background-color: #f6f0e7;
  background-image: var(--dw-cotton-tex);
  color: var(--dw-ink-faint);
  box-shadow: var(--dw-edge-stock);
}
.dw-close:hover { background-color: #fffdf9; color: var(--dw-ink); box-shadow: var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  margin: 14px 0 16px;
  border: 0;
  border-radius: 8px;
  background: #efe8dc;
  box-shadow: var(--dw-press-groove);
}
.dw-tab {
  position: relative;
  flex: 1;
  padding: 8px 10px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dw-ink-faint);
  font-size: 12px;
  font-weight: 500;
  text-shadow: none;
}
.dw-tab.is-active {
  color: var(--dw-ink);
  background-color: var(--dw-cotton);
  background-image: var(--dw-cotton-tex);
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
}
.dw-tab.is-active::before { display: none; }
.dw-tab__num { display: none; }
.dw-field { gap: 7px; }
.dw-field__label { display: none; }
.dw-input, .dw-textarea {
  background-color: var(--dw-cotton);
  background-image: var(--dw-cotton-tex);
  border: 1px solid var(--dw-rule-2, #c9c1b5);
  border-radius: 6px;
  color: var(--dw-ink);
  caret-color: var(--dw-red);
  text-shadow: 0.5px 0.75px 0 rgba(255, 253, 246, 0.7);
}
.dw-input { min-height: 40px; }
.dw-textarea { min-height: 96px; }
.dw-input::placeholder, .dw-textarea::placeholder { color: var(--dw-ink-faint); }
.dw-input:focus, .dw-textarea:focus {
  border-color: var(--dw-red);
  box-shadow: 0 0 0 3px rgba(179, 74, 52, 0.12), var(--dw-press-groove);
  outline: none;
}
.dw-counter, .dw-anon-note, .dw-hint { display: none; }
.dw-form-foot { border-top: 1px solid var(--dw-rule); justify-content: flex-end; }
.dw-moods { gap: 7px; }
.dw-mood-btn {
  border: 0;
  border-radius: 6px;
  background-color: #f6f0e7;
  background-image: var(--dw-cotton-tex);
  color: var(--dw-ink-faint);
  font-size: 11px;
  box-shadow: var(--dw-edge-stock);
}
.dw-mood-btn.is-active { background-color: #fffdf9; color: var(--dw-ink); box-shadow: var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-emoji {
  border: 0;
  border-radius: 6px;
  background-color: #f6f0e7;
  background-image: var(--dw-cotton-tex);
  box-shadow: var(--dw-edge-stock);
}
.dw-emoji.is-active { box-shadow: inset 0 0 0 2px var(--dw-ink), var(--dw-cast-stock); background-color: #fffdf9; }
.dw-error {
  color: var(--dw-red-deep);
  background: rgba(179, 74, 52, 0.07);
  border: 1px solid rgba(179, 74, 52, 0.22);
  border-radius: 6px;
  padding: 7px 9px;
}
.dw-empty strong { color: var(--dw-ink-soft); font-weight: 500; }
.dw-empty p { display: none; }
.dw-empty__actions { margin-top: 10px; }

/* Toast：墨色小卡 */
.dw-toast {
  background: var(--dw-board);
  border: 0;
  border-radius: 8px;
  color: var(--dw-board-type);
  box-shadow: var(--dw-cast-stock-lift);
}
.dw-toast__action { color: #e8d8c8; }

/* 晨报：一封摊开的棉纸信 */
.dw-morning { background: rgba(48, 40, 32, 0.24); -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); }
.dw-paper {
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 253, 249, 0.94), transparent 45%), var(--dw-cotton-tex);
  border: 0;
  border-radius: 8px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift);
  color: var(--dw-ink);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dw-paper__kicker, .dw-paper__meta { color: var(--dw-ink-faint); }
.dw-paper__title { font-family: var(--dw-font-display); font-weight: 600; letter-spacing: -0.03em; color: var(--dw-ink); }
.dw-paper__label { color: var(--dw-ink-faint); font-size: 10px; letter-spacing: 0; }
.dw-paper__label::after { background: var(--dw-rule); }
.dw-paper__headline { color: var(--dw-ink); }
.dw-paper__byline, .dw-paper__empty { color: var(--dw-ink-faint); }
.dw-paper__row { border-top-color: var(--dw-rule-soft); color: var(--dw-ink-soft); }
.dw-paper__row .dw-who { color: var(--dw-ink-faint); }
.dw-paper__stat b { color: var(--dw-ink); }
.dw-paper__stat span { color: var(--dw-ink-faint); }
.dw-paper__cols { border-color: var(--dw-rule); }
.dw-paper__foot { border-top-color: var(--dw-rule); }
.dw-morning__bar .dw-btn {
  min-height: 34px;
  border: 0;
  border-radius: 8px;
  background-color: var(--dw-cotton);
  background-image: var(--dw-cotton-tex);
  color: var(--dw-ink);
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
}
.dw-morning__bar .dw-btn:hover { background-color: #fffdf9; color: var(--dw-ink); box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift); }
.dw-morning__bar .dw-btn--primary { background: var(--dw-board); color: var(--dw-board-type); }
.dw-morning__page { color: var(--dw-ink-faint); font-family: var(--dw-font-mono); font-size: 11px; }

/* 数字：Geist Mono 的等宽数字质感 */
.dw-stat__value, .dw-member__count, .dw-week__label, .dw-day, .dw-count { font-variant-numeric: tabular-nums; }


/* Coral refinements: paper objects on the felt desk */
.dw-grid {
  gap: 22px;
  padding: 0;
  background: transparent;
  background-image: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dw-section {
  padding: 16px clamp(13px, 1.2cqw, 18px) 14px;
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 253, 249, 0.95), transparent 46%), var(--dw-cotton-tex);
  border-radius: 8px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
}
.dw-section--pulse {
  padding: 0;
  background: transparent;
  background-image: none;
  box-shadow: none;
}
.dw-section--pulse .dw-section__head {
  padding: 0 2px 10px;
  margin-bottom: 12px;
}
.dw-rail { gap: 22px; }
.dw-notes .dw-note::before,
.dw-notes .dw-note::after,
.dw-notes .dw-note.is-pinned::before,
.dw-notes .dw-note.is-pinned::after { display: none; }
.dw-presence .dw-face.is-online::after { background: var(--dw-ink); }
.dw-note.is-pinned { box-shadow: inset 3px 0 0 var(--dw-ink), var(--dw-edge-stock), var(--dw-cast-stock); }
.dw-section .dw-note { box-shadow: var(--dw-edge-stock), 0 4px 8px -5px rgba(74, 58, 42, 0.24); }
.dw-section .dw-note:hover { box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift); }
.dw-section .dw-mailbox { background-color: var(--dw-cotton-env); }
.dw-section .dw-pulse { margin-top: 0; }
@media (max-width: 700px) {
  .dw-grid { gap: 18px; }
  .dw-section { padding: 14px 13px 12px; }
}


/* Coral material tuning: three paper stocks, one light from the left */
.dw-section--ideas { background-color: #fdfbf7; }
.dw-section--todos { background-color: #fbf8f1; }
.dw-section--echo { background-color: #f7f1e8; }
.dw-section--echo .dw-mailbox { background-color: #efe7da; }
.dw-member__bar i { background: #f3ede3; opacity: 0.85; }
.dw-dot--online { background: #f3ede3; }
.dw-react.is-mine {
  color: var(--dw-ink);
  background-color: #f1ebe1;
  box-shadow: inset 0 0 0 1px rgba(74, 58, 42, 0.28), var(--dw-edge-stock);
}
.dw-letter__foot .dw-react.is-mine {
  color: var(--dw-ink);
  background-color: #f1ebe1;
  box-shadow: inset 0 0 0 1px rgba(74, 58, 42, 0.28), var(--dw-edge-stock);
}
.dw-loading__dot { background: var(--dw-ink); }
.dw-error {
  color: var(--dw-ink);
  background: #f6f0e7;
  border: 1px solid rgba(74, 58, 42, 0.24);
}

/* ============================================================
   CORAL DETAIL PASS
   精确对齐 Hallmark Coral 的 token、字体、圆角、边框与压印细节
   ============================================================ */
@font-face { font-family: 'General Sans'; font-style: normal; font-weight: 400; font-display: swap; src: url(data:font/woff2;base64,d09GMgABAAAAAFosAA8AAAABAugAAFnLAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP0ZGVE0cGkQbgZN8HJ5uBmAAiFYRCAqCiSyBymgLhmwAATYCJAONQgQgBZFTB5YzGzHfJ5ibOqJ1uJ7bWivpCKzyUMBuxXa34jShiLSzERFjHADw9IDZ//+flmyMYQe6AySzsmz7F1TMYIoHm4sMhGMTPWKDCaPtw7UhDjRwz/OaXXQ9nTJZMD9lOkgxrls9sZ94FkIxu1zx2R3jGq1nzqNjQ9vURCIpn1QZtUiVBS0ExZti8hXzWmAIr/SWjAqr5CsoAtQIfsCptS+4Ovr+aGupR/X2FOyf/+tcS5ikYlZngnhZqRU7i5/byp3SQLnU2w7lb2Mo/2q6Kberd71VYOx6iKqxTr3QP8+f78/a5wZ8LJSmgvUJDs/PrTdGKCmRI3OM0Su2/UUlG1ElIQgKLTYKVmLkiXEmYORh1EVZdakiXtrhAiiqSZveowifQL7AKISiPAKLkCiEcViLDhW2oFXP/h8Ix0uUwRiCQxEIGBTxBCE98Quh5Ab+JJ14l1tJJ8oX3qrFsuUnkwdCubbUspQmXLUMWiGsiatNFS149moopvJsDRIg4H/6d7NeebwsDUewhwSrkV3PitEQasY61AL0zBmYOfjiFE1PFFtl2r/7XRP9EnPz96Z9MA8JaXDAyE2dkt7H7y5aeD0ifRkOMPfO+o2SdavS/zlutcdxumyTtnk/nYRMuiHLcSqBQqFQKBQKhULxv6ralG28bezLfH1qZWtFl1p15mOKYsWPd0xRCc8yTRkxA5OBRLPoU+AHKZgwjNOQnpnD/sO4pJIDFcQWXZ/zP6elQLRkSgZB5JXBVGgKkHIFFOa0uP3+DgffHv7Q65/C/EDGtU6XfLjm5yrj+eb232KwBTGkafBAEQaH971Tm5EC781o40OGXa1s2XVUJVEaldg/cvtnt38EFCjdcVlwwGDgNYcRHU8kdfsuyDRrzeJeDsvGohE1tpMHgP8zNW0xHOwD7zIEKVd0iBUdeuII8anMrUPTLf7f2eHsxxAkAB4DyOPzQYmHy1A6xZ2dJbVYgJcUYqjsLoVQNHqunLtQunWfi86VSteNnytbTdl7+Dl77cvHwoBRuE/pSKg5dCxfXgrvJR/eJcV8onbY9mOPsNfDpLkcdYCKqe2I+nsDYgUEitRYb2peMkg57zYe/n9pJf13teVVOTdc+JkHCrD2HFNQKtWE17XltpyrZTnkv3KqMztBzpO14XCHBDM0t5zypsMNuBEwwMTQf930Hjw4OIGbucVMQujmTyA1TZqFAeUQBRRG1H7jQ87u3FNERFCwWILBkDRp+3wo98obs4LvJinMEkQQxgghXnV1qtsNi9rYpe4zszelDDJIKSIinuRCkCBBpPd8c691Frr29aqoiohaZ604Y40xy3J5gaQmpOZAmdtz9/tp3STdi9uqpSESBcHGbv/3fAMmdwxX+Vn5tmep7/lHCBEljgwwkP2SAAE882nz8wC8++H3KvfP2BskBjAgDtQEACOAVDyYSsAFVy0twTRXWxaab1Mw7bczuE44FAwPMEBAmI6KwRt+cSTA7Vd5VgEI/m2sLAYolgD//48BHcZTObXVNydw7jOf+wkHD7YRv+XFwPEHWQduJ60qbcNPvERepP+nDmLezg8igLnxKzQrNz97ClUZAE0PaG5AiwNaaSgAoK02BEAHAzoe0NkA6HJANwOg+wDQEwAAPQcAvaIFPQPoM/0J0E8A6A8AQP/NEiwMljoeAcsdAMsfsKIBsNIBsIoBqx4AAKv7yjVmLfNYe9XVuneADxwaPqUBNZnMzBnI4POHls7KGZnbPhMffrhwMjB3fo5Bt716aP1UqPmC3XP0zqo+cvWLgtXvXrlfBv5ibr3zD0DRhaVfU+o+88CshWfLyniwTk5Q/1RnOVDxCN9Oq4Cv4kMHhq5nynra1dVw4ZPohTgvQjsL8dF8NF9P60O8Bq9BNRZWDY2sz4vzzvwgf56qGCpl8iFLya8NUIZnGU1ZEPKfWjllCyU7xAcy1zNW8Q+B906D5dWVWCiRyvPm81qk3go/if5dWKwpbmSzz/06fB+b1hS/PPkPfPSOloCvKzvQYydV6H7pRYgUJUasOPFQ0BKlSJUmHRYeARUdAxMbn4CImIycgpKals6LguzKAlMJuIAi/Py6QACMBpgIMB1gLsBigJUA6wG2AuwGOAhwHOAsCy6z4CY491nyBEueY8krYLwFxgcs+Ywl37DkJ4A/AP4D5IHCSOXGCfFg4X/xf6p/L1bgL/E/+W9b/wM2yHH/fMTGpNbLAbaI7nNPh4D+DNG3kP1zcHbrVVKmlSeZvx66KvuHJajgiKZxxkb08PU1ZYvchrav73W7156/Tx22kYXH66jg+VyM8XI1TjmXnvvPcykj93OalhHZK5dlIQp0S3EjRjLZG1XK3mRnMpu8j1I8fX0cfVC+zSdQTam/X5KfSEu1WkcIDowNJNzLM7SUWKzqr6PAWk5wg98bMBEhjHuxR4bxTsAVvsYn/IjPyF5/cR2S3C4ym/EJL7xBAbksdsBAe+eKUnbQt7l3jPLy8w9Uqwge5oYgqJCUAw4eINQvydRp5MAJwLm3SNk7IumrtBqWiAIDg1G50wgCaQOMSKalYBqRPGEceyKhMug2NdnJCVh0lhsLvOf3TUUpQWB9NRXCqJo9UuCt3pGSKEEI87s9jto4/dCYPc5eI58z2Hz1F60Piw5IFpOypeNMxdPE9B0Ev1L1cHo00+bxxTZu3eqPHNl84ice6CBF4ENFuN5AwghdkB4ymDK6iOYz6TGHWAxZe0JcAC9HkJlhDWbCHFwhHclsf9hgKKNUxlFYrakZ04mZfXFw1eovc2xOAzzgsql1U9rVOkJndM3FTfNUdCt6n9Gn6N9kQcK3HzD3jUrYOR6UkJSSlsmDKuoQEZOQklFkJZmKmqZobaZXMWgzwsTMwsqW7eocnFzcAkLCIqJiEjmpLSUtk7Pm5Uuh8+BnIAmFwRcJVaQ6Ch0lqahpaOlEdyo9ur4MMMESHHgCUP7XCzIfv4DgfgjAwoARQTRikeMASEQSKWkZ2ZJDyG/2C5KKFkpEq48fFRgMIdAZFngikKigd8Hs40Ac2T+paDKOi0e4UK5aN9w9PL28fdL3D4BHSRdixMT4chRWgQvhLTrT6WSDzAyrwiZckrcn1qhHwwYTMg19/i2DfUYBWsZkJt2wvMNaI6Oj6SWOIK7b5zGtcu3WoZM7z47mhAfd+700ocrHor9BoGogx3UkJKWkZYh5WE5MIxMzCysbOwcnF3f2dJ6Xjz8CCEUYEVExiZzto3wp6AQTSEJh8CCFVlJR09DS0TPIo86bBCt8AhPQv+ZHMIegc5Gc70NRRU0jfiawXxgChSmiOAXqyz8raQRDxHSfJWAbc+LCtd3EiYvcVW7uHp5e3j7p+ylewRTVaJBoHYQyqDEAuwlWo0jB9xuB07SXJybrDNIEGTBTkpW9rXfjIJf/Ls8WOhxOJ6VHGBDGEFMkM8oCWQE2hOPiuQQ1v5wo7ByZhqWDCvPgPFiHEAq7i0pHg9RATxVp9MbQt1OocJCgXqgx1fgdu4ItXqujmRB4SKVhHU38J1uMHtYZjui4FJwp8BquSHUhrZh2RId1cufZyZzsQXTrzQLBn+N6EpJS0jLHRV2lSMMYKY1mYmZhZct2JAcnF3f2dJmXjz8HkELCIqJiElGIAmMhCYXBg+yDtpKKmoaWjp5BHnXZJFjwCaxdBDCZFai6LgovV3bu2YPKi0/4z4bcUJECArXQhZuadYlyxbrh7uHp5e2TvgtwxIT8OLWgAtThNHlc6wkdw0xrIIeqsbjMgwQiiUxJ6lEUYoY8I6dQB7R0ohsVMyyLDcp4PIGU5DX6CCXRYxlViBrQZNF6ycDNRodMRJGzk1niL2ggBTEhEGvcPg8TU1JSQiXa8zFbxE+RC3Idp96n0lAHafJmrREdnGeudopjxw41Zw32teBUQjHWuDt5JEGcyDqpyJRQddZWjnXEJ8ijkGfLylZFVRSonhR1Uke0Ja18IrtSBasU9pRihCQcInoVGTMO1US2O2axLl5COda4lr0Q6KjAN+BNLBG7xU+7MIyXyJVWYDqpg1It9kJCUmy2hs3WvB1V1VCKlrlVQGJNTo2xTz6Bv1NXlWob0onVYdVUaUw+9GLQQAiLxWW+wwlF5CRFyIRSRWXX3n2xMuKhcJrcKlbiSVBDhT1Lx6CtPOhFOVtF41l86JWA5nAJrqEKQRWCWcGGEdgQ0SeN/vHvdBR9iMGSEaU+5N1SKQInySRvign+p90UuQOj380pORicnHP6/vBcyZcUAqbI9dx7XqGuBM4oCA+SoHchP5JIkCBrCRJkKZFIbiSk8Q1NCCmT/Kmmpev4rxUYOZa6Evw2Tp8TxZtdB1bjcd9H8kOB3B9gxOUSlpSSltmIYHa3JbbRb59xGtLu1ZwbEW7OoeXJ+XUmS4Wphsbyf9ilUBIl0Ur2cgrY6GYTZjg1ukQ8W5IjtfJv3KHF1IjYcVJbzufzxHFCDLZn+S6/PqK4UMWaGBqxxbWj34YYsVG4cQWWiqkZ0/2sw67aiff/dP9xCvEmXKYaPNWoICj5VPy0gNKHCt/ggkBII4yLAFEgBvwAxcUSYkmxlFhaLCMmSg3isrgcLo8r4Iq4RbjFCksUliosUyiZ2qK0TWm72E6x3WJ7cftxZ3HncY9wT3DP8EJgtwjYLQaKEqAoBYoyoCgnLK+qYFpRWck02G6oMEwVLoxQRQqjVNGmMcpYTZwmXpKgSCSSJMmKFKLrplAH1ovo28DQyNgkT6V1xJ1lBClXKKlXgjgi7IQjaN3DeYGfZt6bxbgcBhkcWYidCJg97aV62wi7zl5PR38fW6BAKgMaN9q96zalkEYGWf2ikVZwTZ7W5jMWODzFG92pJ/eS+tsZq+slgphqkS6KWizHEQlJKWmZrci7EgMAAADvGvygK5hrMcMwDJFEjSRYpl1229OaB74OxznigvNFxl33PWyhXeI58fIZr53ergy/YMQVSUnLthqxXySq0NXQyD9kGAIVzLTjU8L1ZRwkFZkSqnOvi/UNDI2MTfLUdjNzC0sraxtbu4/uO7wyX7kiAwAAAAB8F0AyvCbBmWQjYkO3TFCT1y5hN9alGNEw/Q3lGjm3GHK1OrH9/oWYysb8VtuI78+OGQwP6wEHl/LGXNqp0Epqtw6di10N3CSP7ujVpq+hT36fr5VANpBVaukcqYr2sUszj8fj8Xh/qaekNZTSMElQI0zMLKxs7BycXNwCQsIiomISOdtd+VLgBT8DSSgMHqTQSipqGlo6egZYfAKXgP4Nv+B+CByFoWcRRL8636kCoHgpWKISNWvEzxYMKViEABU0mGvz8WrYO1Z+R37+6UGvVN8GhkbGJnlKYmZuYWllbWNrlw89O+YL6erm7uHp5e2Tvv9jUpgMOaMF7FKsBIcr4waU699IrRYpmAfrYDqoKeUJRSavBsff1Tyndi7WFiXmF65S7+mqDUNvmiTZlTt9z4Vchf9yDcOuj/G5UXaMc2FdMDVjOruZmMbLK4fFGiyVZfH5LD6Lf+Lqu7kfI0CllVv1fEI9/o0dQV0hrnDdJfH4IUrc5xKWlJKWWRR97N+OrJy8gqJFnTpzOBwOh8NhsVgsFovPYrFYLBaGYZiVlc85Puf4vMnFvXbsY9nvQBySI4454ZQzcXZyLs7LhXKR767c9zAeyWNPPI1n8jxe4nW8ZfHd+oLeufn4BQRLGJiijrgiibRsp+ZWON4QrYifPeRuVV9ugu2CE8KrStXxSbuObPav0q2D1MqNRuYWllbWNrZ237lPdPTYThdWV0433D08vbx90ndVL4EO2nIlkj77Y+Lav7pIKKCinvVYh4Y0rkmzKRolMM5tQWNqxnQVntB40sGGSCSyGHOeim6XPlr/3IHngNBpIfCUOw38gIpPkbCklLTMoqgxKJCVk1dQtOiHGbKAD5FIJGqw3EqrrLbGWuvzBmCjTTZ/G7QOCB4VznDcK4gxsj8diEN2xDEnnHImzk4tLY3z4YJH8VjxBE89S8/XhSOiznEAJaVlN3kIu4EosArCqA5suVw5gI3IlONtT+ugTXMzmVtYWlnb2Nrlg0XHX/dJ0EUEFqtjPWwiKcnxTayrBBG/lPTzy0xsYRmdfXoRg4CxFmkzJhFzR9gjOpw+xXmAz9LgHb/vjWCc3jIk6mDHlu1njUzfGgTfJ9sWVsksIdROq8bV4KJqDzbLRs7bWPj5qliqjwaXA/Ws7Mvw/P4/Xxv3w9BOUSg41fcKkZZ/sbdr9epoItF5yjpliuYpl375ziCe5mI0Rq24dqjDOhe7uskNeXRH727b1wM28Ugf6qPfNHCztXCVSG9FJZbjqISklLRMHkwpKyevoGjR8RJjqOqGcTIbzcTMwsqW7TAHJxe3gJCwiKiYRM52Xn6/gAbjIQmFwReJniNhFDpKqKhpaOlEd9KLvgwwWByekMDdcqKEoU9R9zlBMb1T8KtYm5LfdyA9FBZ4IpCooOdgdA21rpGl0yUlcMzQGYZhGIZhiMbOMoKUK5TUIprL0w5V79ifkAviOI7jOI5vOAlu7Tg+aWJ7DpJ6KEGSrMHvE5Fu5uwitmf94IHzPRKq5ljLiWmjzLK55tnqsquuu5luX1IOC4UPZOtIumZj9ya9A1E8ee8iU/jPhv23DHxxgvswicpwvb9m846XqTlf7LM76snlgEO83CCnuvtiyeXkdDMhDCwGhgpxYCtxtX6p3ZfjoA2SJAkAAAAAIKioqIhDCgMgwBgAJL2iSdE/lLPykasuiW42YEigEywgEEFNVNDpiuK6NklskoijtdZaa5FGFpZW1ja2duVgdHRXEJIkyWxW1iXr7Q/7+/oL88yyuvfhDUZwYcdDzdP+R2NY+xvyAZ3WuMISpmZMZ+sQUlW6T7NW2pU6pLNrwErlqHyzz0G5UISrRDouarE8qJWVk1dQtGixJPW/kswOTi5uASFhEVExiSBOglRQiY4SUUFNQ0snulPbYKMvA0ywCg48IYEJ6F/xWzCHQF9kMedbwVopfhTwGxq4kEF3hbXFkcUCCjXaUXpV+hgYGhmb5GmpmbmFpZW1ja3dJ09UBW1x3HW3+jRm9VTZS4ZtJy2qHMhXP6Had/Iol0BJ60KcRwi3oPELw5R7FyhjPlidqJg26cHMLDZF0gSbbiRkdKnHO3P6LL4C/tdUTniuI+U4ZPlKB3eDzyfZYKyxVwt5OCnWD7hwQp2/Y/38zmRr5qpnHNR1v4JWCKNIwpVu5sGbqS969w+Zd4lDD1fZzl0E0sFPa3O6MHZO18bo1Fdy1dD2QXnN47Zs+L3PbmKX7HlIekg/T9PCdZD5Be9pzOQ4aEtGms6Q4aCu8puMn7hqx4y/2YKDclAO6irfQX9A+h6ar1w0tfucttldRifskM1tDG8h+33Bc5z3jIuvwUTjPj50CWYhIrKJqMRyXCohKSUtsy+iSnzbK3aSdl+RRPwX8gXRoS8BESmCNEWh7rdzPbK+DQyNjE0eEYO/GbTm9xXeYFQs1b/A7g0rC6HnH/881kiNQqd5skDy8Qt0Km9aiDCiiPU/dEyCIAiCIAiCIAYho9rcEY0dc8IpZzz2ND3v+MS9CXOSLdNbmtRpYeqiqPOaM0sZGBoZm/T7LvRcxBBlipR6TzN5X3/nBx6YSwUXSAvyXJQXRFsmHwir5cRv0kUjPiA8jdUEsV1nYA1wUL/xm87ytAymiZgrTN06Gt0i0wIIVjFflywmDHzJ6XOVLGANpnt6Io5i2bMn/os38JFWTF8RnNUo3fZvuhlXfcb3ZYtgeC8kJHeZuEigFbS7n80PbHTx9RYZYf20R1X6bi0Km6HWwqH/2dGRrMvawGfkzpRsCRtdoZUyJDjXpT35lPxp17QQ/EqlTKmUtXu0ndkqas7KDZY/3YLNjJYCHcrJo45f94K0JtufKTiFLCbb4bx3rkWeQ7Alj6YdaM9jNfX52c7nX/gdK/l4l+Oxel1xO1aC7vVo1jNUmSZZ6mxx19/m7PuTXxxTYdIeDtm/kOSXMl84kvM/6Qdc0KMohqLYE7ius3t5Z22aeboqQ5ZpkeWwn8WR5L7bp3Ko3ET/ECyUQ7HFM3qDOh4mtgmXC7jcGXTXNyZp8nR8OYQEZn6yx0oLIAQP9bmnUbHGdZoUVAhgwuXUa1alDFJJtaBS4zfWeV6panXd0suM70pUe+fzWKdDWM6ubPZp+2Os460JlZCkPJf10QaxLSJd/hBCX36T3b5Plb6omPNq5POspiDmyNJdm3dcXXZcXQ5PX8s6M2mNrmuXSPeVw6NDc354VQJWqhLE5QR1DGqKYqk4b3mxOwJn8bVI3gIdDMVbqpZhpmOimvOglF0smC7vcHY7ISTFforXtO3SzDVLrxgMN3PNkg50pQNXmOFQ64n0vHYsaSfgcWRss74zRB6Cw0WYKEb8FY6PVAGsKSCGBySUAInwgmUgikOlF88sF0uhQnzFigmUKiNUpZpYo0ZSzZrJLLWS3LBhZqNWy7LWcflOuq7HTY9s8MQTOz3zzC4v/GG311474q23jnqfe8fy5NmjvHn3OISgnkQi6KckJH1KRt7nlIr6Wqs+DjrhEJ8s0t93lhBZed4iWoiPZyc1giZTga5wa69gNoU+8FB8YGrRoeNlsu4YnXgYHwcdA5nWQ6scHmjpWLqE5DiCVbj15Sfm0DXFgNilODX4F9UVkP1hxyHhAqT1DhDc8iYAbhkokiRTxN4MyIW9ghydbo6LzKPWrannnFmumGxtO0VnOOrRKNX12wQRuhMEDJYvOAcfrHMN4DgQErllrrKocvd9GLVU9HnvCHuypFHBcSjSChnCzTOff6m0Y6HqD4TwUSefIRu1FTVRuv4RRnHw7BnZOiysKQyANJXarICGLjaHP4IULg9fjUeyHqrIaxW/ycFBsjrMIWRjkZ24EIRkAQZGrrhapV/kAkMkvYEnIcHLRle48aRw8smEnbh9SBfCnB19y3U04+rM7zIAEt3NG1/wl6XP1y+zp3JuQ0gnvjTvjTeAzIFMTiYnDGjV+V8N5K4JhgJcMwKpzXuknBHx5clojFg5FtRK70mqvVJ2I44ARl37VipWxSU/jUHQuQCSD+HFWweFF/VTTtgmdUWuSHXZGMUpORWwfcbza1YEhRYkKAI4oE9CqVJvhXtJ1r4iLS6R1L3LkpDKJmhiXeCsNrWtfrDnMhvEcrAP4LEq8GV8f+wiVx06qkkcuLs9WX+UwRNYb0Xv9FbKzeFE9bnNQBydS0pu+wZSlv2VkTxxRMB7zf6+KleB14EAOj5pKzZCwSm55gN33ySDyKZvFSE8+5JXi0Yy3KUBuB3lvgA3u0+jDcYh0HeNqwqrFxyLTuT4/Hu/Wnsy0M45mI3qIz429U1FDKyLA+Hlzvcugohd4puQ81assd1SSN/8bu0/Y5FP+jySSlxmc8glrIpJtaaOve6HP4UN6WCvTe31SqXO+hduSvbu8io0ILk/+PyowHAAhJ2D83yj3AJGz4eWt7e9BmXpXmqgpiNK0jdbPtIYF0ok9B/B2x86ecun8xcDNf4OBMBys9aCOytwdn4ylhs3/qBfh3M2M6Xdh+9osoy5jypuBkRaR57en2owwxrzgSKx5P10MlI5+nIvEmQrw87YXQfDlYnbhB7LPc/tpJjVbFCH8fHVpkvMaDipRSomC58YKPVLflAwHt5y2A7Ln6bDoQyAjC8lAB7AlegXWa29AfIXg9J3DuATK+6wmYjUkELH3gGAmGMBwApse1b4JwBQBAufcw0+xYJCo8iT890BiQuj9iTAfnvhsoiBna8HAKdAFOQu1TI4JeIXKuk5TeKNQ56Ae0opqSL9tjt8w9K4ixoqv/fMJt0zJG3amtWtl9GMsYK2G/sygk8sEK/tGgBQyyPGFzUrYhwxTsIlcWQ8FCvZLFoMFWPer/mpDSRAMhWDY2IDZKzILID+GWkxjN4w5kNvViymkj1uuXl3G+Q4ic6gsK+7hcmR4wB2s/9kt865DBtybTKCk4CgmAqsCvXHU0mAATl5CiMjtBTzoVBKz2mzKJK2cjmlkFSRfttNvkFpueuwf/Z0WvXdAzbS0KxutY2mxwos+9dic+cBAUPs5w4HQjGyDZcOF+Uh8yfBmOUy3I0WKknnQI2Xsgu8DK6o6DwwMXlj4/MhJBFARimEmloELb1IhQrFKFYsVqkycapUi9eoUYJmzdDarZT402U8gxGvOYFq0nHsnzTjmbyGt7OO5Z90+kXDe/zmD8u9zq/w9tCV3oeoPz/4cf4dn2fXt+Z10+XUXrS01sufOvut+xEMCPNdL977xHE5Mw/ahsO7rIEs8xGi+Fs1ViVFviuKJ61ZlY7x4nDtfjta4GDnnvvGtYfyHVzfMtjvWWXh8gNNBe9+Op7BF60KDl+1yTR8e171O9aVgx/GMQ8/Ke8D/yKFOfwmur0Hf5S/D3/v+AD+/d9eBuF/xurd+EjBGDXJdijsLmbCwCZnXC1HEhmquoY6A9D65MwFN/jEl7zU519t/lPnf+Baq+/3Fzz9iEBGGQa5StVq1W3AuAnb7XfMjMtueOCZX731NaCgUnkJFAklDRGDgIJBrnL1llpuyITt9jvhnK7qlhaAAdL84ID0AjBANj7nLHQ2O7ud6879wlNYV146bvR+2Oj9stEX3+TL6tR0GjqTndnOzexD7c9lfgRnpDPReS373sZAy02Bjs5z2dc2BntuCg7kS/dYcO3TIdt8Drg74QMszwi1DEYDk67thVbe9t+eha0DOkxxQyS8xyLJg3bS/Z0z3Bnv7Pxf8XAWlOTaUrvst9teh+wz7YA9DvLjL0CgKVtstSoYGZJRTZqyxVbbbHfBRZeDyeSTX9Vh4YwHYzs7couUhIhDwaxUo24jrLSAgdIK41lpIaOVVtfISotk6remKlZazGTA2qpZaQkzlUHrstJSWdSGrM9Ky2TTGLYhKy2XQ2vExqy0Qi6dURNZaaU8emM2ZaH9JrPAyOQHqJLkbDHieCShM3wacYPXFn61zAIVwcl2l6261ajUv3EqahpaOvq4SDeP21rYPa0cpV5/vAmoWRqMeUBOGQ4S8IzPfwTZoPAU6jblOw+8bZESkjBoFGs1YMJep1zWHT3Rr9ihTcwXjP4UvScQzmJh69p3aLVH7iYEk223uwWBxOjb3QB/UtTtLsGXYN7uCrxo0ltT3SpPCplBcUwhIFe5iSYU/Go0lAEOLJ1yR7qjwrpzqavcmg78ogWJC193XHzPRNpqU6bKmu2kaEn3UVJXp8iHys6S/GKlINoS0lez4IfOyYqCkNKQcWyJmatf/FPlZk1hKBgUPAp7prOufqVPnWBDUWg4NAIqZjuG2Ve/ajNpUYs/FAGDiEa20vuY5LzxESzmt1geH4pFQidXucb7GOe+8dEsFWQrrQ8lY5CvUrPueymJlz8yoQKUHr0jJHHMmbruO4FWGQuWt61pI3PO5QfjnhVCjZ+9AjGOzxajNO1lhlFIIirxz05nDiSFihQLJUkaHCIKBg4RmOYH04lgOhtMJ4PpdDBdDKYzwXQhmM4F06lgOj/UCTadlBJbTDaOVQX14/YT1bwsaFtrFrQCQzRnQZKDFujQqcsy3Xos16tv+gnPDVurw4XVludsFgErRLy23LGEFH0t5BbeXTRha1U4mWo2TJaruJkq9IpOKC66Z7Qw4W/51NGWkJYS7FKS5Pd9KsxFOPvvt12HTl2W6dZjuV59Vlip34BBQ4aNGDVmlXGrrbXOehtsNGGT8753yRXXzLnuptvuuu8HDz321HMv/eQXv/nDK2+888EnX3zzt3/9L3LyKaCQIoopRWlcufPgxYefAHgEJBAquqVZkMqKjwpqyDwMH5OCePxI9HhMK84spkdD7xIJj4PhZ3gw+ogToXWmfshghOXZYkH4PcuZyTIwm0I5NlqpPr2lFTWQFdjyUQRo4fA33R/t1ePt5wJDABw/oWZfaHwww+HvwX+6L8znvbcfATYAYCn2HIAk+2TmPF62Yi2Fqr4ysbSyAZZqZU0QiDE7G2VACBAiRoJUBAxcalkKNBsaxKTOJbtij52lC7qoS1+RK3mlrZG1Y51aM4nOxIexKKgxWh68eAeWBtYF9iR3J08kT+cLblY7BD8G34PfLLbCapvsH2wIzgq7+ty3/Q+AGEkT2Ssrf8GiIaVIR8IhoJOv2NB4TepctCv2wAHnd2GXvsJX8kpF8aFaE+/HhYwKPvBnvjKwtfg4e80NXMUFi/TL3P8Hgn/fuv/DH2z997e++fWvfOkLn/mvv/vU327omz3uvtZI/V38t5msiZuf2D/2eilNbUqTY2Oyhn8jPozj+NHff144SbECJpkMtFR40MyMW7GU2vq0kMcQ9GzB8QmekwifGcFI46dr7D8V82d6sUQqkyuUKrVGq9MbjCazxaqDnynOZSAiIYNQUNHehqxYF3FUG96KTEK7JCF9N7JSXaSx19QzMMoElPS/jeX6jFhtoymTtthmq+122m2XPfbab58DDjrkiMOOOu6Y0075zpmEVciSLT9xdTYrU1hxNQpqqMfaaqusUVO5aitVoRxRXUWaIrTDSUuZlVTDV72yijUnyaRdl3FffI2JhYePjdOJmjuXO4V8MnKt2oiqj0tAWqcVOqzUOwqC/jHQqqXREfCPfp0XBYuqvDDhImooWqSQAPofBtClALjhAVcwUOQrAJX+AwBo6E/WPw3hwy6a0jGrulRvZ6bdwZYpthIlYmY5CSvKZKQIh7w7nrWW8jbM025jnpEvnRlPU7BbucyJQxxgzrbIQM6kwYJo5G5yFbWl6BymlXTZMs1wJhrzbBazt1MWsDU+rphMqnFyTnG8iIshP6skxcmOjqUQci35Nms/262djtlmcObMCQZM/Ciodl9gduBaHPe3vL96OnfKsXh3o60CyPQ/ajpo2UuhTaJ5rqZm5WCLPmuXymIKFeDKm526hWzT4/ZlTHU8RGEvx/NlG1Y3sdoTnoK4/bi0Hfiju9t+8pwz3BYFndhfsDXbskdJKYciPfmEJgUEDOrOJmWwpW/Qm09IAswmoKPWMOgSCAi45Dg4VNG9zNJpHYXlA1cugYCgdMFY5Jf4N0IACCXBwc5P7BMSZzgFBASUkMcbNFI8yiwy3Ae0k2ogCXGtwZLumN4dO06yC+deSofVuhuIEKWGzEcRSkvrTCJ9tnU6kA6FxQBvFFni7JFGFIsDNj/GWjQxiceGqoIeuDbqstyKQ3qQaeMhTC+fEM94+fdfnuXl/C6KDR3DvBsHBkjj7++lluspomSBMcpIT87P7aVp21oVQVVjDxmQmFB3n0vwqhF6OJBuN99+TUnC3s5UoMB6mJ9B1NMgnTVzRsmezqvLkdY56Zj3l/0Ve57zWLRe1G5ISsDKpftFbCEQOdivhE2QqOVgzKfuamoOFNOpEkZQVsqapwyZARJDBRYgEs2DQLo12eCAObFp0dSPS1F3rbfax+kpk82KCe/JyGBlaQXigOjFHeoRpqnNScLJUMdse9ubhzahMo0MSaIoTclxlDyqkgQqll/X0mpWTyKHQm4jRkkYaNivceInYbQKBmqzZuOgIjumA4ykPJ1iMlyQRfbgCN0rwyjOy/brMZ8hj1LzN6bGRzjr57M5CXflfdq+WPk3ttQXSnWPT0jIyMBAOoolbj98/hTyKtRuTo9vodBRN7kXhQ9XVOFsYiY4P9dJJsTkwgTm6qMyGwnZBwt1xnuNVRKo26T06EKbFyaEiqx8ARcuoCwDSSX8AYYQEFoYsMEWmxTXtnzMFWDJ4wWSJ/ruh112tgeSttSuH3ZSaKEYEimIdq0hy6473gi+iti5OFlzOj8HhQm7H3DI3XIgVQgm0fvCwyqZl4MREymzD+j60OpB/xEWCoOvN6IV/f7olQX98PE9z3THitLs/uf7Npc9UWLq4tZBELfeQ71PVh79di7P3+u1muUMmMv1dKXqqPzAh8hdS1LIA7qcmjfYWEDHE0lSIKPGymkRml4tbUXRFQkY7NUcx4JiuquB5aUPrEbBDOYNphdmoPwt1LMWCp+xqz/I5AYyrddaaNRC6gMh7eoBt7VTh7Aa36OnuhqWcwNCbhqdOU+m8ao/TkonZpOTCa0ngons2xOSgAzeXEwUaoEZ6lBaMXPAJgM+ve63O08FMoWvUJeQQzOTQh2M1aRS+4HozhfmgMZw3UKw0Rc+MMZ0UheXyrl+RerXws0XUWRyC5x32clTITDI7PDM51qwB74/6BQeNTNQE8sDx7Mi5GY+JCg45HLe0142JJsFbmhiF1OUXjRG/7Yd7K/S73zUbgLFqc0aepcIXGwIe1OSGxXc2A4ee8qiAWSOurQkoS42HS+4HSxFmjLN9wSA2Uthq9njAQfSRq8Yr9gMzkRxD3Sx7hq8eZzXyeTv0I+jFbVV1dX1Uua/1lSDKJ2X4VIOrt4woIP+L3BLkD/lwkJCT+iFV7ENUJ8+GuSXSbk+KiMYFiI9SlaHRwwNQ24y7VPK4lstjf0SJDdaOvSYzezsouDgbl73gXtUwVEnjUhPPuOra2ZRhoNw7rTzbq7g3ODBm0PrlX4jO+wk3W+nsDC4dLYJjfU+rG72VBjzat2wZ2ZgvGex9XQYUenBG/cqauYAcN9onYZTmYL0yYVXn4LTOeOB7TiZzF1A6d2HkX887iR2eVurSGWWYb7Msiyqa0pdW3MBLcpuFx8mGw5oDgRLjeZtTnr8PaSf156T9+l91Yft+9Xh+rP6Xrk3ekDdY6dybcEnkEPqpsrbSB+IgW7ArswGAZMWdUYVtejoJgXetuONBMZGClxzEpthtGJvvt/q+kr5jrPf2zdqn03OFExqxFG8gNvuuJDmra8dmY/rM/No5tjII/xgZlunJluz9P4LhkiyKeGzvZIOzyYgk89+sD23qAIB1/uqvfyCXFIp1PyLIaiD/K4Bwrbet39Sq28HrT33yHAgTr2I5x5sHq4eeqbDJBd1n0Hzg4O37i2TZrXlvEGSM7Rte2TGtT/fAWqiZhJ0X6IXvU0+dB7P5axGvXmL5nMuHSzvFBO6wS5mUo1Bp8tKktb/kZtld5FCLo00uVI+iXGxejMGQQ+nXFzIAcC3hTzHowdCN8gWZfueF7o3QMcnKzRPjBOcbrQtDUqfGapFsnawZ3EPLHSVkWJfaOFw/H9jsUdV+jrgQrInacqn3pe2Zb5T03QG/Wadn+72LXnG1oNdCUtsfDS/4qMRyvYSX+WHkY5FzlMj09LYm1cEhNazCxBNYmxxlocl9v2IwAzkOHWol6Tgh5rS/xX+7k4puiwtobV4S4Y4LbeEn0rfp+37lb5XqntsJq0+XaQeZqmm7SxEKjgF7d2bt9uS5qd64AHbaY9wLS2XiFaJi728iSLoqPkEDlIAIOkhgtYCwOswR2d7lsFEUEbOfCkIq1x5pkq5b4ehFNpGbDUaE2MUV4PS1YrdSz33LSzW5CrQkQZJXloWjnPjZrUKZRP+VxkBrxJDaSM3duk349TEhG04IjGTxCTEpo6zD8QlB10TYB0UTMWbVwGEcUqCeARel95pS9Rng3u1UbX37RcJwKwLoZej+MGQ9PxQ+YPB6PlBpGihncJao50oznyLE+puHS9QJhJ8KSPsIjXUNXf9kB096PYO5E97yOkJe+VVyHLaw4kSnbIS28VSnFK1UkAleD73Zjb6CLmToLt/xUIh1QDYrMJu8Z4KR7GBW48fTbv25y7vTdD1MBzfmG8wCJaQj2ldxKX0NtTK6OLxjvBiY5YhCBMdRaHoi6U7y41nTwFh0LfKiWkrDaM19GgTb98IQv7FzIspgAVVSK20aIkwggYEgMe43EX/r90Z5Pr7X+PS+NOQePlhWgDje3jnuoxjJy4/6ylFCOaYbfW+xw3NhdbvWFQjJSRauTYcGyUZl1adj2F999lLdm2eybXlaP9HobbjjOmcBrCpboV14yqA6YEFocotK96R6W3WJLTWnVqKPsnk//W4MGydScu3LmykR0ajiolYjg8OSXzpJenTxv3qZWoWCOtVqnVXv4MpUZtsaJCGYPqCdUiICJutV5ssqOZSI+u22g0s/fDmkCwAn+y1INstMBE2iF3ksIpqZRu5iLULDg91PVqhVhAglBj/yCXg3JXaJr4lKoMcmYF+iThGdoQMhUrY9hEDR4scQcNaYh/MeFVhghFiu9ZewukozLRy20ykkpW5eEUl16EULot6tsKaBB32epU6IghXHr5IwXMuHYRmCdzS0twoTCq43FKVOK11eiyVCi16lqxYMMuj9RZ4sMGPagVIj7gvWmsx4fYEXm1QxF8xlqrFgy27L02OuX/JE9yE5EBULpITRuT3zVsD69UhsDUsdyKLLmlgPvj11adYurXMivxM2otxPku7n+TMMs0XpaF0n1fJBxGEHrYH0vgj7bfycd2pIxfEq4CIpznbecUWURuNb1lPLRVlXW7R0tGwGQsGi35Cr03h7A9RtbzARt7nz42F7PkrF0II7udsf25B8VCTqM1KFq/qGAp3jAbJurzuWKBAmscKuz0uulvQrvcTtKLPFHKuhTtlUQgLlXVXOE7aoMFC35031Xfh1Wxk0N3oQJBD7tR5/COYmnfm1oAg+iV683QVf4+1Ncwc/Ywx7M1CoF5/RUEjfCOE+R92SAvmytVMQe3tc5iZ2THYW87Yhvcu0L8UbbfkWKsuY62q1HR1XvKocfG7I8PwZijzUUFknTZcs/14HytyLutPb9UfLPHJQRk8NNvDcDuJQv4/asza9xkZ1VG1MDRRZ0TI56+5TbvF1e5ch20+cP3qqzXL5avxF7TN2ttgxFFlRk2I9On9t3cuAzsv2brXdnGIFTIdRxbgaVdSd224RpLm7+rlqxF1HufI520kpf305VmXx8Dr9npasleyl/XHzCtZzw+B17nwMiHPurgC+Df1JJw4MJYMNOdcAVx9YQTFkCtAWLjTQrEIBVTioKk4UBODywB2gP+8ikGD3GNk2RDLMRMyHy8hgjAhAb2HIna1FwwyV125mXWGsIE0ehZaavD7ZTsg4lPHuSWwnypjPplMXMQO9UUras41UbM1qAWDDhRgtbeJERYKHlYNkJRaZWx/HifylUqk6iZRFa78o2+BHCNPvHlokSFGpJ/T6hbrkr/qg1dxBwgTMOJwNEGT3z/R7vNXxvDH5FHB5byVdwvcyA0uMuRvSrLd4Zr83GtqT1Tt0O3x8AO7okQhQ+j10DuqMZ1OvKOB+Bq6X2PJ3b//uo1sDJOs2FainQLp04BpvjvxyTnyskW/uf6JRFxEqX7AXhi5QyQlvl73iqlJ5mtJ/hj4xX7Jfsl+Nhgzv2Q3/eu7hFK+3/m4eyQDz1p3EJQclBxkwzELSi6DqQL/6EDBmSUaM5d2yKp8i4Jv0u9vQbsQT4ibZFog4xKJWkp17LbTuMTQgbhJsIbiNkb216LzRGWSRtlZ4jRupVZreVzS9+cXs1XTyQ7eIo8RBDml/MAQwhcNVmuSrU6Q207UH58E9jkwNwuTa8N7a1I6cAtpATUHs8UpDcvZ+uSuA/fM6eZrRs/gZvXAAgRFosBoU1YOV9ItGXKhgKalYhO/pzjylzCycp7GcAoLpNbiRLHMprzEUk6Hk2RiCk3AKqShX/GWSF2UPI6grNhsCWhWB0trf4CyOec1YxsmcV/z8QIpkyWQ4HFCCYsplN4lCkcw3ppaKwS/UFwLMLq7gW39sfsn4SqiZXmi0FwpTyVx2AW5jWWGDI7+WyodomWr12SrYHQSCkqPi/8DGbao9gVBqhVIT175E2CZPZ8NuM+Qm89aW/Fs5Ppjjk5APdOGTjjY1Z/cycnKGnx7ULSstbBjCvV2KgG2NQ22NYI9Ri0ytoI8GfHhAnZhgbhQX0/gTCVGJKXAooeKg0ccvN54+gT4BGcA0UccAQfO1CJCfBGJCN/gl3wISJ6hIKb7qQC9XdBwqLKi8ZCg4WBlFVrlt10kHehbIR2ckg6CR9TcTtxVMI8njEfe/0Cgo+SodDYLS+ByMyjKqjKtsiJPlJqazZFOnQGIRebmApicEi9j0ZkiJhGvpvMgDInAo6enMiAMjkmJhmC8qjyZqjiTV1iBoi7hyPDypkJgNaHeRN3EjNfcTrioHv8qAbaLNU0lFlIKXsIkcqQyBkkhpxvRfD2mRoD3D/0wJciqrVMZmxqB06KszmYdPlr+wzXAvwo2jDQ01WXqO1vM6TSNhsZWa+hMlYzP0GjAtQaHBrZtVgHhOHA/Jm/Pz8tfmi/PYEvPvsMJkwXV5kNVZkEyTvj8LFtalVbJIhPwbHIlG6rPOU5Us4bULGKGmsZkqWhgye7qxmGi5P8ExQRXYbwYQ2NtEEtXq+lslWZAjUD71M7cTgv2RaDTEhG+wfcGnZzcNCN84TJp+JuJCufnfXiI33WixPg2EkCjH7Ef4dwRQAlR0ZIgCMYvz2LjZWfHxTAO+5R5kOHMBDuus2RUT34XnEgj49IZ5MN+CLKvQlV9xZLBXS62gDRw9C/YiZP/Sx77+HJ7ZelKRYGLIkWRw9EVSjNLWmUp7CSnJTJi1COVp5BPoOerh2Yvb5y8/3TrlltPN6xG1hIJvCS8wMiEcMx0AkcP2KyLfPZFlsecyH2O2DRQFwgSL+tb8gq+zv+WV2FQJBOkJrozS/lv10awsYMP1fKhNNxez718OQsiyemgixq7fJ9w+e5Y2+n1bi38JfqBelPNmj0dXUxrTKN/iYG/88A+vQH4zc7P7jh5btPGM1fD+jgtXSMT3cuG1naD/4nNffPbSdq/MkgZzmCde34dSegVTAoGQ9Ta63c2TVy9u7bryFBgmdRL2lOQ27hmV3fXxj2tlf0dDuU++FywY+s1ivFs7Di2lkXjn3oM3s89q2ttL81rrbfMZcPZCgmdq1Apf054PKnESrk2KyfHKBaAP9bMs3v5YC00GGnzxsVldmWGearRygAwm01m2rx4g1pDnwexjinzD3Dz91Ku38PljzZv2G+9YW9z08a91hv3A5zNpkXs+T/LllXfW1Zb1jlBmxBqpTyuVgIGqbU5XuKGoryDirja6/z8Q35JZGrUnIcMqGgvyxFmlkocroaqZhBTFUn7JFr+iJYvAfSLyuU1dQ39jZY5HEtepkLNz2ZlpJLSuU4q53Pho/Keyjv9DVZmLpxuVHP4SmE6hp9Cd1C56Fx1EsBn9b6DYqF3QD33oHZlXw0/LGsfsB/Jc7K3Z2fLH4HWg/ZzIrs53i81v9WAmm0523N4p+aYawzbDIItmWszWafmQI30z5IFrexY9Klo8WP9b0XyizigtHdgO1jOiBbqH9bzQJJjyoRshPQ+dZP0ALCf2d2/G5vtnQ3ezVAR0/0UcH1m19c8sLvAF+c9vN086s1B0o1B8GFmLfyjIGPz8zslYOADoyYVLzJK6Ovf+3OtYslkJo7EYjkRYfKSfJUmO0sj1w6jIEwqU6ZgxVcmHATIto/Nq/LwBsLxEtI8DdmjJ+DyUisuakt5HF3JBV0lhweW2Oa2r66rbR/P1TSUO2XS7egSAZGlqtIZVFUsklhgx6A7mBrLQahNfdNYPlafsSqONk8qOW4g4PObxmiPL2rKeFxd5QVdCZcHfBaXdI03VXaP55V2bF7UPG6p1RRwyTLqPNVZ3mjS/0nXZFlL+ZYKaSaYod1pxDaimGwuNeQEJiJQrkKtxa4FLteyqk1wOZQhgOg8gYBXXK3CY811Q29rB81YbcbqUhI8u7rMdcEoLeKwVMVqo7JsTFYEBqck0uZpgQPy9FSJIUsroxE4kJBIkOrB1mXIf9GvkH+ibU/RnGhg28ON8S/yH/SiPSQWl0eJqiPuCJCoiGCobZ526N+PnsWwAHu13T8nrrrWTiTTkDI9jSDL+LZMT8KLdNkaGTWDDQkz8GIdI5n2jqpHGfdpUI1JC3LqLV/oW1NT3bd6YcX467+0fHOFUc8mPs+kN15HAGnT0DSWh9Xjt8XRbpDKd2SS8LnNY7Q6k7aUx9aXZRp1FRze6GB+dryRvLOSdIMWt02Hx/5YvN6sKQ1WGE26UoLiPx8wSPvQnEi1OwspJKbEotgI7g4xi8XGzHKNjRBKFZEgEiM+LsLrJNtx3LeCnC+WqUtUVjwyjY0jpFFQURFRO3mOXEcmBFRkAi+CJuYKMxqxjeto67Zgt6CKM/3BuhMYqhNJz1Omp4t1BqOcxhhpyRCqwXPHq47My47sqVNTpwC850D3AfpqR2rdru5d1GW763bT1jgCJe+sw2EgGLkzeoc9bXHGTjDxHDx3dLjO5ly6YcPeMT0xDc5vTYQ2YnADKaR1POD+Kzb1SOwChkXBu03gjI6h3aG31ExXpov2ZujqEEcjdpMrgUXBLMQeAdu3UPopICCEeMNlDtawcasb/iv0Irhkhdxr9AtlW2DgdKokI9KIkqF8mHqsJYMiBqdPISCEL9nXB/JFQB4HRI6+SSBZiuZm2jSsKittGMu0EaFFMpvSckcF3Q6SiRk8Y5VWZ6zm0aViBwrdXlFWIbcBowNBf8ExcWj+L1MSlKRal1MiFRXoLRUMHJmQkornMUvOoc5t+7VZGEyz0GEtmUQxIVyJFqLByI9jsRClm0zuHOiqVrOMDBUMFMB2HLlroBPSdkOUMzYdIjGTJRL515+IxQT/7r64h77nYsLFgEs7UAOb8Lx9uv065iR+ELXjUsBFYJ6DNkNs/tIAyDfJVM5NY7iRUaiQKMuMVmyKhEPGpFFTNYNEB46z1IXHJCST+efLE4hoWpVaaarR24ootWIIIvCwyLgBsgN/yY5gciumIF1IZRKQmMI0McTAg17R8z8v7/88vf9Fvzro9ZEOdMvGrl0ZHLp6BSno0KB4NPlELdp9oKV19/5Fu/a3tkzJkzZq+WSWKY/LM+WyyFr+xqQGYlpsCoVXT+GlxBHTAOk/ZoQgB+JD6U0XEIeC0QxU4jZYOqBopUyORMhc4lMdpo5Nh0hpoaGoPvAZz+6d7Z1l98wSZsPT6J4F6TeI53Zif1cMa9Ka66wLJe+kdSUYluKg9MSIz7n63r4Ubjc3cpI4CZb1I9AI8DtS1VCr5PlrVBqsHMPUaKpU0RdRKkWUpVGlSpC3jLigpEo/GPj3jwQ6Pm6JX++K7BD/gL/CI+1CE9L4VDyOTUaFrfj/LIG4KllMopDFRCu0S21sHIOyLSE2JjrSM8D/blj4vYCEAA4Jg2Pi4gk0v53vwR9svrlTAga30G7QyFwaB0/mKGh4qhNF6sNLROsjSCBvBtpUabGytih/WXWZFp8fSYk0gjMjIdp1BkxVoWtj404qElYkeWx3CYiGPOjR/7XhwIgkMV8W2wPefxYq6vU6vuQqZWX9qcqGsZRGvoLF5CsIeIGCyQIB9xnrjZllNjzZWyFZTpoUL0sFDatN1N4P/dEtzB67aM3plKTbq1nBcHqvt1WrFDpVmlhf1yL3Ql9Ku05t3PzFPr5QGnT0OtmCX5olUxdnsqOjGQ/sMz0VyEwONBfFdhH5fVAi/QL56QRecDt+XqfEFT4I9OD2Yol2PNMmWL0MXwK3E7R3ctXh5quVTq5Zae9pR5Mtio2ix/kmTrkgATeBnUCLC5HS3eI9KhSEKfifZ66jrp1DMoP3ttekjYGEV5DwBjJeUe7mJwzwF/n5ivwDhEtuo643xfSuN4UXhb1zq0lxfzmRnJyTSC2WtXM14Leq0LUxyJOMhKLkmXBkv+m1PXJ71Uag+pa4Nhxa32BZVYYDbh/sePmdEmeTQD1V3BPtZqjaMjFGsv/AJMA7DIFK6WAKjY5D9Dno7fXfQU8ye3sd1itvn1dOFUGZMiw+b8czdEqspgf/wMIZ+LCiqlNsnTibRYWdoKZTUK125CktxFnfc1gCZ3o+8fR67en92Nvz8ZSX52tAn3ZEvbJ0zUwM0mclVfjSCbmn9ojXuV6ztPyzDjgN28az48dumkMucTwUaxLBZCc3VwX0lRHtLEjNYXICAkM9mN6q5k4xaJdd2xfSfB2dghQXT1cS7er80jZePafKtynFJR9yKHYNhpier4e44tJK0e58Gc348WjP/gJ3+8q+/eNvGcb37QM9HTxNTqF1cG2Dnv41D9dmF6zbcP0B5aylQ8gmhrTtKjs9s2njXt8jzRv2tzfSJOFO9HTgOc2i5NRzQFv2fMmcRlSkeJ2m2bLvKqXVWLLKv30JMdMC6rLv6FcRw1llD/gsVZW0q+olUzvXdbHn2UvXGStLda2lr71hpCDhkr663BSdlX7PnyYSUSA9VxCSHkgS8EkYGgVHYAqoixXbvJosZKWlh4rNfAxRbWIs4WkAkt1nY7+/CeGlBPZwNLMdlW+vexEZ27UlJx5pFDWKtpwqzK09Nv7v8VL0rBGXm7HbNj+HLaKjiHiFklEJu97z7yJ/EoHo7yv0DxBuLi3oLKL7WXX8Mj0qnAaxCXgzQPwCKS0ulJGVGM8LmXhsYf1a65YOmEFWxCUIqHuoS2RVZhk9j+1Dc6XkcFlCs5Q4BinMcAEWLhPoIAGSgklhylScaGfCLlAhXo90uNa2YrTMzDo1e31Fmdyypw0HsDPFGOihMYUJxsBso5W+k+51ZAx8Xw5d20UObUzo7gIKDbv5+k6x8qY+hsfGJVWdErPbj71z78jnK0O2fJM+9zwxTwbwIl5KeZWxOe3uDLWsbhvLT9mjKGlCo3WRaBIP35ZoYYrK6fgnvJBV1jtWVNi3hlZpNJYJ+MYibZahWiA0lILtXfHsRV1hN9flkWW+iZSJ0L/roREn0tdoE8II4i6sR/2F+zI1vHPtpY58tjlHo/avM/0rdj/HdEsQIWkhCN8q9sSfH7EfTxxICy7hNAYU4NJoZG6FU7BIQkR9idZIJ3PKa1asye73TJL9NfVuBs9ccTCxuGnF2d/SPgHcUOm48I+WiDM0wDQk9nGnBkdH543kxmzXNHRsncsqIkZFpT6nZVY0ubd+Py1ulSEDq6NTFCVqp+GiqH+F2Be0jzVkIywY7d801qqXL72tEdBgGo7P6eBxcKmRICr67eKKvIIDppup+gCZxCdTBGyPBTE7KjnzXhG9wzdGEIUX4ClHy86SuCzJe87b1fml88OwG+n7L0OWwT0NDaTT4Ib3RQyR6rt/sXgCBRWxC8SAkUfY1OsAAm7Hbe8UKJVqpcD2Zem+dDZ5c+ypYpTHsJ3iilWQggN80FJbLUvZYeyJH85wykTLaqR2li/l2XS8NaEVokH6BL3K9nZciApvBBphOWyrKAuT5qox3aP78miPRD1a1snuNraQ4Xy7mTFuFwsatrBgxqb+mHAeZSax5kZ1bYXh3s0lMVBUusVT83LJRV9BRBui0CiDS6mt3F1HQW0xbV6IuDHlY5tpqyTU8q/YaHuIFVSLqmsV3qQzfLLahllLOH5uheZIKB0KCup265Z4uG7xQLwDC0uXljRy5G0bl84lrof9PR7entwGaQk0ixTrdrZhJPw1e6TcXkmrrGNXTZpjOhAfUJ1ko6tDo0d1EgO9wzdphn9owA6uXzIKON9YFhm6lkq9C76nF/oCzMzhSq2x2rHS3sqLX2rjIx0TB10TcA7agTlg4zp4zuGvUPceoXEW2iXMRK7MQbzTkS/xwxnp1DTUE+LO2eJyfAk5CCmbOJuKn01z4B+MI1f4Y9RqRLSM6gDsSOBt2tU6wScHdUGRCsX0+G9QJyr6TTRfVjSlmliy9vk32cZ6Q3bzXW3h2oI4aCU0LqUZUtAHuZUieKky/YRdAkx/wKj68GoNTLTjZHfyPTs5pk6eTYh+26rfTdQECCo9siPOsfZfXyntVASyxyZI6r/wJLxzJmnbmmBeu1K60gTcOnaUlnTscGvf9gyE2tR2r8qlFrIQRG9SLgsqaVxv3d4NMyhyuUQBbQ91ibQ2S87IY3hDPqRCFjW3e7xDTFGaLOQZcJXI0LFg1FWM68ozDbpyDltfDjwSpzR1V9dBx5NogcRpLRy1uVffW9WlRTt8Aiu32mu7v1i2sCk3ym1wm2ySG7Bh/T6qlfz37ZI9QtZNezVccZmJoUu7HagEx8KpTkVCdsfEzdITipI9NaOj78ci65Z6S2Mbnk6evL2qHL68DQeKTK2jm6UCnqO25rbpyaZRM4UKy942HPBQJlosk0VxwZuvJeIG6nDx3S604YIHyxNn57JMSO/zPuAVAVX+mpL/EHgRLqVr23Ay0z4nxiwyDbo9jww/DHI4I2a5s0fyD9kbktc12k6EyV1Bh/URpXuiu8kmQVO3JqBMX/2GkrBJHUFGJEakZ3IZ9gjNBEJGqGPT2gp29TXZsbM4SSMeY0bxy3abxmi0jqftxx70FZ8YQxT6nzLHvOfBfiDnNFB9SVFp3nPezt6vhKFyMDGntFaeEFLVvW17lts4zl/XSd6zxWHWyuE8XqoKliNUcePGu/rVmCGiz3fYkqqCJPSyuwn56mQDDTqnRS/Yrcq46YfzepiUwk6OLxsJcST0fqU6dioc6w7Z7T5qq/NFx3ko3fXDy/9sLikh7XHIcJf/EeIld7mHJuXuIey56K1hq5cGj2MYvnGoO5ET27Cefs1r3Ty3TnyjmgOEvdl1F4Gmy38VVMuRqo3YUYDGAOWVnrzBLejwK7QCAYOmgK5ueZ1IrHZ6AVpFHwO+0bcdIPciFwT4EyOUAU0pxwbjabGQqUsQh5/T7mVdHorVJU26xMN43AhCp6IAib260DT/TgThfzJaFjMv+sziNjOe5zB2+80WmUzpdVoNPj5IVq/i+b/sA2Od+09fdxg6DAyFUQIMSgiouClHHBj53nOOF8l5Cp0BWG/iQwtyVkD9aGn79D6vg/vaS+rHzAHkBQui15TJvWRpZl7XwJPOgbzM4YS6A5fF+giS1Vff3ZUBjxYvG2MMx9ymoG73YsOx7TiDyItB/AsEQJh5947tg7uIuAFvSX75Jv+QAypgsQ6YOJ+4yTrSiEWBvnBXPtK9/XBmWY2ytUAl37m5eMX9tt2Mqp+Jv4tenUkQh9jcJE8/zeJnwQ+fLuIvAhwrVSgkwqIi0lEjDl6vPL38fYJ44FJLzGrC04kjjp5Wbz8Qtl4BEUQZIonT9n08qs7tOxn64HioXpEuskZH1eMIXBHzTDpEg7wZYt0CzkvM1egLsyCafnG+vQ1AJ4HjcfE4PhdH4PNxeB7/aKMuH0RYqwc9W5lrSes/PvTpNktpGHEvcXkfe3k38BUFXEzDJBa4v0RfFeavEeZfFRVyuEdubr6zeeoOkOt9s8z9PuHfLeyl6SIOnSCG3BIT0qJQ+sjQtjjCfw3hL57FnfTsaE6A+Gwg68AoOWRIwUnz8cemdoxj2kZXuWWIGdyoIdXG2IjNsXFDwOVlw96a1D25f8SFAGN5kpxIpcmJSWHv8yEEIYGHx2F5BJS//mH++/fZgJcR4R8CAj+FR/zocoQ2Ho8cp61CxgMLuFcVkdy0sOlbHavRIvNKE90Wh9wYE7k5LhaSaU0dco/sc5W3Ab3etW8zhaa8iElsWSwZreJ2X2yuamMA8/LgCFJAJbzK4T6X1jykydHTjCzwqB5sKeXrqKFMWZHWRfkb8lOq/xfkKydTab6KAQLPyK0hlZpl/52LcNpufcoYT0MsZKAYhRoSbyz5F9R3mjAbrRLc94csm89sWeEvTWnwR6nFVA0BqNUcok39golfTPlLOupsXfJhK5cCWE/QcurydlS7kq9b43Bxa65B15FXwlQGPTjMiKPJNBw6S80Dx75NTCyP84wrJ6LrwiNQBlZNsPe5RjOgQqqDwcyy6MLBW/te3l43+OOTyW13by3eluXusQOzVpCp78f9+fs+D/dTbh47kofFOu2oAITCG3tXZkdv3nyTt/vxQlQBp6xvtKS4bw3t7oXM4iljvi7LVCkQiYorOL6F0R/bzxSuBYkzTknB6926kz4Qxu1aEENHAJRwWKTIyQbtJBF0exF5xu96BCmb591N/fypwzcIlqs3u4oJIGPTorql49my2hK0OSGrrliW3TZeV9u2mq+uOKGXGepyTnuGOKGrYTIMeQn5CXmGPAbTfBuZaypo4Q4MQTUc3rfAN72EKeRQw44TdwQoVQUcEY8aujONGaADl3KQezOPSAGmm/R9fC94aWlGANt/hOjvfv/UO/Pr3GrsNKvvP6xX6S1i2a312COsPhgWUTRHBPzVh3vlD4bjvgMYhdXfzqJlhn/g0oGL/H0XCwfrB8qXpw4YTz04Fftm9sFszJtTP5yKeTsw97/OPZi7o9BDu6aciovv/6sGQUHC7eQ0QNnO9SvtTtwZ3XAY1T9y/M70vDcQXOr7dpXYjZHHSuyX76prxzDSAcK9pmVnzJ2nW1oZm/t0TTitcd34mGGtTgvX39gq43rwB2VoGHcffMITjkf+aTlzNIQbjpeKKHSJBKLCdK1VxsyGsvj/K6VM3vHrIGVxUU85TA3BoUwhX6QTUMg5XAUTw6ApuHiMmEWiiFlIyELSXKQz1uaIy1uSOC4SNUnTUw6Sd5v2UPfkI5vfo34yzXiVg2DbrGXVFkoqnKQVMOQGLY9m1gkK0yU8Yn8hHhNtS05XFXa26rN7OsBU+aOhLhMxTplIfOrCf+J6MzZveVuumcedyDVxhLlmgThbJ+WCD1uit7Aj+0cJLwDjnKa/tLxiZamGIlZBLokUWZqkLf9ca74kDZIlQi5i1TpOo5SxXMpolDKXVz2g5gjEolwBlZLD2ZrDASn3ige6zPg4LeGJM/+Jy9vYvJ7W3KzBruJ0Ya6ZI8g1CUXZOgknLwvokLyW5hfQ0gX5YJRFrO3KBqlh28K2bYAa25ewdJOpVrKb/32YlcgGEiDpFmhx8qqvggXGdq2DzGe7gm3/AJ22b2IZLIVhEN8rusg1/gQRbPNo8BpwPNOaR2jNBUsY6jkGWJr0fILyQAdQj7cgQSJXKUBId2Er4B3dex0AO9v/c4SeYIB8Ns+i5rECvI6wo4Ts5KsRMwB3WzuukIllLj4LiXzURoLoKMDZlCPuFDaA1y19vz5rPzvcnLfwxhpK4e9d88GeIF50S5vbM5ksvFZYV7L3nJerAm15aKKcoKG4I/CkW5wWOJEYgzFjvKX7llc4sdnp3j19Z8AtbRooJ08+XksEIBis04E3jB73bmsdT7kzPDD3E4C8/9ic9J0Wup/NynLEytqa25rP/aZ/t7eY+9kJxjvWz0vOueesZLcYRuYMI/Ii92mPJ5O65p4jfF4qnHk4sa5vTMj+yMSvsx1izvLK2xKTbkAYYmoWvywbz5I0xJgHRKl7E3PLENf9rz6WYXalGNu6ubsc+t3oUuc5p/l8Uq7L8H1xY7dI7pvLu8Pg3VhTH9pY38Y61un4abBsHmsWI8Co//cXL/hxwv2bdu4LALz7xkiGQ/6vm30E6yFDQQwWBH8v1NRzbchE7xiMx0U6OT++hloFlP3n4UWAfxHqSb+RaBOW9OJX6EyFBugTKmmofPooZiMJsqBoeXlmQf1e/i+MVmLoXPq/c7hSl5Df/EIuqLB+xnXCcFYCt0V5KN+5046dmM/x2MMhVprwwBXamXAYEbsn4wdumL0KZeS63CSLO1IH85CETsOUAJpukLWXNElu2xV/q/I460OsteAVZGvdCg+dES9HbNhGUvQRcGj9XIs5CXDm3xGJQExEhuutkSt7ahxPpHh8H/nLQ5lOHwrJy0glHHFwma8lxWq+Xhgyer9gZT9z0s/sfFa9h18peeTIIJi4kVi8T/gbflgCIfm8r5h+0XnnwKChiu+j3ONaRLsLbJZAvtDCmzV/VNQD3IlwP7KxMBrTpsTZikK4PrWP+j1mr88Jy802kb29gr1rXBjvBCHntr11irJpA8OE4VSvbolO7bF3uTtYtyACsMVU6qANxg7Q2THhFNdbzm1m8NSgSYmBUz25ySBG7Xr+kuEKa0GUAU5ggTYYOwC0CxzQxHpRBmhDbd+gHJWEwh2sgYs+YwAlmyDDMK9u7smN2XFmNYhQw5HyVH/xxotp6wkWa+fEZziYExB+kWLUAtwCPd8MvlAGz1HoA5SiZ3Lx5b8GyDPSQL+gZIWBFiFXcQz21AkfOCGHordA3tHuTpF51cA+OnD7EX9XJM9Z3fZSYFTr8V9IkSZXNwa+75zWb69cmbUWXWwn8tzx/PpiDP76ht3lKqPC7f1ue+3Fs6JW70rkbDFnOVzadU4fFZ+0yK+fhOZZIETYemPNkW9FruXkX3UBpWenZUVUU2CY70dHv1YrJcOgvCcIs7SMJeZ9gnI7pBpJKoxKaB7hlNhx4AYXYefmJHgJ0ACBqi0o7Nqz7avluYZxhOu/3aGXVzw9Wm6LLXaVEZZb6PglrqiUWZO+FVH9/q6tILwHSPcIpja+j76YWWA4IN10raNkZZ5c1ONztz3DQJfKYAPwdymfUBeALX8bTmKvpdEjfDwm8xs4Evni4VMTfMQ0LPydFxCgfG8IkjEWIWI2nQh5doEo+U74EeO7V2hxcj3cgSDbO7+k8tx9NzKeweDICwHTAY8Ic13mZ3DU9ASPsGrgI2fc8MtTCDCwHoIUXjAhck5HhOrrJkr9vSCmdxyjxan8uF8EpZ9XIHnLH0bhp36UNsOKHKVQ8hL33brnCbbGfb4mhpCgcCixEVlSoseow9WJ0rVJ32mXTIoRHZRMJtXls09IwWxIiwFpaMAwRwl0S2AAEhpuPO3iGfosG03QCZjuBMhxmh2B+ThLAJPSajDJ2glwX+r2+lO/MLTRM/dCn4R8ADWt6/NFEWZFKtQ0zoH7VvyEf/GpXyDd2bPmSMxCLdaj067ANlGMjELH1oBdCxdWOrNCZSAlM8WZfFgJQVWl1J1oGnnsvVWSDaPhP/boKJ7YHEDY1sAq+cMBBfeCnAr0yvkkSJsDslcQJz8Ien+MkHaPdP26gBb7zT2LPHfjhipR+01aLorK5neogCXkSZWuPFbyFeALsjClcH3YU+ZgZFGcEtTGx+ZClRDqkFr3LKfQZEx6qWQVwjxl94tCUqI7MkcCQFeUt2YZqgtpCRfKtcRTyLh96C4iaXplGq40UNBWOtYYCKngkSQjMmWBS1jKHXKxu6EmUaIsjfpN51TgBTg3SgaGWwUVTU0NqkUjdHwiFabY7m2vWd+0xRSmvHQWgY4ojZBx1bVCXqiFIqN4bZMUGM8EpjD6Z6VDImVClGm+IeoRRibJYQbxEmHaTs1DOmeXOK8vvtGe88NNzwDXFiXniKjdw9UmEscbsWHuqDxWldaeJUzlWRaVM7SQcLjXxPy4W4ZLqIF12Y39YaFvuqKq9uUQgeoiqiY8keYEHwlGtyUpZWAEbD1YOgOcj/5s5HejXU5j0LVrlnVZxmmuYclhekQQBeZ93Y3GssGCdMcTqxQGwRfRJjBcJrbG1Zb9fza0f7V1KYAwGW6c3YnBOTB2+fpPG/OrLiv/TK23w1SWLLeg3bD3PliRFUud98Q7G+z0yUefbbbHFZfslclkgNk1WS676rpZc+b9JtttN9y0T463Bt1zx125/vBKj3x5ChQpVGxCiTKlylWoUqlajd/VqlenQZNGx2zSolmrNn967UTWCiiokMKK8K///K8UVUxxSSlK5cyFKzfuPPrqW568ePOB4Ntf7k/T464PEixEaC+8LEy4CJGiRIsRKw6y/Q4UDyUBWqIkyVL62z9+9FOp0qQf+PHW88tAREIGoaCidTI6xmjBUf3sF1u3HyBcPPweeJ6ghx557JkfPE1IRExCSkZOQTkljjuMgVFm2220ytpMzLJky5ErT34HTTviqAsOOex7S52zzC4XR0O+QZzqx5DSKsiwXnKIV7sIXomuXv/5UPfO+3ixjMezxmpvnMhsMWSdbfqNGHU8lZky1v/NqxkWm8Pl8QVCkVgilckVSpVao9VNjeTG6g1Gk9litdkdTpfb4/X5B9kFzrn7ogsgOTsqWU/0Gx3Rni2K5nu20BqCPy6iOc96SB185WqCz0yzTO4t6ui82zQglqpjfREPops/Ky9V3aseepjdsQm5LluIYhyZ7XK53fQt0uZlO9oUnmkxZKzVox6yyKpjzJhq5N0kJqI9DiH06hgzISnWHhcVvajMKLJYNCvC7IzjtJhzVjGPv5ed32MVczeWBY+DNb4GVsyzrmhV5LIr7hpYU3CapI328kFaFEz+qYFNlornxdlm61OP25XWjvX9sXbLV1HtugjFZutj9d6ec/5pMzhah9eRxxGxgROH/HqUOvWC3PUYs64tI+kp2oz0ihwB2Vojk3U5tKwDWSyeQqh58kj4nHBcYOQZvoqgovJgBPRqhKqtDlw+0IgK7UoK+4CkBE9d50vMKz9v6c6bhzIOTWmDCH4KMdS6abACnjoxi3/KEep5iKcNKz1LD0/klttGUZdfx17MBsJDZS9fHrbLfZW3y/DcwDETxYfAzmeWjzcvsIbChX2n1BSOG7fqsiRnIl3Ii3bPkrnOhlV5xburSlSEMtvSc5T/HXLI5HAr+cC/EnApAR0J3lICuhKkM3voNlT0r4/BbvyaQu27y9M+KdKOj669IpQG33VLm+kicr2qRZMHSp9wsy7pm5538H54/LDcJk1EUkz4iqPoIXpPIB4AKdHQJSnWB3KIhCTiAKLUCzEqU0QAxT7TOwp4CoACLuAAEOA04AIAOJOFTBLp/HMxSF9K8xQABVzAASDAacAFAHAWO2jGp/g637/vXReoYLq1w0P4ddWKIUvf5x2uFbquns+Xt0A05Qafx9vEELOCt/Dx0cjaXr1ZgJ8zUwjsDkfukpApE8zm07R5Su/BqvDO4rBpvD15BQA=) format('woff2'); }
@font-face { font-family: 'General Sans'; font-style: normal; font-weight: 500; font-display: swap; src: url(data:font/woff2;base64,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) format('woff2'); }
@font-face { font-family: 'General Sans'; font-style: normal; font-weight: 600; font-display: swap; src: url(data:font/woff2;base64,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) format('woff2'); }
@font-face { font-family: 'Geist Mono'; font-style: normal; font-weight: 400; font-display: swap; src: url(data:font/woff2;base64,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) format('woff2'); }

.dw-root {
  --dw-paper: #f8f4f1;
  --dw-paper-deep: #f1ece8;
  --dw-paper-warm: #fdfbf8;
  --dw-card: #fdfbf8;
  --dw-print: #221b19;
  --dw-ink: #1d1614;
  --dw-ink-soft: #312927;
  --dw-ink-faint: #615955;
  --dw-rule: #d9d3cf;
  --dw-rule-2: #c7bfba;
  --dw-rule-soft: rgba(64, 46, 37, 0.16);
  --dw-red: #bb3d31;
  --dw-red-deep: #8f2f26;
  --dw-red-wash: rgba(187, 61, 49, 0.08);
  --dw-amber: #615955;
  --dw-amber-deep: #4c4540;
  --dw-amber-wash: rgba(64, 46, 37, 0.07);
  --dw-blue: #312927;
  --dw-blue-deep: #221b19;
  --dw-green: #312927;
  --dw-green-deep: #221b19;
  --dw-kraft: #faf7f3;
  --dw-kraft-deep: #f0ece7;
  --dw-sticky-1: #fdfbf8;
  --dw-sticky-2: #fdfbf8;
  --dw-sticky-3: #fdfbf8;
  --dw-sticky-4: #fdfbf8;
  --dw-sticky-5: #fdfbf8;
  --dw-font-display: "General Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, sans-serif;
  --dw-font-body: "General Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, -apple-system, sans-serif;
  --dw-font-label: "General Sans", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
  --dw-font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --dw-desk: #f0ebe7;
  --dw-cotton: #fdfbf8;
  --dw-cotton-env: #faf7f3;
  --dw-board: #1f1917;
  --dw-board-type: #f6f3ef;
  --dw-paid: #ba4a34;
  --dw-paid-deep: #8f2f26;
  --dw-edge-stock: inset 0 1px 0 rgba(255, 255, 251, 0.9), inset 0 -1px 0 rgba(64, 46, 37, 0.07),
    0 0 0 0.5px rgba(64, 46, 37, 0.22), 0 1px 0 rgba(64, 46, 37, 0.12);
  --dw-cast-stock: 6px 5px 10px -6px rgba(64, 46, 37, 0.30);
  --dw-cast-stock-lift: 12px 10px 18px -8px rgba(64, 46, 37, 0.30);
  --dw-press-groove: inset 1px 1.5px 2px rgba(64, 46, 37, 0.16), inset -1px -1px 0 rgba(255, 255, 251, 0.9),
    0 0 0 0.5px rgba(64, 46, 37, 0.20);
  background-color: var(--dw-desk);
  background-image:
    radial-gradient(90% 120% at 0% 30%, rgba(254, 251, 246, 0.7), transparent 62%),
    linear-gradient(90deg, rgba(64, 46, 37, 0) 50%, rgba(64, 46, 37, 0.05)),
    var(--dw-felt-tex);
  background-size: 100% 100%, 100% 100%, 320px 320px;
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 13.5px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.dw-root ::selection { background: rgba(187, 61, 49, 0.16); color: var(--dw-ink); }
.dw-root :focus-visible { outline: 2px solid var(--dw-red); outline-offset: 3px; }

/* Chrome — General Sans, tight tracking */
.dw-head {
  padding: 20px clamp(18px, 2.4cqw, 30px) 13px;
  border-bottom: 1px solid rgba(64, 46, 37, 0.10);
}
.dw-brand { gap: 9px; }
.dw-pin { width: 8px; height: 8px; background: var(--dw-ink); box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.5), 0 1px 2px rgba(64, 46, 37, 0.25); }
.dw-brand h1 {
  font-family: var(--dw-font-display);
  font-size: clamp(24px, 2.6cqw, 30px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: var(--dw-ink);
}
.dw-brand__ver { margin-left: 8px; font-family: var(--dw-font-body); font-size: 10.5px; font-weight: 500; letter-spacing: 0; color: var(--dw-ink-faint); }
.dw-head-actions { gap: 8px; }
.dw-presence .dw-face { width: 23px; height: 23px; font-size: 10px; }
.dw-presence .dw-face.is-online::after { background: var(--dw-ink); box-shadow: 0 0 0 2px var(--dw-desk); }

/* Controls — 8px letterpress cards, 40px tall, 13px General Sans 500 */
.dw-btn,
.dw-btn--ink {
  min-height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 8px;
  font-family: var(--dw-font-body);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 255, 251, 0.6), rgba(255, 255, 251, 0) 55%), var(--dw-cotton-tex);
  background-size: 100% 100%, 360px 360px;
  color: var(--dw-print);
  text-shadow: 0.5px 0.75px 0 rgba(255, 255, 251, 0.9);
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
}
.dw-btn--small { min-height: 32px; padding: 0 12px; font-size: 12px; }
.dw-btn:hover,
.dw-btn--ink:hover {
  color: var(--dw-ink);
  transform: translateY(-1px);
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift);
}
.dw-btn--primary,
.dw-btn--primary:hover {
  color: var(--dw-board-type);
  background-color: var(--dw-board);
  background-image: linear-gradient(100deg, rgba(255, 255, 251, 0.07), rgba(255, 255, 251, 0) 55%);
  text-shadow: 0 -0.75px 0 rgba(2, 1, 1, 0.9);
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.12), inset 0 -1px 0 rgba(2, 1, 1, 0.5),
    0 0 0 0.5px rgba(2, 1, 1, 0.6), 0 1px 0 rgba(2, 1, 1, 0.85), var(--dw-cast-stock);
}
.dw-btn--primary:hover { background-color: var(--dw-ink-soft); }
.dw-btn--quiet { background: transparent; background-image: none; box-shadow: none; text-shadow: none; color: var(--dw-ink-faint); }
.dw-btn--quiet:hover { background: rgba(253, 251, 248, 0.55); border-color: rgba(64, 46, 37, 0.10); box-shadow: none; color: var(--dw-ink); }

/* Paper sheets — 2px cut stock, thin lit edge, cast falling right */
.dw-grid { gap: 22px; padding: 0; background: transparent; box-shadow: none; }
.dw-section {
  padding: 17px 18px 15px;
  border-radius: 2px;
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 255, 251, 0.55), rgba(255, 255, 251, 0) 45%, rgba(64, 46, 37, 0.03)), var(--dw-cotton-tex);
  background-size: 100% 100%, 360px 360px;
  box-shadow: var(--dw-edge-stock), var(--dw-cast-stock);
}
.dw-section--ideas { background-color: var(--dw-cotton); }
.dw-section--todos { background-color: var(--dw-paper-warm); }
.dw-section--echo { background-color: #f7f2ec; }
.dw-section--pulse { padding: 0; background: transparent; box-shadow: none; }
.dw-section__head { padding-bottom: 11px; margin-bottom: 14px; border-bottom: 1px solid var(--dw-rule); }
.dw-section__head h2 { font-family: var(--dw-font-body); font-size: 12px; font-weight: 500; letter-spacing: 0; color: var(--dw-ink-faint); }
.dw-tools { gap: 7px; }

/* Index cards — 2px radius, cotton stock, General Sans text */
.dw-notes { column-gap: 14px; }
.dw-note {
  padding: 15px 15px 13px;
  border-radius: 2px;
  background-color: var(--dw-cotton);
  background-image: linear-gradient(100deg, rgba(255, 255, 251, 0.5), rgba(255, 255, 251, 0) 45%), var(--dw-cotton-tex);
  background-size: 100% 100%, 360px 360px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 251), inset 1px 0 0 rgba(255, 255, 251, 0.9),
    0 0 0 0.5px rgba(64, 46, 37, 0.24), 0 -1px 1px rgba(64, 46, 37, 0.06),
    5px 4px 8px -5px rgba(64, 46, 37, 0.24);
}
.dw-section .dw-note { box-shadow: inset 0 1px 0 rgba(255, 255, 251), inset 1px 0 0 rgba(255, 255, 251, 0.9),
  0 0 0 0.5px rgba(64, 46, 37, 0.24), 0 -1px 1px rgba(64, 46, 37, 0.06),
  5px 4px 8px -5px rgba(64, 46, 37, 0.24); }
.dw-note.is-pinned { box-shadow: inset 0 1px 0 rgba(255, 255, 251), inset 1px 0 0 rgba(255, 255, 251, 0.9),
  0 0 0 0.5px rgba(64, 46, 37, 0.28), 5px 4px 8px -5px rgba(64, 46, 37, 0.24); }
.dw-note:hover { background-color: #fffdfa; transform: none; }
.dw-note__top { font-size: 10.5px; font-weight: 400; letter-spacing: 0; color: var(--dw-ink-faint); gap: 5px; }
.dw-note__top .dw-face-mini { width: 18px; height: 18px; font-size: 9px; filter: grayscale(1); opacity: 0.72; }
.dw-pin-note { display: inline; font-size: 10px; filter: grayscale(1); opacity: 0.55; }
.dw-note__text { margin: 11px 0 13px; font-size: 14px; font-weight: 400; line-height: 1.45; letter-spacing: -0.01em; color: var(--dw-print); }
.dw-note__time { color: var(--dw-ink-faint); font-size: 10px; }
.dw-note__foot { border-top: 0.5px solid rgba(64, 46, 37, 0.16); padding-top: 9px; }
.dw-note__expand { color: var(--dw-ink-faint); font-size: 15px; line-height: 1; text-decoration: none; }
.dw-react {
  border-radius: 4px;
  font-size: 10.5px;
  line-height: 1;
  padding: 4px 7px;
  background-color: #f6f1eb;
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.9), 0 0 0 0.5px rgba(64, 46, 37, 0.18);
  color: var(--dw-ink-faint);
}
.dw-react [aria-hidden] { filter: grayscale(1); opacity: 0.8; }
.dw-react.is-mine { color: var(--dw-print); background-color: #f1ebe5; box-shadow: inset 0 0 0 0.5px rgba(64, 46, 37, 0.28); }
.dw-chip { border-radius: 2px; font-size: 9px; line-height: 1.2; padding: 1px 4px; color: var(--dw-ink-faint); background: #f4eee8; border: 0.5px solid rgba(64, 46, 37, 0.14); }
.dw-chip--demo { color: var(--dw-ink-faint); background: #f4eee8; }

/* Ruled to-do sheet — 0.5px rules, square status boxes, coral only in the settled mark */
.dw-todo { padding: 14px 1px; border-bottom: 0.5px solid rgba(64, 46, 37, 0.20); }
.dw-todo:hover { background: rgba(255, 253, 250, 0.5); }
.dw-todo__top { font-size: 10.5px; letter-spacing: 0; color: var(--dw-ink-faint); }
.dw-todo__top .dw-face-mini { width: 18px; height: 18px; font-size: 9px; filter: grayscale(1); opacity: 0.72; }
.dw-todo__text { margin: 7px 0 8px; font-size: 13.5px; line-height: 1.5; letter-spacing: -0.005em; color: var(--dw-print); }
.dw-todo__line { gap: 8px; }
.dw-todo__line .dw-todo__status { width: 18px; height: 18px; margin-top: 1px; font-size: 12px; }
.dw-todo__status {
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: var(--dw-print);
  font-weight: 400;
  box-shadow: none;
}
.dw-todo__status:hover { background: rgba(64, 46, 37, 0.07); color: var(--dw-ink); transform: none; }
.dw-todo__status.is-doing { color: var(--dw-print); border: 0; background: rgba(64, 46, 37, 0.07); }
.dw-todo__status.is-done { color: var(--dw-paid); background: transparent; border: 0; box-shadow: none; font-weight: 400; }
.dw-todo__line.is-done .dw-todo__line-text { color: var(--dw-ink-faint); text-decoration-color: rgba(186, 74, 52, 0.55); }
.dw-todo__foot { border-top-color: transparent; }
.dw-linkbtn { font-size: 11px; color: var(--dw-ink-faint); text-decoration-color: transparent; }
.dw-linkbtn:hover { color: var(--dw-ink); text-decoration-color: var(--dw-paid); }

/* Envelope mailbox — thin envelope stock, 3px radius */
.dw-mailbox {
  padding: 14px;
  border-radius: 3px;
  background-color: var(--dw-cotton-env);
  background-image: linear-gradient(100deg, rgba(255, 255, 251, 0.5), rgba(255, 255, 251, 0) 45%, rgba(64, 46, 37, 0.03)), var(--dw-cotton-tex);
  background-size: 100% 100%, 360px 360px;
  border: 0.5px solid rgba(64, 46, 37, 0.25);
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.7),
    5px 4px 9px -5px rgba(64, 46, 37, 0.28);
}
.dw-section--echo .dw-mailbox { background-color: #f6f1ea; }
.dw-letter {
  border-radius: 2px;
  background-color: var(--dw-cotton);
  box-shadow: inset 0 1px 0 rgba(255, 255, 251), inset 1px 0 0 rgba(255, 255, 251, 0.9),
    0 0 0 0.5px rgba(64, 46, 37, 0.22), 0 1px 0 rgba(64, 46, 37, 0.08);
}
.dw-letter.is-open { background-color: #fffdfa; box-shadow: inset 0 1px 0 rgba(255, 255, 251), 0 0 0 0.5px rgba(64, 46, 37, 0.24), 5px 4px 8px -5px rgba(64, 46, 37, 0.24); }
.dw-letter__head { font-size: 10px; color: var(--dw-ink-faint); }
.dw-letter__text { font-size: 13px; line-height: 1.5; letter-spacing: -0.005em; color: var(--dw-print); }
.dw-letter__foot { border-top: 0.5px solid rgba(64, 46, 37, 0.16); }
.dw-letter__foot .dw-react { background-color: #f6f1eb; }
.dw-letter__foot .dw-react.is-mine { background-color: #f1ebe5; }
.dw-letter__foot .dw-linkbtn { color: var(--dw-ink-faint); }
.dw-mood { border-radius: 2px; border: 0.5px solid rgba(64, 46, 37, 0.16); font-size: 9px; padding: 1px 4px; background: #f6f1eb; color: var(--dw-ink-faint); }

/* Ink board — square-ish, exact board ink, General Sans headings + Geist Mono figures */
.dw-pulse {
  padding: 18px 20px 16px;
  border-radius: 2px;
  background-color: var(--dw-board);
  background-image: none;
  box-shadow: 5px 5px 12px -6px rgba(64, 46, 37, 0.42);
}
.dw-pulse__head { font-size: 11px; font-weight: 500; color: #bdb5ad; }
.dw-legend { color: #bdb5ad; font-size: 9.5px; }
.dw-legend span { color: #bdb5ad; }
.dw-week-wrap { border-right-color: rgba(246, 243, 239, 0.14); }
.dw-week { border-bottom-color: rgba(246, 243, 239, 0.18); }
.dw-week__label { color: #bdb5ad; font-family: var(--dw-font-mono); font-size: 8.5px; }
.dw-stat__label { color: #bdb5ad; font-size: 10px; }
.dw-stat__value { color: var(--dw-board-type); font-weight: 600; letter-spacing: -0.03em; }
.dw-stat__unit { color: #bdb5ad; }
.dw-ring::before { background: var(--dw-board); }
.dw-ring__label { font-family: var(--dw-font-mono); color: var(--dw-board-type); }
.dw-member { color: #bdb5ad; }
.dw-member__name { color: var(--dw-board-type); font-weight: 400; }
.dw-member__bar { background: rgba(246, 243, 239, 0.14); }
.dw-member__bar i { background: #f6f3ef; opacity: 0.8; }
.dw-member__count { color: #bdb5ad; font-family: var(--dw-font-mono); }

/* Primary action — 8px ink card, not a pill */
.dw-fab { min-height: 46px; padding: 0 20px; border-radius: 8px; font-size: 14px; font-weight: 500; background-color: var(--dw-board); background-image: linear-gradient(100deg, rgba(255,255,251,.07), rgba(255,255,251,0) 55%); box-shadow: inset 0 1px 0 rgba(255,255,251,.12), 0 0 0 0.5px rgba(2,1,1,.6), 0 1px 0 rgba(2,1,1,.85), var(--dw-cast-stock); }
.dw-fab:hover { background-color: var(--dw-ink-soft); }
.dw-fab__plus { font-size: 15px; }

/* Modal documents — cotton document, 8px document radius, not glass */
.dw-card { border-radius: 8px; background-color: var(--dw-cotton); background-image: linear-gradient(100deg, rgba(255,255,251,.55), rgba(255,255,251,0) 45%), var(--dw-cotton-tex); background-size: 100% 100%, 360px 360px; box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift); }
.dw-card__title { font-family: var(--dw-font-display); font-size: 24px; font-weight: 600; line-height: 1.1; letter-spacing: -0.03em; color: var(--dw-ink); }
.dw-close { width: 30px; height: 30px; border-radius: 6px; font-size: 14px; color: var(--dw-ink-faint); background-color: #f6f1eb; box-shadow: inset 0 1px 0 rgba(255,255,251,.9), 0 0 0 0.5px rgba(64,46,37,.18); }
.dw-close:hover { background-color: #fffdfa; color: var(--dw-ink); }
.dw-tabs { gap: 4px; padding: 4px; border-radius: 12px; background: #f1ece7; box-shadow: var(--dw-press-groove); }
.dw-tab { border-radius: 8px; min-height: 36px; font-size: 12.5px; font-weight: 500; color: var(--dw-ink-faint); }
.dw-tab.is-active { color: var(--dw-print); background-color: var(--dw-cotton); background-image: linear-gradient(100deg, rgba(255,255,251,.7), rgba(255,255,251,0) 60%), var(--dw-cotton-tex); box-shadow: var(--dw-edge-stock), 4px 4px 8px -5px rgba(64,46,37,.30); }
.dw-input, .dw-textarea { border: 1px solid rgba(97, 89, 85, 0.45); border-radius: 6px; background-color: var(--dw-cotton); background-image: var(--dw-cotton-tex); font-size: 14px; color: var(--dw-print); caret-color: var(--dw-red); }
.dw-input { min-height: 46px; }
.dw-textarea { min-height: 104px; line-height: 1.5; }
.dw-input:focus, .dw-textarea:focus { border-color: var(--dw-red); box-shadow: 0 0 0 3px rgba(187, 61, 49, 0.11); }
.dw-form-foot { padding-top: 14px; border-top: 1px solid var(--dw-rule); }
.dw-form-foot .dw-btn { min-height: 46px; padding: 0 20px; font-size: 14px; }
.dw-mood-btn { border-radius: 4px; min-height: 32px; padding: 0 10px; font-size: 11.5px; }
.dw-emoji { width: 34px; height: 34px; border-radius: 6px; }
.dw-error { border-radius: 4px; font-size: 12px; color: var(--dw-red-deep); background: rgba(187,61,49,.06); border: 1px solid rgba(187,61,49,.20); }

/* Morning paper — coral document, not dark */
.dw-paper { border-radius: 8px; background-color: var(--dw-cotton); background-image: linear-gradient(100deg, rgba(255,255,251,.55), rgba(255,255,251,0) 45%), var(--dw-cotton-tex); background-size: 100% 100%, 360px 360px; box-shadow: var(--dw-edge-stock), var(--dw-cast-stock-lift); }
.dw-paper__title { font-size: clamp(30px, 4.4cqw, 48px); font-weight: 600; letter-spacing: -0.03em; }
.dw-paper__label { font-size: 10px; letter-spacing: 0; color: var(--dw-ink-faint); }
.dw-paper__label::after { background: var(--dw-rule); }
.dw-paper__headline { font-weight: 600; letter-spacing: -0.02em; }
.dw-paper__meta { font-family: var(--dw-font-mono); font-size: 9.5px; color: var(--dw-ink-faint); }
.dw-morning__bar .dw-btn { min-height: 36px; border-radius: 8px; font-size: 12px; }
.dw-morning__page { font-family: var(--dw-font-mono); font-size: 10.5px; color: var(--dw-ink-faint); }

/* Figures */
.dw-stat__value,
.dw-member__count,
.dw-week__label,
.dw-paper__meta,
.dw-morning__page,
.dw-brand__ver { font-variant-numeric: tabular-nums; }


/* Coral: .dw-root button/input { font: inherit } outranks class-only font rules */
.dw-root .dw-btn {
  font-family: var(--dw-font-body);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.dw-root .dw-btn--small { font-size: 12px; }
.dw-root .dw-fab { font-family: var(--dw-font-body); font-size: 14px; font-weight: 500; line-height: 1; letter-spacing: 0; }
.dw-root .dw-tab { font-family: var(--dw-font-body); font-size: 12.5px; font-weight: 500; line-height: 1; letter-spacing: 0; }
.dw-root .dw-close { font-family: var(--dw-font-body); font-size: 14px; font-weight: 400; line-height: 1; }
.dw-root .dw-react { font-family: var(--dw-font-body); font-size: 10.5px; font-weight: 500; line-height: 1; letter-spacing: 0; }
.dw-root .dw-linkbtn { font-family: var(--dw-font-body); font-size: 11px; font-weight: 500; line-height: 1.2; letter-spacing: 0; }
.dw-root .dw-mood-btn { font-family: var(--dw-font-body); font-size: 11.5px; font-weight: 500; line-height: 1; letter-spacing: 0; }
.dw-root .dw-input, .dw-root .dw-textarea {
  font-family: var(--dw-font-body);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0;
}
.dw-root .dw-form-foot .dw-btn { font-size: 14px; }
.dw-root .dw-morning__bar .dw-btn { font-family: var(--dw-font-body); font-size: 12px; font-weight: 500; line-height: 1; }
.dw-root .dw-toast__action { font-family: var(--dw-font-body); font-size: 12px; font-weight: 500; }


.dw-root .dw-note__expand { font-family: var(--dw-font-body); font-size: 15px; font-weight: 400; line-height: 1; }
.dw-root .dw-todo__status { font-family: var(--dw-font-body); font-size: 12.5px; font-weight: 400; line-height: 1; }
.dw-root .dw-emoji { font-family: var(--dw-font-body); font-size: 16px; line-height: 1; }
.dw-root .dw-toast__action { font-family: var(--dw-font-body); font-size: 12px; font-weight: 500; }


/* ============================================================
   便签详情 / 顶部拖拽
   ============================================================ */
.dw-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.dw-note { cursor: pointer; }
.dw-note:focus-visible { outline: 2px solid var(--dw-red); outline-offset: 2px; }
.dw-card--idea {
  display: flex;
  flex-direction: column;
  width: min(680px, calc(100% - 32px));
  max-height: min(84%, 760px);
  padding: 22px 24px 16px;
  overflow: hidden;
  border-radius: 8px;
}
.dw-idea-detail__head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 11px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-idea-detail__face {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #f6f1eb;
  background-image: var(--dw-cotton-tex);
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.9), 0 0 0 0.5px rgba(64, 46, 37, 0.2);
  font-size: 17px;
  filter: grayscale(1);
  opacity: 0.85;
}
.dw-idea-detail__who {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 2px;
}
.dw-idea-detail__who strong {
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--dw-print);
}
.dw-idea-detail__meta {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  font-family: var(--dw-font-mono);
  font-size: 9.5px;
  line-height: 1.2;
  color: var(--dw-ink-faint);
}
.dw-idea-detail__meta .dw-chip { font-family: var(--dw-font-body); }
.dw-idea-detail__head .dw-close { margin-left: auto; }
.dw-idea-detail__body {
  flex: 1;
  min-height: 90px;
  overflow-y: auto;
  padding: 22px 2px 20px;
  scrollbar-color: #bdb3a5 transparent;
}
.dw-idea-detail__text {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-family: var(--dw-font-body);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.65;
  letter-spacing: -0.005em;
  color: var(--dw-print);
}
.dw-idea-detail__editor {
  display: block;
  width: 100%;
  min-height: 190px;
  resize: vertical;
}
.dw-idea-detail__foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 13px;
  border-top: 1px solid var(--dw-rule);
}
.dw-idea-detail__foot--edit { justify-content: flex-end; }
.dw-idea-detail__foot .dw-spacer { flex: 1; }
.dw-idea-detail__foot .dw-linkbtn { font-size: 12px; }
.dw-idea-detail__foot .dw-linkbtn--danger.is-armed { color: var(--dw-red-deep); }
.dw-root .dw-react--detail {
  min-height: 34px;
  padding: 0 11px;
  font-size: 12px;
  border-radius: 4px;
}
.dw-root .dw-react--detail span[aria-hidden] { font-size: 14px; }
@media (max-width: 700px) {
  .dw-card--idea { width: calc(100% - 20px); max-height: calc(100% - 20px); padding: 18px 16px 14px; }
  .dw-idea-detail__text { font-size: 15.5px; }
}

/* Electron 窗口拖拽：插件顶部空白可按住拖动；所有控件显式 no-drag */
.dw-head {
  -webkit-app-region: drag;
  -webkit-user-select: none;
  user-select: none;
}
.dw-head .dw-btn,
.dw-head button,
.dw-head a,
.dw-head input,
.dw-head select,
.dw-head textarea,
.dw-head [role="button"] {
  -webkit-app-region: no-drag;
}


/* 详情里的 demo chip 不再继承便签角标定位 */
.dw-idea-detail__meta .dw-chip,
.dw-idea-detail__meta .dw-chip--demo {
  position: static;
  top: auto;
  right: auto;
  z-index: auto;
  display: inline-flex;
  align-items: center;
  border: 0.5px solid rgba(64, 46, 37, 0.14);
  border-radius: 2px;
  padding: 1px 4px;
  font-family: var(--dw-font-body);
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.2;
  color: var(--dw-ink-faint);
  background: #f4eee8;
}


/* 头像保留彩色 emoji，不再做灰度 */
.dw-note__top .dw-face-mini,
.dw-todo__top .dw-face-mini,
.dw-idea-detail__face {
  filter: none;
  opacity: 1;
}


/* 2000 字限制的计数 */
.dw-counter {
  display: block;
  margin-top: 6px;
  text-align: right;
  font-family: var(--dw-font-mono);
  font-size: 9.5px;
  line-height: 1.2;
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
  color: var(--dw-ink-faint);
  user-select: none;
}
.dw-counter.is-near-limit { color: var(--dw-red-deep); }
.dw-idea-detail__editor-wrap .dw-counter { margin-top: 5px; }


/* ============================================================
   预订日历：Younger 的逻辑，Coral 的纸面
   ============================================================ */
.dw-section--calendar { background-color: #fbf7f1; }
.dw-cal { padding: 0; color: var(--dw-print); }
.dw-cal__top {
  display: flex;
  align-items: center;
  gap: 6px 9px;
  flex-wrap: wrap;
  padding: 1px 1px 9px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-cal__month {
  font-family: var(--dw-font-display);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: var(--dw-print);
}
.dw-cal__count {
  font-family: var(--dw-font-mono);
  font-size: 8.5px;
  color: var(--dw-ink-faint);
}
.dw-cal__nav { margin-left: auto; display: flex; align-items: center; gap: 4px; }
.dw-root .dw-cal__navbtn {
  min-width: 25px;
  height: 25px;
  padding: 0 7px;
  border: 0;
  border-radius: 4px;
  background-color: #f6f1eb;
  background-image: var(--dw-cotton-tex);
  color: var(--dw-ink-faint);
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.9), 0 0 0 0.5px rgba(64, 46, 37, 0.18);
  cursor: pointer;
}
.dw-root .dw-cal__navbtn:hover { background-color: #fffdfa; color: var(--dw-print); }
.dw-cal__week, .dw-cal__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 3px;
}
.dw-cal__week { padding: 0 1px 5px; }
.dw-cal__week span {
  text-align: center;
  font-family: var(--dw-font-body);
  font-size: 8.5px;
  font-weight: 500;
  color: var(--dw-ink-faint);
}
.dw-cal__week span.is-weekend { color: var(--dw-ink-faint); opacity: 0.8; }
.dw-root .dw-cal__cell {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 55px;
  padding: 4px;
  border: 0.5px solid rgba(64, 46, 37, 0.16);
  border-radius: 2px;
  background-color: var(--dw-cotton);
  color: var(--dw-print);
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.8);
  transition: background-color 0.16s var(--dw-ease), border-color 0.16s var(--dw-ease);
}
.dw-root .dw-cal__cell:hover { border-color: rgba(64, 46, 37, 0.35); background-color: #fffdfa; }
.dw-cal__cell.is-out { opacity: 0.42; }
.dw-cal__cell.is-today { border-color: var(--dw-ink); box-shadow: inset 0 0 0 0.5px var(--dw-ink); }
.dw-cal__cell.is-active { box-shadow: inset 0 0 0 1.5px var(--dw-ink); }
.dw-cal__cell.has-conflict { border-color: var(--dw-amber); background: rgba(141, 122, 98, 0.10); }
.dw-cal__day {
  font-family: var(--dw-font-mono);
  font-size: 9.5px;
  font-weight: 500;
  line-height: 1.1;
  color: var(--dw-ink-faint);
}
.dw-cal__cell.is-today .dw-cal__day { color: var(--dw-ink); font-weight: 600; }
.dw-cal__flag {
  position: absolute;
  top: 3px;
  right: 3px;
  min-width: 11px;
  padding: 0 3px;
  border: 0.5px solid rgba(64, 46, 37, 0.12);
  border-radius: 2px;
  background: rgba(141, 122, 98, 0.18);
  color: var(--dw-ink-faint);
  font-family: var(--dw-font-body);
  font-size: 8px;
  font-weight: 600;
  line-height: 13px;
  text-align: center;
}
.dw-cal__chips { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dw-cal__chip {
  display: block;
  padding: 0 2px;
  border-left: 2px solid var(--dw-ink);
  border-radius: 1px;
  background: #f3ede5;
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-mono);
  font-size: 7px;
  line-height: 1.5;
  letter-spacing: -0.04em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dw-cal__chip.is-conflict { border-left-color: var(--dw-amber); background: rgba(141, 122, 98, 0.16); color: var(--dw-ink-soft); }
.dw-cal__more { font-family: var(--dw-font-mono); font-size: 7.5px; color: var(--dw-ink-faint); }
.dw-cal__foot { margin-top: 8px; font-size: 9px; color: var(--dw-ink-faint); }

/* 当天 / 表单弹层：Coral 棉纸 */
.dw-booking-form .dw-field__label {
  display: block;
  margin-bottom: 5px;
  font-family: var(--dw-font-body);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--dw-ink-faint);
}
.dw-booking-form .dw-field { margin-bottom: 13px; }
.dw-booking-form .dw-time-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.dw-booking-form .dw-input { min-height: 42px; font-size: 13px; }
.dw-booking-form .dw-textarea { min-height: 104px; font-size: 13px; line-height: 1.5; }
.dw-booking-form .dw-warn {
  margin: 2px 0 13px;
  padding: 8px 10px;
  border: 0.5px solid rgba(141, 122, 98, 0.32);
  border-radius: 2px;
  background: rgba(141, 122, 98, 0.08);
  font-size: 11px;
  line-height: 1.55;
  color: var(--dw-ink-soft);
}
.dw-booklist {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 14px;
  max-height: min(54vh, 430px);
  overflow-y: auto;
  padding-right: 2px;
  scrollbar-width: thin;
}
.dw-bookrow {
  padding: 10px 11px;
  border: 0.5px solid rgba(64, 46, 37, 0.18);
  border-left: 2px solid var(--dw-ink);
  border-radius: 2px;
  background-color: var(--dw-cotton);
  background-image: var(--dw-cotton-tex);
  box-shadow: inset 0 1px 0 rgba(255, 255, 251, 0.8), 4px 3px 7px -5px rgba(64, 46, 37, 0.22);
}
.dw-bookrow.is-conflict { border-left-color: var(--dw-amber); background-color: #fbf5ec; }
.dw-bookrow__head { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dw-bookrow__time {
  font-family: var(--dw-font-mono);
  font-size: 11.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--dw-print);
}
.dw-bookrow__who { font-size: 10px; color: var(--dw-ink-faint); }
.dw-bookrow__mine {
  padding: 1px 5px;
  border: 0.5px solid rgba(64, 46, 37, 0.22);
  border-radius: 2px;
  font-family: var(--dw-font-body);
  font-size: 9px;
  color: var(--dw-ink-faint);
}
.dw-bookrow__badge {
  padding: 1px 5px;
  border: 0.5px solid rgba(141, 122, 98, 0.32);
  border-radius: 2px;
  background: rgba(141, 122, 98, 0.10);
  font-size: 9px;
  color: var(--dw-ink-soft);
}
.dw-bookrow__text {
  margin-top: 6px;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--dw-print);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dw-bookrow__foot { display: flex; align-items: center; gap: 8px; margin-top: 7px; }
@media (max-width: 700px) {
  .dw-cal__cell { min-height: 50px; padding: 3px; }
  .dw-booking-form .dw-time-row { grid-template-columns: 1fr 1fr; gap: 7px; }
}


/* 右栏：信箱与日历叠成一个 stack，日历弹层固定在视口 */
.dw-stack {
  display: flex;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
}
.dw-section--calendar .dw-scrim {
  position: fixed;
  z-index: 19;
}
.dw-section--calendar .dw-card--sheet {
  position: fixed;
  z-index: 20;
}
@container (min-width: 760px) {
  .dw-stack--echo { grid-area: echo; align-self: start; }
}
/* 待办：拖动排序 + 右键隐藏（Coral 纸面弹层） */
.dw-todo { position: relative; }
.dw-todo.is-draggable { cursor: grab; }
.dw-todo.is-dragging { opacity: 0.45; }
.dw-todo.is-drop-target { box-shadow: inset 0 2px 0 var(--dw-red); }
.dw-todo__grip { margin-left: auto; color: var(--dw-ink-faint); font-size: 12px; letter-spacing: -1px; cursor: grab; user-select: none; }
.dw-menu {
  position: absolute;
  z-index: 6;
  top: calc(100% - 6px);
  right: 4px;
  display: flex;
  flex-direction: column;
  min-width: 104px;
  padding: 5px;
  background: var(--dw-paper-warm);
  border: 1px solid rgba(64, 46, 37, 0.22);
  border-radius: 10px;
  box-shadow: 0 18px 34px -20px rgba(64, 46, 37, 0.55);
}
.dw-menu__item {
  padding: 7px 10px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dw-ink);
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}
.dw-menu__item:hover { background: rgba(64, 46, 37, 0.07); }
.dw-todos__foot { display: flex; justify-content: flex-end; margin-top: 10px; }
.dw-todos__empty { margin-top: 6px; font-size: 11px; color: var(--dw-ink-faint); }


/* ============================================================
   DUSK RE-APPLY：把暗色层放回最上层（用户要求黑底风格）
   这一层必须在 Coral 之后，才能盖住浅色主题
   ============================================================ */
/* ============================================================
   DUSK 主题覆盖层（上一版，保留在 Coral 层之下）
   暗石板 / 烟熏玻璃 / bone 井 / 长春花蓝 + 杏色双信号
   ============================================================ */
.dw-root {
  --dw-paper: #14141c;
  --dw-paper-deep: #1b1b24;
  --dw-paper-warm: #201f2a;
  --dw-card: #24232f;
  --dw-ink: #f4f2ee;
  --dw-ink-soft: #d5d4e0;
  --dw-ink-faint: #a5a4b6;
  --dw-rule: rgba(255, 255, 255, 0.12);
  --dw-rule-soft: rgba(255, 255, 255, 0.07);
  --dw-red: #b9b8ff;
  --dw-red-deep: #d3d2ff;
  --dw-red-wash: rgba(185, 184, 255, 0.13);
  --dw-amber: #ffd2a1;
  --dw-amber-deep: #ffdfba;
  --dw-amber-wash: rgba(255, 210, 161, 0.13);
  --dw-blue: #b9b8ff;
  --dw-blue-deep: #d5d4e0;
  --dw-green: #b9b8ff;
  --dw-green-deep: #d3d2ff;
  --dw-kraft: #f3f0ea;
  --dw-kraft-deep: #e8e4dc;
  --dw-sticky-1: #24232f;
  --dw-sticky-2: #24232f;
  --dw-sticky-3: #24232f;
  --dw-sticky-4: #24232f;
  --dw-sticky-5: #24232f;
  --dw-font-display: "Wix Madefor Display", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, sans-serif;
  --dw-font-body: "Wix Madefor Text", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, -apple-system, "Segoe UI", sans-serif;
  --dw-font-label: "Wix Madefor Text", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif;
  --dw-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --dw-shadow-note: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 24px 42px -30px rgba(0, 0, 0, 0.85);
  --dw-shadow-lift: 0 1px 0 rgba(255, 255, 255, 0.07) inset, 0 34px 56px -34px rgba(0, 0, 0, 0.9);
  --dw-well: #f3f0ea;
  --dw-well-2: #e8e4dc;
  --dw-well-ink: #1b1b24;
  --dw-well-muted: #5b5967;
  --dw-well-rule: #d6d1c8;
  --dw-card-light: #fbfaf7;
  --dw-glass: rgba(24, 24, 34, 0.66);
  --dw-glass-hi: inset 0 1px 0 rgba(255, 255, 255, 0.10), inset 0 0 0 1px rgba(255, 255, 255, 0.055);
  background-color: var(--dw-paper);
  background-image:
    radial-gradient(72% 46% at 10% -10%, rgba(185, 184, 255, 0.16), transparent 62%),
    radial-gradient(52% 34% at 96% -8%, rgba(255, 210, 161, 0.10), transparent 58%),
    linear-gradient(180deg, #1c1b26 0%, var(--dw-paper) 44%, #101017 100%);
  color: var(--dw-ink);
  color-scheme: dark;
  font-family: var(--dw-font-body);
  font-size: 13px;
  line-height: 1.6;
}
.dw-root::before { display: none; }
.dw-root :focus-visible { outline: 2px solid var(--dw-red); outline-offset: 2px; }
.dw-root ::selection { background: rgba(185, 184, 255, 0.26); color: var(--dw-ink); }

/* 顶栏 */
.dw-head {
  align-items: center;
  padding: 20px clamp(18px, 2.4cqw, 30px) 12px;
  border-bottom: 1px solid var(--dw-rule-soft);
}
.dw-brand { align-items: center; gap: 11px; }
.dw-pin {
  width: 10px;
  height: 10px;
  margin-top: 0;
  border-radius: 50%;
  background: var(--dw-red);
  box-shadow: 0 0 0 4px rgba(185, 184, 255, 0.12);
  transform: none;
}
.dw-brand h1 {
  font-family: var(--dw-font-display);
  font-size: clamp(26px, 2.9cqw, 36px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--dw-ink);
}
.dw-brand__ver {
  margin-left: 8px;
  font-family: var(--dw-font-body);
  font-size: 10px;
  letter-spacing: 0.02em;
  color: var(--dw-ink-faint);
}
.dw-head-right {
  flex-direction: row;
  align-items: center;
  gap: 14px;
}
.dw-date { display: none; }
.dw-head-actions { gap: 8px; align-items: center; }
.dw-presence { gap: 3px; }
.dw-presence .dw-face { width: 24px; height: 24px; font-size: 11px; border-color: rgba(255, 255, 255, 0.16); background: #262532; }
.dw-presence .dw-face.is-online::after { background: var(--dw-red); box-shadow: 0 0 0 2px var(--dw-paper); }
.dw-people-count { display: none; }

/* 按钮 */
.dw-btn,
.dw-btn--ink {
  min-height: 34px;
  padding: 0 14px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.045);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.dw-btn:hover,
.dw-btn--ink:hover {
  background: rgba(255, 255, 255, 0.085);
  color: var(--dw-ink);
  transform: none;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.dw-btn--primary {
  border-color: transparent;
  background: var(--dw-red);
  color: #19172a;
  font-weight: 600;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
}
.dw-btn--primary:hover { background: #cbc9ff; color: #19172a; }
.dw-btn--quiet { background: transparent; border-color: transparent; color: var(--dw-ink-faint); }
.dw-btn--quiet:hover { background: rgba(255, 255, 255, 0.055); color: var(--dw-ink); }
.dw-btn--small { min-height: 30px; padding: 0 11px; font-size: 11.5px; }
.dw-kbd, .dw-fab__kbd { display: none; }

/* 滚动与产品表面 */
.dw-scroll {
  padding: 12px clamp(16px, 2.4cqw, 28px) 34px;
  scrollbar-color: #393848 transparent;
}
.dw-scroll::-webkit-scrollbar-thumb { background: #393848; border-radius: 99px; }
.dw-grid {
  gap: 26px;
  padding: clamp(16px, 2.1cqw, 26px);
  background: var(--dw-glass);
  border: 1px solid rgba(255, 255, 255, 0.075);
  border-radius: 18px;
  box-shadow: var(--dw-glass-hi), 0 44px 90px -52px rgba(0, 0, 0, 0.9);
  -webkit-backdrop-filter: blur(22px) saturate(1.25);
  backdrop-filter: blur(22px) saturate(1.25);
}
.dw-section { min-width: 0; }
.dw-section__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 10px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-section__head h2 {
  font-family: var(--dw-font-body);
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--dw-ink-faint);
}
.dw-tools { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.dw-section__label, .dw-section__title, .dw-section__hint { display: none; }

/* 灵感便签 */
.dw-notes { column-gap: 12px; }
.dw-note {
  padding: 14px 15px;
  background: rgba(255, 255, 255, 0.042);
  background-image: none;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 14px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045);
  transform: none !important;
  transition: background-color 0.2s var(--dw-ease), border-color 0.2s var(--dw-ease);
}
.dw-note:hover {
  background: rgba(255, 255, 255, 0.062);
  border-color: rgba(255, 255, 255, 0.11);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.055);
  transform: none;
}
.dw-note::before, .dw-note::after, .dw-note__tape, .dw-pin-note { display: none; }
.dw-note__top { font-size: 10.5px; color: var(--dw-ink-faint); gap: 5px; }
.dw-note__top .dw-face-mini { width: 18px; height: 18px; font-size: 9px; }
.dw-note__text { margin: 10px 0 12px; font-size: 13.5px; line-height: 1.68; color: var(--dw-ink); }
.dw-note__time { color: var(--dw-ink-faint); }
.dw-note__foot { border-top-color: var(--dw-rule-soft); padding-top: 9px; }
.dw-note__expand { color: var(--dw-ink-faint); font-size: 11px; }
.dw-note__expand:hover { color: var(--dw-ink); }
.dw-note.is-open { background: rgba(255, 255, 255, 0.058); }
.dw-note.is-pinned { border-color: rgba(185, 184, 255, 0.34); }
.dw-react {
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--dw-ink-faint);
  padding: 3px 8px;
  gap: 5px;
  font-size: 10.5px;
}
.dw-react:hover { background: rgba(255, 255, 255, 0.075); color: var(--dw-ink); }
.dw-react.is-mine { border-color: rgba(185, 184, 255, 0.45); background: rgba(185, 184, 255, 0.13); color: var(--dw-red-deep); }
.dw-react__label { display: none; }
.dw-chip { background: rgba(255, 255, 255, 0.06); color: var(--dw-ink-faint); border-color: rgba(255, 255, 255, 0.08); }
.dw-actions { border-top-color: var(--dw-rule-soft); }
.dw-linkbtn { color: var(--dw-ink-faint); }
.dw-linkbtn:hover { color: var(--dw-ink); }

/* 待办：行式列表 */
.dw-cards { gap: 0; }
.dw-todo {
  padding: 13px 2px;
  background: transparent;
  background-image: none;
  border: 0;
  border-bottom: 1px solid var(--dw-rule-soft);
  border-radius: 0;
  box-shadow: none;
  cursor: default;
}
.dw-todo:last-child { border-bottom: 0; }
.dw-todo:hover { background: rgba(255, 255, 255, 0.025); box-shadow: none; transform: none; }
.dw-todo::before { display: none; }
.dw-todo.is-done { opacity: 0.62; }
.dw-todo__top { color: var(--dw-ink-faint); font-size: 10.5px; gap: 5px; }
.dw-todo__top .dw-face-mini { width: 18px; height: 18px; font-size: 9px; }
.dw-todo__text { margin: 8px 0 9px; font-size: 13px; line-height: 1.68; color: var(--dw-ink); }
.dw-todo__line.is-done .dw-todo__line-text { color: var(--dw-ink-soft); text-decoration-color: rgba(185, 184, 255, 0.65); }
.dw-todo__foot { border-top-color: transparent; padding-top: 2px; opacity: 0.75; }
.dw-todo:hover .dw-todo__foot, .dw-todo:focus-within .dw-todo__foot { opacity: 1; }
.dw-todo__status { border-color: rgba(255, 255, 255, 0.22); background: transparent; color: var(--dw-ink-faint); }
.dw-todo__status:hover { border-color: rgba(255, 255, 255, 0.45); }
.dw-todo__status.is-doing { color: #2a2418; border-color: var(--dw-amber); background: var(--dw-amber); }
.dw-todo__status.is-done { color: #19172a; border-color: var(--dw-red); background: var(--dw-red); }
.dw-todo__line .dw-todo__status { width: 17px; height: 17px; font-size: 10px; }

/* 匿名信箱：bone well */
.dw-mailbox {
  padding: 14px;
  background-color: var(--dw-well);
  background-image: none;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 18px;
  box-shadow: 0 30px 70px -46px rgba(0, 0, 0, 0.95);
  color: var(--dw-well-ink);
}
.dw-slot { display: none; }
.dw-letters { gap: 8px; }
.dw-letter {
  background: var(--dw-card-light);
  background-image: none;
  border: 1px solid var(--dw-well-rule);
  border-radius: 12px;
  padding: 13px 14px;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.03);
  color: var(--dw-well-ink);
}
.dw-letter::before, .dw-letter::after, .dw-letter__flap, .dw-letter__seal { display: none; }
.dw-letter:hover { transform: none; box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04); }
.dw-letter.is-open { background: #ffffff; }
.dw-letter__head { color: var(--dw-well-muted); font-size: 10px; }
.dw-letter__text { color: var(--dw-well-ink); font-size: 12.5px; line-height: 1.7; }
.dw-letter__foot { border-top: 1px solid var(--dw-well-rule); padding-top: 8px; }
.dw-letter__foot .dw-react { border-color: var(--dw-well-rule); background: var(--dw-well-2); color: var(--dw-well-muted); }
.dw-letter__foot .dw-react:hover { background: #e0dbd1; color: var(--dw-well-ink); }
.dw-letter__foot .dw-react.is-mine { border-color: rgba(120, 116, 200, 0.5); background: rgba(185, 184, 255, 0.3); color: #2b2854; }
.dw-letter__foot .dw-linkbtn { color: var(--dw-well-muted); }
.dw-letter__foot .dw-linkbtn:hover { color: var(--dw-well-ink); }
.dw-letter__stamp-line { color: var(--dw-well-muted); border-top-color: var(--dw-well-rule); }
.dw-mood { border-radius: 999px; border: 1px solid transparent; background: var(--dw-well-2); color: var(--dw-well-muted); font-size: 9.5px; }
.dw-mood--casual, .dw-mood--suggest, .dw-mood--worry, .dw-mood--vent { background: var(--dw-well-2); color: var(--dw-well-muted); }
.dw-mailbox .dw-empty strong { color: var(--dw-well-ink); }
.dw-mailbox .dw-empty .dw-btn { background: transparent; border-color: var(--dw-well-rule); color: var(--dw-well-muted); }
.dw-mailbox .dw-empty .dw-btn--primary { background: var(--dw-red); border-color: transparent; color: #19172a; }
.dw-mailbox .dw-hint, .dw-mailbox .dw-empty p { color: var(--dw-well-muted); }

/* 团队脉搏 */
.dw-pulse {
  padding: 16px 2px 2px;
  background: transparent;
  background-image: none;
  border: 0;
  border-top: 1px solid var(--dw-rule);
  border-radius: 0;
  box-shadow: none;
  gap: 6px 26px;
}
.dw-pulse__head { color: var(--dw-ink-faint); font-size: 11px; font-weight: 500; letter-spacing: 0; }
.dw-legend { color: var(--dw-ink-faint); font-size: 9.5px; }
.dw-dot--idea { background: var(--dw-red); }
.dw-dot--todo { background: rgba(185, 184, 255, 0.45); }
.dw-dot--opinion { background: var(--dw-amber); }
.dw-dot--online { background: var(--dw-red); }
.dw-week-wrap { border-right: 1px solid var(--dw-rule); padding-right: 20px; }
.dw-week { border-bottom: 1px solid var(--dw-rule); }
.dw-week__bar { border-radius: 4px 4px 2px 2px; opacity: 0.9; }
.dw-week__bar--ideas { background: var(--dw-red); }
.dw-week__bar--todos { background: rgba(185, 184, 255, 0.42); }
.dw-week__bar--opinions { background: var(--dw-amber); }
.dw-week__label { color: var(--dw-ink-faint); font-size: 8.5px; }
.dw-stats > div:nth-child(2) { border-top-color: var(--dw-rule); }
.dw-stat__label { color: var(--dw-ink-faint); font-size: 10px; letter-spacing: 0.02em; }
.dw-stat__value { font-family: var(--dw-font-display); font-weight: 500; color: var(--dw-ink); letter-spacing: -0.02em; }
.dw-stat__unit { color: var(--dw-ink-faint); }
.dw-ring { background: conic-gradient(var(--dw-red) var(--dw-ratio), rgba(255, 255, 255, 0.09) 0); }
.dw-ring::before { background: var(--dw-paper); }
.dw-ring__label { color: var(--dw-ink); }
.dw-meter { color: var(--dw-ink-faint); }
.dw-members-wrap { border-left-color: var(--dw-rule); }
.dw-member { color: var(--dw-ink-faint); }
.dw-member__name { color: var(--dw-ink-soft); }
.dw-member__bar { background: rgba(255, 255, 255, 0.09); }
.dw-member__bar i { background: var(--dw-red); }
.dw-member__count { color: var(--dw-ink-faint); }

/* 浮起主按钮 */
.dw-fab {
  right: 24px;
  bottom: 24px;
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  background: var(--dw-red);
  color: #19172a;
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 600;
  border: 1px solid transparent;
  box-shadow: 0 18px 32px -18px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
.dw-fab:hover { background: #cbc9ff; transform: translateY(-1px); }
.dw-fab__plus { font-size: 15px; line-height: 1; }

/* 更新条与离线提示 */
.dw-update {
  margin-bottom: 12px;
  border: 1px solid rgba(185, 184, 255, 0.24);
  border-radius: 12px;
  background: rgba(185, 184, 255, 0.09);
  color: var(--dw-ink-soft);
  font-size: 11.5px;
}
.dw-update__msg { color: var(--dw-ink-faint); }
.dw-banner {
  border: 1px solid rgba(255, 210, 161, 0.28);
  border-radius: 12px;
  background: rgba(255, 210, 161, 0.09);
  color: var(--dw-amber);
  font-size: 11px;
}
.dw-loading { color: var(--dw-ink-faint); }
.dw-loading__dot { background: var(--dw-red); }

/* 模态 / 合成器 / 名片 */
.dw-scrim { background: rgba(6, 6, 12, 0.62); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.dw-card {
  background: var(--dw-glass);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 18px;
  box-shadow: var(--dw-glass-hi), 0 44px 90px -44px rgba(0, 0, 0, 0.95);
  -webkit-backdrop-filter: blur(26px) saturate(1.3);
  backdrop-filter: blur(26px) saturate(1.3);
  color: var(--dw-ink);
}
.dw-card::before, .dw-card--sheet::before { display: none; }
.dw-card__kicker, .dw-card__desc { display: none; }
.dw-card__title { font-family: var(--dw-font-display); font-weight: 500; letter-spacing: -0.02em; color: var(--dw-ink); }
.dw-close {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: transparent;
  color: var(--dw-ink-faint);
}
.dw-close:hover { background: rgba(255, 255, 255, 0.07); color: var(--dw-ink); }
.dw-tabs {
  display: flex;
  gap: 20px;
  border-bottom: 1px solid var(--dw-rule);
  padding: 0;
  margin: 14px 0 16px;
  background: transparent;
  border-radius: 0;
}
.dw-tab {
  position: relative;
  padding: 8px 0 10px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--dw-ink-faint);
  font-size: 12px;
  font-weight: 500;
}
.dw-tab.is-active { color: var(--dw-ink); background: transparent; box-shadow: none; }
.dw-tab.is-active::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dw-red);
  transform: translateX(-50%);
}
.dw-tab__num { display: none; }
.dw-field { gap: 7px; }
.dw-field__label { display: none; }
.dw-input, .dw-textarea {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  color: var(--dw-ink);
  caret-color: var(--dw-red);
}
.dw-input::placeholder, .dw-textarea::placeholder { color: var(--dw-ink-faint); }
.dw-input:focus, .dw-textarea:focus { border-color: rgba(185, 184, 255, 0.55); box-shadow: 0 0 0 3px rgba(185, 184, 255, 0.10); background: rgba(255, 255, 255, 0.07); outline: none; }
.dw-counter, .dw-anon-note, .dw-hint { display: none; }
.dw-form-foot { border-top: 1px solid var(--dw-rule-soft); }
.dw-moods { gap: 7px; }
.dw-mood-btn {
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--dw-ink-faint);
  font-size: 11px;
}
.dw-mood-btn.is-active { border-color: rgba(185, 184, 255, 0.45); background: rgba(185, 184, 255, 0.14); color: var(--dw-red-deep); }
.dw-emoji {
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.035);
}
.dw-emoji.is-active { border-color: var(--dw-red); background: rgba(185, 184, 255, 0.14); }
.dw-error { color: var(--dw-amber); background: rgba(255, 210, 161, 0.09); border: 1px solid rgba(255, 210, 161, 0.22); border-radius: 10px; padding: 7px 9px; }
.dw-empty strong { color: var(--dw-ink-soft); font-weight: 500; }
.dw-empty p { display: none; }
.dw-empty__actions { margin-top: 10px; }

/* Toast */
.dw-toast {
  background: rgba(32, 31, 42, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 999px;
  color: var(--dw-ink-soft);
  box-shadow: 0 24px 48px -30px rgba(0, 0, 0, 0.9);
}
.dw-toast__action { color: var(--dw-red-deep); }

/* 晨报 */
.dw-paper {
  background: var(--dw-glass);
  background-image: none;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  box-shadow: var(--dw-glass-hi), 0 44px 90px -48px rgba(0, 0, 0, 0.95);
  color: var(--dw-ink);
  -webkit-backdrop-filter: blur(24px) saturate(1.2);
  backdrop-filter: blur(24px) saturate(1.2);
}
.dw-paper__kicker, .dw-paper__meta { color: var(--dw-ink-faint); }
.dw-paper__title { font-family: var(--dw-font-display); font-weight: 500; letter-spacing: -0.02em; color: var(--dw-ink); }
.dw-paper__label { color: var(--dw-ink-faint); font-size: 10px; letter-spacing: 0.02em; }
.dw-paper__label::after { background: var(--dw-rule); }
.dw-paper__headline { color: var(--dw-ink); }
.dw-paper__byline, .dw-paper__empty { color: var(--dw-ink-faint); }
.dw-paper__row { border-top-color: var(--dw-rule-soft); color: var(--dw-ink-soft); }
.dw-paper__row .dw-who { color: var(--dw-ink-faint); }
.dw-paper__stat b { color: var(--dw-ink); }
.dw-paper__stat span { color: var(--dw-ink-faint); }
.dw-paper__cols { border-color: var(--dw-rule); }
.dw-week-wrap .dw-paper__row, .dw-members-wrap .dw-paper__row { border-color: var(--dw-rule-soft); }
.dw-paper__foot { border-top-color: var(--dw-rule); }

/* 杂项 */
.dw-legend i.dw-dot { margin-right: 3px; }
.dw-note.is-done .dw-note__text { text-decoration: none; }
.dw-legend span { color: var(--dw-ink-faint); }
.dw-chip--demo { background: rgba(255, 210, 161, 0.12); color: var(--dw-amber); border-color: rgba(255, 210, 161, 0.24); }
.dw-mood--suggest { border-color: rgba(255, 210, 161, 0.3); }
.dw-btn__label { white-space: nowrap; }


/* Dusk refinements（历史层，Coral 覆盖） */
.dw-root {
  background-image:
    radial-gradient(78% 52% at 8% -14%, rgba(185, 184, 255, 0.22), transparent 64%),
    radial-gradient(58% 40% at 98% -12%, rgba(255, 210, 161, 0.16), transparent 58%),
    linear-gradient(180deg, #1e1d29 0%, var(--dw-paper) 42%, #0e0e15 100%);
}
.dw-todo__foot {
  opacity: 0;
  transition: opacity 0.16s var(--dw-ease);
}
.dw-todo:hover .dw-todo__foot,
.dw-todo:focus-within .dw-todo__foot { opacity: 1; }
@media (hover: none) {
  .dw-todo__foot { opacity: 0.8; }
}
.dw-note__expand {
  padding: 1px 6px;
  font-size: 16px;
  line-height: 1;
  text-decoration: none;
}
.dw-letter__foot .dw-linkbtn {
  font-size: 15px;
  line-height: 1;
  text-decoration: none;
}
.dw-form-foot { justify-content: flex-end; }
.dw-morning { background: rgba(6, 6, 12, 0.66); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.dw-morning__bar .dw-btn {
  min-height: 32px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.045);
  color: var(--dw-ink-soft);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.dw-morning__bar .dw-btn:hover { background: rgba(255, 255, 255, 0.09); color: var(--dw-ink); }
.dw-morning__bar .dw-btn--primary { background: var(--dw-red); border-color: transparent; color: #19172a; }
.dw-morning__page { color: var(--dw-ink-faint); font-family: var(--dw-font-body); font-size: 11px; }
.dw-paper__title { font-size: clamp(32px, 4.6cqw, 52px); }
.dw-paper__meta { font-size: 10px; }


/* Dusk: slate below the light, no glow behind the glass（历史层） */
.dw-root {
  background-image: linear-gradient(180deg, #1b1b24 0%, #14141c 46%, #101017 100%);
}


/* 暗色层：Coral 给栏目留了浅色纸底，这里改回透明，暗色文字才看得见 */
.dw-section--ideas { background-color: transparent; }
.dw-section--echo { background-color: transparent; }

/* 待办：按行隐藏的右键菜单与隐藏列表 */
.dw-todo__line { position: relative; }
.dw-line-menu {
  position: absolute;
  z-index: 7;
  top: calc(100% - 2px);
  right: 2px;
  display: flex;
  flex-direction: column;
  min-width: 122px;
  padding: 5px;
  background: rgba(30, 29, 41, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  box-shadow: 0 18px 34px -20px rgba(0, 0, 0, 0.9);
}
.dw-line-menu .dw-menu__item { color: var(--dw-ink-soft); }
.dw-line-menu .dw-menu__item:hover { background: rgba(255, 255, 255, 0.08); color: var(--dw-ink); }
.dw-hidden-list { display: flex; flex-direction: column; gap: 6px; }
.dw-hidden-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--dw-rule);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
}
.dw-hidden-row__who { font-size: 10.5px; color: var(--dw-ink-faint); white-space: nowrap; }
.dw-hidden-row__text { flex: 1; min-width: 0; font-size: 12.5px; color: var(--dw-ink-soft); text-decoration: line-through; text-decoration-color: rgba(185, 184, 255, 0.5); overflow: hidden; text-overflow: ellipsis; }

/* 待办卡内行拖动 */
.dw-todo__line[draggable='true'] { cursor: grab; }
.dw-todo__line.is-dragging { opacity: 0.45; }
.dw-todo__line.is-drop-target { box-shadow: inset 0 2px 0 var(--dw-red); }

/* 每张卡名字后面的「显示隐藏」 */
.dw-todo__hidden-toggle {
  padding: 1px 7px;
  border: 1px solid var(--dw-rule);
  border-radius: 999px;
  background: transparent;
  color: var(--dw-ink-faint);
  font-size: 9.5px;
  line-height: 1.5;
  cursor: pointer;
}
.dw-todo__hidden-toggle:hover { color: var(--dw-ink); border-color: var(--dw-ink-faint); }
.dw-todo__hidden-toggle.is-open { color: var(--dw-red-deep); border-color: rgba(185, 184, 255, 0.5); background: rgba(185, 184, 255, 0.12); }
.dw-todo .dw-hidden-list { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--dw-rule); }

/* ============================================================
   HUM：剪纸质、Chillax、梨黄主操作 / 蓝链接 / 珊瑚单点 / 薄荷成长
   ============================================================ */
@font-face { font-family: 'Chillax'; font-style: normal; font-weight: 500; font-display: swap; src: url(data:font/woff2;base64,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) format('woff2'); }
@font-face { font-family: 'Chillax'; font-style: normal; font-weight: 600; font-display: swap; src: url(data:font/woff2;base64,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) format('woff2'); }

.dw-root {
  --dw-paper: #f7f5ec;
  --dw-paper-2: #f7f5ec;
  --dw-paper-3: #e6e1d1;
  --dw-paper-deep: #f0ede0;
  --dw-paper-warm: #fcfbf6;
  --dw-card: #fcfbf6;
  --dw-ink: #12161c;
  --dw-ink-soft: #272c32;
  --dw-ink-faint: #565b63;
  --dw-rule: #d7d4c9;
  --dw-rule-soft: rgba(18, 22, 28, 0.12);
  --dw-red: #f7d21a;
  --dw-red-deep: #c9a000;
  --dw-red-wash: rgba(247, 210, 26, 0.22);
  --dw-amber: #d9ac69;
  --dw-amber-deep: #ae7d52;
  --dw-amber-wash: rgba(217, 172, 105, 0.20);
  --dw-blue: #0064bf;
  --dw-blue-deep: #004f99;
  --dw-green: #70e093;
  --dw-green-deep: #00713e;
  --dw-kraft: #ae7d52;
  --dw-kraft-deep: #8d603b;
  --dw-sticky-1: #fcfbf6;
  --dw-sticky-2: #fcfbf6;
  --dw-sticky-3: #fcfbf6;
  --dw-sticky-4: #fcfbf6;
  --dw-sticky-5: #fcfbf6;
  --dw-font-display: "Chillax", ui-rounded, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif;
  --dw-font-body: "Chillax", ui-rounded, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif;
  --dw-font-label: "Chillax", ui-rounded, "PingFang SC", "Hiragino Sans GB", sans-serif;
  --dw-font-mono: "Chillax", ui-rounded, "PingFang SC", "Hiragino Sans GB", sans-serif;
  --dw-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dw-well: #fcfbf6;
  --dw-well-2: #f0ede0;
  --dw-well-ink: #12161c;
  --dw-well-muted: #565b63;
  --dw-well-rule: #d7d4c9;
  --dw-card-light: #fcfbf6;
  --dw-desk: #f7f5ec;
  --dw-cotton: #fcfbf6;
  --dw-cotton-env: #fcfbf6;
  --dw-board: #12161c;
  --dw-board-type: #fcfbf6;
  --dw-paid: #ff5e63;
  --dw-paid-deep: #d94047;
  --dw-print: #12161c;
  --dw-edge: #d2c6aa;
  --dw-fringe: #fefcf8;
  --dw-coral: #ff5e63;
  --dw-mint: #70e093;
  --dw-mint-deep: #00713e;
  --dw-sugar: #c6dfef;
  --dw-hum-grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.055'/%3E%3C/svg%3E");
  --dw-hum-fibre: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)' opacity='0.05'/%3E%3C/svg%3E");
  --dw-hum-shadow: drop-shadow(0 0 0.5px rgba(18, 22, 28, 0.28)) drop-shadow(1.5px 2.5px 1.2px rgba(18, 22, 28, 0.10)) drop-shadow(7px 15px 18px rgba(18, 22, 28, 0.12));
  color-scheme: light;
  background-color: var(--dw-paper);
  background-image:
    radial-gradient(95% 100% at 0% 0%, rgba(255, 255, 255, 0.6), transparent 58%),
    var(--dw-hum-fibre),
    var(--dw-hum-grain);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.dw-root::before { display: none !important; }
.dw-root :focus-visible { outline: 3px solid var(--dw-blue); outline-offset: 3px; }
.dw-root ::selection { background: #f7d21a; color: var(--dw-ink); }

/* 剪纸质：圆 corners + 上下撕边 + 纸纤维 */
.dw-section,
.dw-note,
.dw-mailbox,
.dw-pulse,
.dw-card,
.dw-paper,
.dw-bookrow,
.dw-letter {
  position: relative;
}
.dw-section::before,
.dw-section::after,
.dw-note::after,
.dw-mailbox::before,
.dw-mailbox::after,
.dw-pulse::before,
.dw-pulse::after,
.dw-paper::before,
.dw-paper::after,
.dw-bookrow::before,
.dw-bookrow::after,
.dw-letter::after {
  content: "";
  position: absolute;
  left: 1.6%;
  right: 1.6%;
  height: 9px;
  z-index: 2;
  pointer-events: none;
  background-color: var(--dw-fringe);
  background-image: var(--dw-hum-grain);
  clip-path: polygon(0 0, 100% 0, 100% 26%, 97% 48%, 93% 22%, 88% 56%, 83% 28%, 77% 53%, 72% 20%, 67% 57%, 61% 29%, 55% 52%, 49% 18%, 43% 57%, 37% 25%, 31% 52%, 26% 21%, 20% 56%, 15% 27%, 9% 51%, 4% 23%, 0 45%);
  filter: drop-shadow(0 3px 2px rgba(18, 22, 28, 0.12));
}
.dw-section::before,
.dw-mailbox::before,
.dw-pulse::before,
.dw-paper::before,
.dw-bookrow::before { top: -6px; transform: scaleY(-1); }
.dw-section::after,
.dw-mailbox::after,
.dw-pulse::after,
.dw-paper::after,
.dw-bookrow::after,
.dw-letter::after { bottom: -6px; }
.dw-note::after { height: 6px; bottom: -4px; left: 3%; right: 3%; }

/* 顶部撕纸条 */
.dw-head {
  position: relative;
  z-index: 2;
  align-items: center;
  padding: 22px clamp(20px, 2.6cqw, 34px) 15px;
  border: 0;
  background-color: var(--dw-paper-deep);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  filter: var(--dw-hum-shadow);
  -webkit-app-region: drag;
  user-select: none;
}
.dw-head::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -7px;
  height: 10px;
  z-index: 3;
  pointer-events: none;
  background-color: var(--dw-fringe);
  background-image: var(--dw-hum-grain);
  clip-path: polygon(0 0, 100% 0, 100% 32%, 96% 58%, 91% 24%, 86% 62%, 80% 30%, 75% 57%, 69% 22%, 63% 61%, 57% 30%, 51% 58%, 45% 22%, 39% 62%, 33% 28%, 27% 56%, 21% 25%, 15% 61%, 9% 30%, 4% 57%, 0 26%);
  filter: drop-shadow(0 3px 2px rgba(18, 22, 28, 0.14));
}
.dw-brand { align-items: center; gap: 11px; }
.dw-pin {
  width: 22px;
  height: 22px;
  margin-top: 0;
  border-radius: 46% 54% 43% 57%;
  background: var(--dw-red);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.45), 0 3px 0 var(--dw-red-deep);
  transform: rotate(-8deg);
}
.dw-brand h1 {
  font-family: var(--dw-font-display);
  font-size: clamp(28px, 3.1cqw, 38px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: var(--dw-ink);
}
.dw-brand__ver {
  margin-left: 9px;
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--dw-ink-faint);
}
.dw-head-right { flex-direction: row; align-items: center; gap: 12px; }
.dw-head-actions { gap: 9px; align-items: center; }
.dw-presence { gap: 4px; }
.dw-presence .dw-face {
  width: 30px;
  height: 30px;
  font-size: 14px;
  border: 2px solid var(--dw-fringe);
  background: var(--dw-card);
  box-shadow: 0 3px 0 rgba(18, 22, 28, 0.16);
}
.dw-people-count { display: none; }

/* 卡纸控件 */
.dw-btn,
.dw-btn--ink {
  --hum-edge: 5px;
  --hum-edge-color: var(--dw-edge);
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 16px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 var(--hum-edge) 0 var(--hum-edge-color), 2px calc(var(--hum-edge) + 5px) 10px -4px rgba(18, 22, 28, 0.25);
  transition: translate 0.14s var(--dw-ease), box-shadow 0.14s var(--dw-ease), background-color 0.14s var(--dw-ease);
  white-space: nowrap;
}
.dw-btn:hover,
.dw-btn--ink:hover {
  --hum-edge: 7px;
  translate: 0 -2px;
  color: var(--dw-ink);
}
.dw-btn:active,
.dw-btn--ink:active {
  --hum-edge: 1px;
  translate: 0 4px;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 1px 0 var(--hum-edge-color);
}
.dw-btn--primary {
  background-color: var(--dw-red);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  color: var(--dw-ink);
  --hum-edge-color: var(--dw-red-deep);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35), 0 var(--hum-edge) 0 var(--dw-red-deep), 2px calc(var(--hum-edge) + 5px) 12px -4px rgba(18, 22, 28, 0.28);
  transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
}
.dw-btn--quiet {
  --hum-edge: 0px;
  min-height: 36px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  background-image: none;
  color: var(--dw-blue);
  box-shadow: none;
  font-weight: 600;
}
.dw-btn--quiet:hover { background: rgba(0, 100, 191, 0.06); translate: 0 -1px; color: var(--dw-blue-deep); box-shadow: none; }
.dw-btn--quiet:active { translate: 0 1px; box-shadow: none; }
.dw-btn--small { --hum-edge: 4px; min-height: 36px; padding: 0 12px; border-radius: 14px; font-size: 14px; }
.dw-btn--small.dw-btn--quiet { --hum-edge: 0px; padding: 0 8px; font-size: 14px; }
.dw-btn:disabled { opacity: 0.55; translate: none; }

/* 滚动与工作台 */
.dw-scroll {
  padding: 20px clamp(16px, 2.6cqw, 30px) 36px;
  scrollbar-color: var(--dw-edge) transparent;
  position: relative;
  z-index: 1;
}
.dw-scroll::-webkit-scrollbar-thumb { background: var(--dw-edge); border-radius: 99px; }
.dw-grid { gap: 28px; padding: 0; background: transparent; box-shadow: none; border: 0; border-radius: 0; }
.dw-section { min-width: 0; }
.dw-section {
  padding: 24px 22px 20px;
  border-radius: 24px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(160deg, rgba(255,255,255,.25), transparent 55%);
  box-shadow: none;
  filter: var(--dw-hum-shadow);
}
.dw-section--ideas { background-color: var(--dw-paper-warm); }
.dw-section--todos { background-color: var(--dw-paper); }
.dw-section--echo { background-color: var(--dw-paper-deep); }
.dw-section--calendar { background-color: var(--dw-paper-warm); }
.dw-section--pulse { padding: 0; background: transparent; filter: none; }
.dw-section--pulse::before, .dw-section--pulse::after { display: none; }
.dw-section__head {
  align-items: center;
  padding: 0 2px 12px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--dw-rule);
}
.dw-section__head h2 {
  font-family: var(--dw-font-display);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--dw-ink);
}
.dw-tools { gap: 8px; }

/* 通用字体 */
.dw-note__text,
.dw-todo__text,
.dw-letter__text,
.dw-cal__month,
.dw-card__title,
.dw-paper__title { font-family: var(--dw-font-body); }
.dw-note__text { font-size: 16px; line-height: 1.5; letter-spacing: -0.01em; color: var(--dw-ink); }
.dw-note__top, .dw-todo__top { font-size: 12px; color: var(--dw-ink-faint); }
.dw-note__time { font-size: 11px; color: var(--dw-ink-faint); }

/* 便签：卡纸小片 */
.dw-notes { column-gap: 18px; }
.dw-note {
  padding: 20px 18px 18px;
  border: 0;
  border-radius: 16px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(160deg, rgba(255, 255, 255, 0.3), transparent 55%);
  box-shadow: none;
  filter: var(--dw-hum-shadow);
  rotate: calc(var(--dw-tilt, 0deg) * 0.42);
  translate: 0 0;
  transition: translate 0.18s var(--dw-ease), rotate 0.18s var(--dw-ease), filter 0.18s var(--dw-ease);
}
.dw-note:hover { rotate: 0deg; translate: 0 -4px; filter: var(--dw-hum-shadow); }
.dw-note::before { display: none !important; }
.dw-note.is-pinned { background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(180deg, rgba(247, 210, 26, 0.24), transparent 28%); }
.dw-pin-note { display: inline; font-size: 13px; opacity: 0.9; }
.dw-note__top { gap: 6px; font-weight: 500; }
.dw-note__top .dw-face-mini { width: 24px; height: 24px; font-size: 13px; filter: none; opacity: 1; }
.dw-note__text { margin: 12px 0 15px; font-size: 16px; line-height: 1.5; letter-spacing: -0.01em; color: var(--dw-ink); }
.dw-note__text.is-clamped { -webkit-line-clamp: 5; }
.dw-note__foot { border-top: 1px solid var(--dw-rule); padding-top: 12px; gap: 7px; }
.dw-note__expand {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--dw-card);
  color: var(--dw-blue);
  box-shadow: 0 3px 0 var(--dw-edge);
  font-size: 16px;
  font-weight: 600;
}
.dw-note__expand:hover { background: var(--dw-paper); translate: 0 -1px; }
.dw-chip {
  padding: 3px 9px;
  border: 0;
  border-radius: 999px;
  background: var(--dw-paper-deep);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 11px;
  font-weight: 500;
}
.dw-chip--demo { color: var(--dw-ink-soft); background: #f3dfb8; }
.dw-react {
  --hum-edge: 3px;
  min-height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 13px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 var(--hum-edge) 0 var(--dw-edge);
  transition: translate 0.12s var(--dw-ease), box-shadow 0.12s var(--dw-ease);
}
.dw-react:hover { translate: 0 -1px; }
.dw-react:active { --hum-edge: 1px; translate: 0 2px; box-shadow: inset 0 0 0 1px var(--dw-rule), 0 1px 0 var(--dw-edge); }
.dw-react.is-mine { background-color: var(--dw-ink); color: var(--dw-card); box-shadow: 0 3px 0 var(--dw-ink-soft); }
.dw-react__label { display: none; }
.dw-linkbtn {
  border: 0;
  background: transparent;
  padding: 2px;
  color: var(--dw-blue);
  font-family: var(--dw-font-body);
  font-size: 13px;
  font-weight: 600;
  text-decoration-color: transparent;
}
.dw-linkbtn:hover { color: var(--dw-blue-deep); text-decoration: underline; text-decoration-color: var(--dw-blue); }
.dw-linkbtn--danger { color: #b7353d; }
.dw-actions { border-top: 1px solid var(--dw-rule); }

/* 待办 */
.dw-cards { gap: 0; }
.dw-todo {
  padding: 18px 2px;
  border: 0;
  border-bottom: 1px solid var(--dw-rule);
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  cursor: default;
}
.dw-todo:last-child { border-bottom: 0; }
.dw-todo.is-draggable { cursor: grab; }
.dw-todo.is-dragging { opacity: 0.45; }
.dw-todo:hover { background: rgba(255, 255, 255, 0.25); }
.dw-todo__top { gap: 6px; font-size: 12px; color: var(--dw-ink-faint); flex-wrap: wrap; }
.dw-todo__top .dw-face-mini { width: 24px; height: 24px; font-size: 13px; filter: none; opacity: 1; }
.dw-todo__text { margin: 10px 0; font-size: 15.5px; line-height: 1.55; color: var(--dw-ink); }
.dw-todo__line { gap: 10px; }
.dw-todo__line + .dw-todo__line { margin-top: 4px; }
.dw-todo__line[draggable="true"] { cursor: grab; }
.dw-todo__line.is-dragging { opacity: 0.4; }
.dw-todo__line.is-done .dw-todo__line-text { color: var(--dw-ink-faint); text-decoration-color: var(--dw-mint-deep); }
.dw-root .dw-todo__status {
  width: 26px;
  height: 26px;
  border: 2px solid var(--dw-ink);
  border-radius: 50%;
  background: var(--dw-card);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  box-shadow: none;
  transition: translate 0.12s var(--dw-ease), background-color 0.12s var(--dw-ease);
}
.dw-root .dw-todo__status:hover { translate: 0 -1px; background: var(--dw-paper); }
.dw-todo__status.is-doing { background: var(--dw-red); border-color: var(--dw-red-deep); color: var(--dw-ink); }
.dw-todo__status.is-done { background: var(--dw-mint); border-color: var(--dw-mint-deep); color: var(--dw-mint-deep); }
.dw-todo__line .dw-todo__status { width: 26px; height: 26px; font-size: 14px; }
.dw-todo__foot { border-top: 0; padding-top: 8px; opacity: 0; transition: opacity 0.16s var(--dw-ease); gap: 7px; }
.dw-todo:hover .dw-todo__foot, .dw-todo:focus-within .dw-todo__foot { opacity: 1; }
@media (hover: none) { .dw-todo__foot { opacity: 0.85; } }
.dw-todo__grip { color: var(--dw-ink-faint); font-size: 17px; letter-spacing: -2px; cursor: grab; padding: 0 4px; }
.dw-todo__hidden-toggle {
  min-height: 24px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: var(--dw-paper-deep);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 11px;
  font-weight: 500;
}
.dw-todo__hidden-toggle:hover { background: #f3dfb8; color: var(--dw-ink); }
.dw-todo__hidden-toggle.is-open { background: var(--dw-ink); color: var(--dw-card); }
.dw-hidden-list { margin-top: 12px; padding: 12px; border: 0; border-radius: 14px; background: var(--dw-paper-deep); }
.dw-hidden-row { border-radius: 12px; background: var(--dw-card); padding: 8px 10px; }
.dw-hidden-row__who { font-size: 11px; color: var(--dw-ink-faint); }
.dw-hidden-row__text { font-size: 13px; color: var(--dw-ink-soft); text-decoration-color: var(--dw-mint-deep); }
.dw-line-menu { border-radius: 16px; background: var(--dw-card); background-image: var(--dw-hum-grain); box-shadow: 0 8px 0 -2px var(--dw-edge), 0 18px 28px -14px rgba(18, 22, 28, 0.35); border: 1px solid var(--dw-rule); }
.dw-menu__item { font-family: var(--dw-font-body); font-size: 14px; color: var(--dw-ink); border-radius: 10px; }
.dw-menu__item:hover { background: #f7d21a; }
.dw-todo.is-drop-target { background: rgba(247, 210, 26, 0.25); border-radius: 16px; }
.dw-todo__line.is-drop-target { background: rgba(247, 210, 26, 0.28); border-radius: 10px; }

/* 匿名信箱：唯一的珊瑚 loud field */
.dw-mailbox {
  padding: 18px;
  border: 0;
  border-radius: 24px;
  background-color: var(--dw-coral);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(180deg, rgba(255, 255, 255, 0.12), transparent 38%);
  color: var(--dw-ink);
  box-shadow: none;
  filter: var(--dw-hum-shadow);
}
.dw-slot { display: none; }
.dw-letters { gap: 12px; }
.dw-letter {
  padding: 15px 15px 13px;
  border: 0;
  border-radius: 16px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  color: var(--dw-ink);
  box-shadow: none;
  filter: drop-shadow(1px 2px 1px rgba(18, 22, 28, 0.12));
}
.dw-letter:hover { translate: 0 -2px; filter: drop-shadow(1px 4px 3px rgba(18, 22, 28, 0.14)); }
.dw-letter.is-open { background-color: #fffdf7; }
.dw-letter__head { color: var(--dw-ink-faint); font-size: 12px; }
.dw-letter__text { margin: 10px 0; color: var(--dw-ink); font-size: 15.5px; line-height: 1.5; }
.dw-letter__foot { border-top: 1px solid var(--dw-rule); padding-top: 10px; }
.dw-letter__foot .dw-react { background: var(--dw-paper); box-shadow: inset 0 0 0 1px var(--dw-rule); }
.dw-letter__foot .dw-react.is-mine { background: var(--dw-ink); color: var(--dw-card); }
.dw-letter__foot .dw-linkbtn { color: var(--dw-blue); }
.dw-mood { border: 0; border-radius: 999px; padding: 3px 8px; background: var(--dw-paper); color: var(--dw-ink-soft); font-family: var(--dw-font-body); font-size: 11px; font-weight: 500; }
.dw-mailbox .dw-empty strong { color: var(--dw-ink); }
.dw-mailbox .dw-btn { background-color: var(--dw-card); }

/* 预订日历 */
.dw-section--calendar .dw-section__head h2 { color: var(--dw-ink); }
.dw-cal { color: var(--dw-ink); }
.dw-cal__top { border-bottom: 1px solid var(--dw-rule); padding-bottom: 10px; margin-bottom: 12px; }
.dw-cal__month { font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.dw-cal__count { font-size: 11px; color: var(--dw-ink-faint); }
.dw-root .dw-cal__navbtn {
  min-width: 30px;
  height: 30px;
  padding: 0 8px;
  border: 0;
  border-radius: 50%;
  background: var(--dw-card);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 3px 0 var(--dw-edge);
}
.dw-root .dw-cal__navbtn:hover { background: var(--dw-paper); translate: 0 -1px; }
.dw-cal__week span { font-size: 10px; font-weight: 500; color: var(--dw-ink-faint); }
.dw-root .dw-cal__cell {
  min-height: 64px;
  padding: 6px;
  border: 1px solid var(--dw-rule);
  border-radius: 14px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain);
  color: var(--dw-ink);
  box-shadow: 0 2px 0 rgba(18, 22, 28, 0.08);
}
.dw-root .dw-cal__cell:hover { background-color: #fffdf7; translate: 0 -1px; border-color: var(--dw-edge); }
.dw-cal__cell.is-out { opacity: 0.4; }
.dw-cal__cell.is-today { border-color: var(--dw-blue); box-shadow: inset 0 0 0 1px var(--dw-blue); }
.dw-cal__cell.is-active { box-shadow: inset 0 0 0 2px var(--dw-blue); }
.dw-cal__cell.has-conflict { background: #f6e5c2; border-color: var(--dw-kraft); }
.dw-cal__day { font-size: 11px; font-weight: 600; color: var(--dw-ink-soft); }
.dw-cal__cell.is-today .dw-cal__day { color: var(--dw-blue); }
.dw-cal__flag { border: 0; border-radius: 50%; background: var(--dw-kraft); color: var(--dw-card); font-family: var(--dw-font-body); font-size: 9px; }
.dw-cal__chip { border-left: 3px solid var(--dw-blue); border-radius: 4px; background: var(--dw-paper); color: var(--dw-blue-deep); font-family: var(--dw-font-body); font-size: 9px; font-weight: 600; }
.dw-cal__chip.is-conflict { border-left-color: var(--dw-kraft); background: #f6e5c2; color: var(--dw-ink-soft); }
.dw-cal__more { font-size: 9px; color: var(--dw-ink-faint); }
.dw-cal__foot { display: none; }
.dw-booking-form .dw-field__label { display: block; font-family: var(--dw-font-body); font-size: 12px; font-weight: 600; color: var(--dw-ink-soft); }
.dw-booking-form .dw-field { margin-bottom: 14px; }
.dw-booking-form .dw-time-row { grid-template-columns: 1fr 1fr; gap: 12px; }
.dw-booklist { gap: 10px; }
.dw-bookrow { padding: 14px; border: 0; border-radius: 16px; background: var(--dw-card); background-image: var(--dw-hum-grain); box-shadow: 0 3px 0 var(--dw-edge); }
.dw-bookrow.is-conflict { background: #f6e5c2; }
.dw-bookrow__time { font-size: 14px; font-weight: 600; color: var(--dw-ink); }
.dw-bookrow__who { font-size: 12px; color: var(--dw-ink-faint); }
.dw-bookrow__mine { border: 0; border-radius: 999px; padding: 2px 8px; background: var(--dw-mint); color: var(--dw-mint-deep); font-size: 10px; font-weight: 600; }
.dw-bookrow__badge { border: 0; border-radius: 999px; padding: 2px 8px; background: var(--dw-kraft); color: var(--dw-card); font-size: 10px; }
.dw-bookrow__text { font-size: 14px; line-height: 1.5; color: var(--dw-ink); }
.dw-booking-form .dw-warn { border: 0; border-radius: 14px; background: #f6e5c2; color: var(--dw-ink-soft); font-size: 13px; }

/* 团队脉搏：梨黄 field */
.dw-pulse {
  padding: 24px 22px 22px;
  border-radius: 24px;
  background-color: var(--dw-red);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(160deg, rgba(255, 255, 255, 0.18), transparent 55%);
  color: var(--dw-ink);
  box-shadow: none;
  filter: var(--dw-hum-shadow);
}
.dw-pulse__head { color: var(--dw-ink-soft); font-size: 13px; font-weight: 600; }
.dw-legend { color: var(--dw-ink-soft); font-size: 11px; }
.dw-legend span { color: var(--dw-ink-soft); }
.dw-dot--idea { background: var(--dw-ink); }
.dw-dot--todo { background: var(--dw-blue); }
.dw-dot--opinion { background: var(--dw-mint-deep); }
.dw-dot--online { background: var(--dw-mint-deep); }
.dw-week-wrap { border-right: 1px solid rgba(18, 22, 28, 0.18); }
.dw-week { border-bottom: 1px solid rgba(18, 22, 28, 0.24); }
.dw-week__bar { border-radius: 4px 4px 2px 2px; }
.dw-week__bar--ideas { background: var(--dw-ink); }
.dw-week__bar--todos { background: var(--dw-blue); }
.dw-week__bar--opinions { background: var(--dw-mint-deep); }
.dw-week__label { font-size: 10px; color: var(--dw-ink-soft); }
.dw-stats > div:nth-child(2) { border-top-color: rgba(18, 22, 28, 0.2); }
.dw-stat__label { color: var(--dw-ink-soft); font-size: 12px; }
.dw-stat__value { color: var(--dw-ink); font-weight: 600; }
.dw-stat__unit { color: var(--dw-ink-soft); }
.dw-ring { background: conic-gradient(var(--dw-mint-deep) var(--dw-ratio), rgba(18, 22, 28, 0.14) 0); }
.dw-ring::before { background: var(--dw-red); }
.dw-ring__label { color: var(--dw-ink); font-weight: 600; }
.dw-meter { color: var(--dw-ink-soft); }
.dw-members-wrap { border-left: 1px solid rgba(18, 22, 28, 0.18); }
.dw-member { color: var(--dw-ink-soft); }
.dw-member__name { color: var(--dw-ink); font-weight: 500; }
.dw-member__bar { background: rgba(18, 22, 28, 0.16); }
.dw-member__bar i { background: var(--dw-blue); }
.dw-member__count { color: var(--dw-ink); font-weight: 600; }

/* 浮起的主操作：梨黄卡纸 */
.dw-fab {
  --hum-edge: 6px;
  right: 28px;
  bottom: 28px;
  min-height: 56px;
  padding: 0 24px;
  border: 0;
  border-radius: 18px;
  background-color: var(--dw-red);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 17px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.36), 0 var(--hum-edge) 0 var(--dw-red-deep), 3px calc(var(--hum-edge) + 6px) 16px -5px rgba(18, 22, 28, 0.3);
  transition: translate 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.16s var(--dw-ease);
}
.dw-fab:hover { --hum-edge: 8px; translate: 0 -2px; background-color: #fbdc3d; }
.dw-fab:active { --hum-edge: 1px; translate: 0 5px; }
.dw-fab__plus { font-size: 20px; font-weight: 600; }
.dw-fab__kbd { display: none; }

/* 模态：卡片纸 + 撕边 */
.dw-scrim { background: rgba(18, 22, 28, 0.38); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); }
.dw-card {
  border: 0;
  border-radius: 24px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(160deg, rgba(255,255,255,.25), transparent 55%);
  color: var(--dw-ink);
  box-shadow: none;
  filter: var(--dw-hum-shadow);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dw-card::before, .dw-card--sheet::before {
  content: "";
  display: block;
  position: absolute;
  left: 2%; right: 2%; top: -6px; bottom: auto;
  height: 9px;
  width: auto;
  border: 0;
  border-radius: 0;
  clip-path: polygon(0 0, 100% 0, 100% 30%, 96% 58%, 91% 25%, 85% 61%, 79% 28%, 73% 57%, 67% 22%, 61% 60%, 55% 28%, 49% 55%, 43% 20%, 37% 61%, 31% 27%, 25% 56%, 19% 23%, 13% 60%, 7% 29%, 0 52%);
  background-color: var(--dw-fringe);
  background-image: var(--dw-hum-grain);
  transform: scaleY(-1);
  z-index: 2;
  pointer-events: none;
}
.dw-card::after {
  content: "";
  position: absolute;
  left: 2%; right: 2%; bottom: -6px; height: 9px;
  border-radius: 0;
  background-color: var(--dw-fringe);
  background-image: var(--dw-hum-grain);
  clip-path: polygon(0 0, 100% 0, 100% 26%, 97% 48%, 93% 22%, 88% 56%, 83% 28%, 77% 53%, 72% 20%, 67% 57%, 61% 29%, 55% 52%, 49% 18%, 43% 57%, 37% 25%, 31% 52%, 26% 21%, 20% 56%, 15% 27%, 9% 51%, 4% 23%, 0 45%);
  z-index: 2;
  pointer-events: none;
  filter: drop-shadow(0 3px 2px rgba(18, 22, 28, 0.14));
}
.dw-card__kicker, .dw-card__desc { display: none; }
.dw-card__title {
  font-family: var(--dw-font-display);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--dw-ink);
}
.dw-close {
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: var(--dw-paper);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 20px;
  line-height: 1;
  box-shadow: 0 4px 0 var(--dw-edge);
}
.dw-close:hover { background: var(--dw-red); translate: 0 -1px; }
.dw-tabs {
  display: flex;
  gap: 8px;
  padding: 0;
  margin: 16px 0 18px;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}
.dw-tab {
  flex: 1;
  min-height: 42px;
  border: 0;
  border-radius: 999px;
  background: var(--dw-card);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 15px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 4px 0 var(--dw-edge);
  transition: translate 0.12s var(--dw-ease), box-shadow 0.12s var(--dw-ease);
}
.dw-tab:hover { translate: 0 -1px; }
.dw-tab.is-active { background: var(--dw-ink); color: var(--dw-card); box-shadow: 0 4px 0 #000; }
.dw-tab.is-active::before { display: none; }
.dw-input, .dw-textarea {
  min-height: 52px;
  border: 1px solid var(--dw-muted, #565b63);
  border-radius: 14px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 16px;
  line-height: 1.5;
  caret-color: var(--dw-blue);
  box-shadow: inset 0 2px 3px rgba(18, 22, 28, 0.06);
}
.dw-textarea { padding: 13px 15px; }
.dw-input:focus, .dw-textarea:focus {
  outline: 3px solid var(--dw-blue);
  outline-offset: 1px;
  border-color: var(--dw-blue);
  box-shadow: 0 0 0 4px rgba(0, 100, 191, 0.12);
}
.dw-field__label { display: block; font-family: var(--dw-font-body); font-size: 12px; font-weight: 600; color: var(--dw-ink-soft); }
.dw-field { gap: 8px; }
.dw-form-foot { border-top: 1px solid var(--dw-rule); padding-top: 16px; gap: 10px; }
.dw-form-foot .dw-btn { min-height: 52px; font-size: 16px; }
.dw-counter { display: block; margin-top: 8px; text-align: right; font-family: var(--dw-font-body); font-size: 12px; font-weight: 500; color: var(--dw-ink-faint); }
.dw-counter.is-near-limit { color: #b7353d; }
.dw-moods { gap: 8px; }
.dw-mood-btn {
  min-height: 38px;
  border: 0;
  border-radius: 999px;
  padding: 0 14px;
  background: var(--dw-card);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 14px;
  font-weight: 500;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 3px 0 var(--dw-edge);
}
.dw-mood-btn.is-active { background: var(--dw-red); color: var(--dw-ink); box-shadow: 0 3px 0 var(--dw-red-deep); }
.dw-emoji { width: 48px; height: 48px; border: 0; border-radius: 14px; background: var(--dw-card); box-shadow: inset 0 0 0 1px var(--dw-rule), 0 3px 0 var(--dw-edge); font-family: var(--dw-font-body); font-size: 23px; }
.dw-emoji.is-active { background: var(--dw-red); box-shadow: inset 0 0 0 2px var(--dw-red-deep), 0 3px 0 var(--dw-red-deep); }
.dw-error { border: 1px solid #c9474e; border-radius: 14px; background: #ffe9e8; color: #7c1e24; font-size: 14px; }
.dw-hint, .dw-anon-note { display: none; }
.dw-empty strong { font-family: var(--dw-font-body); font-size: 18px; font-weight: 600; color: var(--dw-ink); }
.dw-empty p { display: none; }
.dw-empty .dw-btn { margin-top: 8px; }

/* 便签详情 */
.dw-card--idea { padding: 28px 30px 22px; }
.dw-idea-detail__head { border-bottom: 1px solid var(--dw-rule); padding-bottom: 15px; }
.dw-idea-detail__face {
  width: 50px; height: 50px; border: 0; border-radius: 50%; background: var(--dw-paper); box-shadow: 0 3px 0 var(--dw-edge); font-size: 26px; filter: none; opacity: 1;
}
.dw-idea-detail__who strong { font-family: var(--dw-font-body); font-size: 16px; font-weight: 600; color: var(--dw-ink); }
.dw-idea-detail__meta { font-family: var(--dw-font-body); font-size: 12px; color: var(--dw-ink-faint); }
.dw-idea-detail__body { padding: 24px 2px 22px; }
.dw-idea-detail__text { font-family: var(--dw-font-body); font-size: 18px; line-height: 1.55; letter-spacing: -0.01em; color: var(--dw-ink); }
.dw-idea-detail__foot { border-top: 1px solid var(--dw-rule); padding-top: 16px; }
.dw-idea-detail__foot .dw-linkbtn { font-size: 14px; }
.dw-idea-detail__meta .dw-chip, .dw-idea-detail__meta .dw-chip--demo { position: static; border: 0; border-radius: 999px; padding: 3px 8px; background: var(--dw-paper-deep); color: var(--dw-ink-soft); font-family: var(--dw-font-body); font-size: 11px; letter-spacing: 0; }
.dw-root .dw-react--detail { min-height: 40px; font-size: 14px; }

/* 团队晨报 */
.dw-morning { background: rgba(18, 22, 28, 0.36); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
.dw-paper {
  border: 0;
  border-radius: 24px;
  background-color: var(--dw-paper-warm);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(160deg, rgba(255,255,255,.3), transparent 55%);
  color: var(--dw-ink);
  box-shadow: none;
  filter: var(--dw-hum-shadow);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dw-paper__kicker { display: none; }
.dw-paper__title { font-family: var(--dw-font-display); font-size: clamp(38px, 5cqw, 62px); font-weight: 600; letter-spacing: -0.035em; color: var(--dw-ink); }
.dw-paper__meta { font-family: var(--dw-font-body); font-size: 12px; color: var(--dw-ink-faint); }
.dw-paper__label { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--dw-red); color: var(--dw-ink); font-family: var(--dw-font-body); font-size: 12px; font-weight: 600; }
.dw-paper__label::after { display: none; }
.dw-paper__headline { font-family: var(--dw-font-body); font-size: 26px; font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; color: var(--dw-ink); }
.dw-paper__byline, .dw-paper__empty { font-family: var(--dw-font-body); color: var(--dw-ink-faint); }
.dw-paper__row { border-top: 1px solid var(--dw-rule); color: var(--dw-ink); font-size: 14px; }
.dw-paper__row .dw-who { color: var(--dw-ink-faint); }
.dw-paper__stat b { color: var(--dw-ink); font-family: var(--dw-font-body); font-size: 26px; font-weight: 600; }
.dw-paper__stat span { color: var(--dw-ink-soft); }
.dw-paper__cols { border-color: var(--dw-rule); }
.dw-paper__foot { border-top: 1px solid var(--dw-rule); }
.dw-morning__bar .dw-btn { min-height: 44px; border-radius: 14px; font-size: 14px; }
.dw-morning__page { font-family: var(--dw-font-body); font-size: 13px; color: var(--dw-ink-faint); }

/* 更新 / 提示 / 载入 */
.dw-update { border: 0; border-radius: 16px; background: var(--dw-red); background-image: var(--dw-hum-grain); color: var(--dw-ink); box-shadow: 0 4px 0 var(--dw-red-deep); padding: 12px 14px; }
.dw-update__msg { color: var(--dw-ink-soft); }
.dw-update .dw-btn { background: var(--dw-card); }
.dw-banner { border: 0; border-radius: 16px; background: var(--dw-paper-deep); color: var(--dw-ink); }
.dw-loading { color: var(--dw-ink-faint); font-family: var(--dw-font-body); font-size: 16px; }
.dw-loading__dot { background: var(--dw-red); box-shadow: 0 3px 0 var(--dw-red-deep); }
.dw-toast { border: 0; border-radius: 16px; background: var(--dw-ink); color: var(--dw-card); font-family: var(--dw-font-body); font-size: 14px; box-shadow: 0 5px 0 #000; }
.dw-toast__action { color: var(--dw-red); }

/* 纸质地面：远丘、近丘、土 */
.dw-hum-ground { position: relative; height: 190px; margin-top: 38px; overflow: hidden; pointer-events: none; }
.dw-hum-hill, .dw-hum-soil { position: absolute; display: block; left: -4%; right: -4%; }
.dw-hum-hill--far { bottom: 78px; height: 120px; background: #ebf0da; background-image: var(--dw-hum-grain); clip-path: polygon(0 62%, 10% 41%, 19% 58%, 30% 28%, 42% 52%, 53% 25%, 66% 55%, 77% 33%, 88% 57%, 100% 39%, 100% 100%, 0 100%); }
.dw-hum-hill--mid { bottom: 42px; height: 116px; background: #d6eacc; background-image: var(--dw-hum-grain); clip-path: polygon(0 66%, 12% 46%, 24% 62%, 36% 37%, 48% 60%, 61% 35%, 73% 58%, 85% 40%, 100% 57%, 100% 100%, 0 100%); }
.dw-hum-hill--near { bottom: 0; height: 86px; background: #70e093; background-image: var(--dw-hum-grain); clip-path: polygon(0 45%, 14% 29%, 27% 48%, 41% 23%, 55% 46%, 70% 20%, 84% 43%, 100% 26%, 100% 100%, 0 100%); }
.dw-hum-soil { bottom: 0; height: 32px; background: #ae7d52; background-image: var(--dw-hum-grain); clip-path: polygon(0 36%, 8% 21%, 17% 40%, 28% 22%, 39% 42%, 51% 20%, 64% 38%, 76% 23%, 88% 43%, 100% 24%, 100% 100%, 0 100%); }
.dw-hum-ground::after { content: ""; position: absolute; inset: 0; background-image: var(--dw-hum-fibre); opacity: 0.8; pointer-events: none; }

/* 响应式微调 */
@media (max-width: 700px) {
  .dw-head { padding: 16px 16px 13px; }
  .dw-brand h1 { font-size: 28px; }
  .dw-section { padding: 20px 16px 18px; border-radius: 20px; }
  .dw-card--idea { padding: 22px 18px 18px; }
  .dw-note { padding: 17px 15px 15px; }
  .dw-fab { right: 16px; bottom: 16px; min-height: 52px; font-size: 16px; }
  .dw-hum-ground { height: 150px; }
}

/* HUM：修复 .dw-root button/input {font:inherit} 对控件字体的覆盖 */
.dw-root .dw-btn {
  font-family: var(--dw-font-body);
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
}
.dw-root .dw-btn--small { font-size: 14px; }
.dw-root .dw-btn--quiet { font-size: 15px; }
.dw-root .dw-fab {
  font-family: var(--dw-font-body);
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
}
.dw-root .dw-tab {
  font-family: var(--dw-font-body);
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
}
.dw-root .dw-close { font-family: var(--dw-font-body); font-size: 20px; font-weight: 500; line-height: 1; }
.dw-root .dw-react { font-family: var(--dw-font-body); font-size: 13px; font-weight: 600; line-height: 1; }
.dw-root .dw-linkbtn { font-family: var(--dw-font-body); font-size: 13px; font-weight: 600; line-height: 1.2; }
.dw-root .dw-mood-btn { font-family: var(--dw-font-body); font-size: 14px; font-weight: 500; line-height: 1; }
.dw-root .dw-note__expand { font-family: var(--dw-font-body); font-size: 16px; font-weight: 600; line-height: 1; }
.dw-root .dw-todo__hidden-toggle { font-family: var(--dw-font-body); font-size: 11px; font-weight: 500; line-height: 1; }
.dw-root .dw-menu__item { font-family: var(--dw-font-body); font-size: 14px; font-weight: 500; line-height: 1; }
.dw-root .dw-input, .dw-root .dw-textarea {
  font-family: var(--dw-font-body);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
}
.dw-root .dw-input::placeholder, .dw-root .dw-textarea::placeholder { color: var(--dw-ink-faint); }
.dw-root .dw-morning__bar .dw-btn {
  --hum-edge: 4px;
  min-height: 44px;
  border: 0;
  border-radius: 14px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 14px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 var(--hum-edge) 0 var(--dw-edge);
}
.dw-root .dw-morning__bar .dw-btn--primary { background-color: var(--dw-red); box-shadow: inset 0 0 0 1px rgba(255,255,255,.35), 0 var(--hum-edge) 0 var(--dw-red-deep); }


/* HUM corrections */
.dw-scrim { position: fixed; inset: 0; z-index: 60; }
.dw-card {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 61;
}
.dw-section--echo .dw-mailbox {
  background-color: var(--dw-coral);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre), linear-gradient(180deg, rgba(255, 255, 255, 0.12), transparent 38%);
}
.dw-react [aria-hidden],
.dw-pin-note,
.dw-idea-detail__face,
.dw-note__top .dw-face-mini,
.dw-todo__top .dw-face-mini {
  filter: none !important;
  opacity: 1 !important;
}
.dw-react__count { color: inherit; }


/* HUM finish: weight, paper tear visibility, in-card strips */
.dw-root { font-weight: 500; }
.dw-section__head h2 { line-height: 1.15; }
.dw-card::before { top: 0; bottom: auto; transform: scaleY(-1); }
.dw-card::after { bottom: 0; }
.dw-paper::before { top: 0; transform: scaleY(-1); }
.dw-paper::after { bottom: 0; }
.dw-idea-detail__meta .dw-chip,
.dw-idea-detail__meta .dw-chip--demo {
  position: static !important;
  top: auto !important;
  right: auto !important;
  z-index: auto !important;
  display: inline-flex;
  align-items: center;
  border: 0;
  border-radius: 999px;
  padding: 3px 8px;
  background: var(--dw-paper-deep);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0;
}
.dw-note__top, .dw-todo__top, .dw-note__time { font-weight: 500; }


/* HUM：更清楚的撕边与纤维芯 */
.dw-section::before,
.dw-section::after,
.dw-mailbox::before,
.dw-mailbox::after,
.dw-pulse::before,
.dw-pulse::after,
.dw-paper::before,
.dw-paper::after,
.dw-bookrow::before,
.dw-bookrow::after,
.dw-letter::after,
.dw-note::after,
.dw-card::before,
.dw-card::after {
  height: 13px;
  background-color: transparent;
  background-image: linear-gradient(180deg, var(--dw-paper-3) 0 46%, var(--dw-fringe) 46% 100%), var(--dw-hum-grain);
  filter: drop-shadow(0 4px 2px rgba(18, 22, 28, 0.16));
}
.dw-section::before, .dw-mailbox::before, .dw-pulse::before, .dw-paper::before, .dw-bookrow::before { top: -9px; }
.dw-section::after, .dw-mailbox::after, .dw-pulse::after, .dw-paper::after, .dw-bookrow::after, .dw-letter::after { bottom: -9px; }
.dw-note::after { height: 8px; bottom: -6px; }
.dw-card::before { top: 0; height: 12px; }
.dw-card::after { bottom: 0; height: 12px; }
.dw-mailbox, .dw-note, .dw-pulse, .dw-bookrow, .dw-letter { overflow: visible; }
.dw-card { overflow: hidden; }
.dw-idea-detail__body, .dw-paper { overflow-y: auto; }


.dw-paper::before { top: 0; bottom: auto; transform: scaleY(-1); }
.dw-paper::after { bottom: 0; top: auto; }


/* 让日历里的 fixed 弹层相对视口，而不是被 section 的 filter 锚定 */
.dw-section:has(.dw-card) { filter: none !important; }


/* Dusk 的 backdrop-filter 会建立 fixed 定位包含块，HUM 里必须关掉 */
.dw-grid {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}


/* HUM final sizing: card-stock controls, readable body */
.dw-btn { min-height: 48px; font-size: 16px; }
.dw-btn--small { min-height: 38px; font-size: 14px; }
.dw-btn--quiet { min-height: 38px; font-size: 15px; }
.dw-root .dw-btn { font-size: 16px; }
.dw-root .dw-btn--small { font-size: 14px; }
.dw-root .dw-btn--quiet { font-size: 15px; }
.dw-tab { min-height: 44px; }
.dw-form-foot .dw-btn { min-height: 54px; font-size: 16px; }
.dw-note__text { font-size: 17px; }
.dw-todo__text { font-size: 16px; }
.dw-letter__text { font-size: 16px; }
.dw-note__expand { width: 34px; height: 34px; }
.dw-note__top .dw-face-mini, .dw-todo__top .dw-face-mini { width: 26px; height: 26px; }
.dw-section .dw-scrim { position: fixed !important; inset: 0 !important; z-index: 100 !important; }
.dw-card { z-index: 101; }


/* 日历弹层在 section 内，必须压过全局 scrim */
.dw-section .dw-card,
.dw-section--calendar .dw-card--sheet {
  z-index: 102 !important;
}


/* HUM：所有位移用 translate，禁止旧主题的 transform/scale */
.dw-btn, .dw-btn--ink, .dw-fab, .dw-tab, .dw-react, .dw-close,
.dw-note__expand, .dw-todo__status, .dw-cal__navbtn, .dw-cal__cell,
.dw-note, .dw-todo, .dw-mailbox, .dw-letter, .dw-bookrow {
  transform: none !important;
}
.dw-note { rotate: calc(var(--dw-tilt, 0deg) * 0.42); }
.dw-linkbtn--danger { color: var(--dw-paid); }
.dw-counter.is-near-limit { color: var(--dw-paid-deep); }


/* HUM：每张待办是一张独立卡纸，卡片之间留空隙 */
.dw-cards { display: flex; flex-direction: column; gap: 14px; }
.dw-todo {
  border: 0;
  border-bottom: 0;
  border-radius: 16px;
  padding: 16px 16px 14px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  box-shadow: 0 3px 0 var(--dw-edge), 0 8px 16px -13px rgba(18, 22, 28, 0.28);
}
.dw-todo:last-child { border-bottom: 0; }
.dw-todo:hover { background-color: #fffdf7; box-shadow: 0 3px 0 var(--dw-edge), 0 10px 20px -14px rgba(18, 22, 28, 0.3); }
.dw-todo.is-drop-target { background-color: #fff5c9; border-radius: 16px; }
.dw-todo__foot { border-top: 1px solid var(--dw-rule); padding-top: 9px; }


/* 点赞 icon 与信件详情弹窗 */
.dw-thumb { display: block; width: 17px; height: 17px; flex: none; }
.dw-react .dw-thumb { margin-top: -1px; }
.dw-card--letter { width: min(640px, calc(100% - 32px)); padding: 26px 28px 22px; }
.dw-echo-detail__head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-bottom: 15px; border-bottom: 1px solid var(--dw-rule); }
.dw-echo-detail__time { font-family: var(--dw-font-body); font-size: 12px; color: var(--dw-ink-faint); }
.dw-echo-detail__body { padding: 24px 2px 22px; }
.dw-echo-detail__text { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font-family: var(--dw-font-body); font-size: 18px; font-weight: 500; line-height: 1.55; letter-spacing: -0.01em; color: var(--dw-ink); }
.dw-echo-detail__foot { display: flex; align-items: center; gap: 10px; padding-top: 15px; border-top: 1px solid var(--dw-rule); }
.dw-echo-detail__foot .dw-spacer { flex: 1; }


/* 信件详情头部 chip 不要继承便签角标定位 */
.dw-echo-detail__head .dw-chip,
.dw-echo-detail__head .dw-chip--demo {
  position: static !important;
  top: auto !important;
  right: auto !important;
  z-index: auto !important;
  display: inline-flex;
  align-items: center;
  border: 0;
  border-radius: 999px;
  padding: 3px 8px;
  background: var(--dw-paper);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0;
}


/* 待办右键菜单：以鼠标点击点为左上角出现（贴边时自动收回可视区域） */
.dw-line-menu {
  top: auto;
  right: auto;
  left: 0;
  transform: none !important;
}


/* 62 个头像：卡片内自然换行；小窗口由卡片滚动承接 */
.dw-card--identity { overflow-y: auto; }
.dw-card--identity .dw-emoji-grid { gap: 7px; padding: 2px 2px 4px 0; }
.dw-card--identity .dw-emoji { font-size: 24px; }


/* 灵感 / 待办进入编辑模式：编辑框默认高度为原来的三倍（76px → 228px） */
.dw-idea-detail__editor,
.dw-editor .dw-textarea {
  min-height: 228px;
}
/* 编辑时只保留取消/保存，不再露出旧的「编辑/删除」操作行 */
.dw-todo:has(.dw-editor) .dw-todo__foot { display: none; }


/* ============================================================
   待办：紧急 × 重要 矩阵（HUM 纸质工作台）
   ============================================================ */
.dw-section--todos { position: relative; }
.dw-matrix {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  gap: 0 4px;
  min-width: 0;
}
.dw-matrix__body { min-width: 0; }
.dw-matrix__axis-y {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding-top: 20px;
  color: var(--dw-ink-faint);
  user-select: none;
}
.dw-matrix__axis-arrow { font-family: var(--dw-font-body); font-size: 15px; font-weight: 600; line-height: 1; color: var(--dw-ink-soft); }
.dw-matrix__axis-y .dw-matrix__axis-name {
  writing-mode: vertical-rl;
  font-family: var(--dw-font-body);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--dw-ink-soft);
}
.dw-matrix__axis-x {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
  min-height: 22px;
  padding: 0 2px 5px;
  font-family: var(--dw-font-body);
  font-size: 10.5px;
  font-weight: 500;
  color: var(--dw-ink-faint);
  user-select: none;
}
.dw-matrix__axis-x > span:last-child { text-align: right; }
.dw-matrix__axis-x .dw-matrix__axis-name { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; color: var(--dw-ink-soft); }
.dw-matrix__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  align-items: stretch;
}
.dw-matrix__hint {
  margin: 9px 2px 0;
  font-family: var(--dw-font-body);
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--dw-ink-faint);
  text-align: center;
}

.dw-quadrant {
  --quad-accent: var(--dw-ink-faint);
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 318px;
  padding: 12px 11px 9px;
  border-radius: 18px;
  background-color: var(--dw-paper);
  background-image: var(--dw-hum-grain), var(--dw-hum-fibre);
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 3px 0 var(--dw-edge), 0 9px 18px -15px rgba(18, 22, 28, 0.3);
  transition: box-shadow 0.14s var(--dw-ease), background-color 0.14s var(--dw-ease);
}
.dw-quadrant--do { --quad-accent: var(--dw-red-deep); }
.dw-quadrant--plan { --quad-accent: var(--dw-mint-deep); }
.dw-quadrant--quick { --quad-accent: var(--dw-blue); }
.dw-quadrant--later { --quad-accent: var(--dw-ink-faint); }
.dw-quadrant.is-drop-target {
  background-color: #fffdf7;
  box-shadow: inset 0 0 0 2px var(--dw-blue), 0 4px 0 var(--dw-edge);
}
.dw-quadrant__head {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  flex: none;
  padding: 0 2px 8px;
  border-bottom: 1px solid var(--dw-rule);
  margin-bottom: 7px;
}
.dw-quadrant__heading { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dw-quadrant__kicker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--dw-font-body);
  font-size: 10px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--dw-ink-faint);
  white-space: nowrap;
}
.dw-quadrant__dot { width: 7px; height: 7px; flex: none; border-radius: 50%; background: var(--quad-accent); }
.dw-quadrant__title {
  display: inline;
  width: fit-content;
  margin: 0;
  font-family: var(--dw-font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--dw-ink);
}
.dw-quadrant--do .dw-quadrant__title {
  background: linear-gradient(transparent 57%, var(--dw-red) 57%);
  padding: 0 2px;
}
.dw-quadrant__count {
  flex: none;
  min-width: 21px;
  margin-top: 1px;
  padding: 2px 6px;
  border-radius: 999px;
  background: var(--dw-paper-deep);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.35;
  text-align: center;
}
.dw-quadrant__add {
  flex: none;
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  margin-top: -2px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--dw-card);
  background-image: var(--dw-hum-grain);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  font-size: 18px;
  font-weight: 500;
  line-height: 1;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 3px 0 var(--dw-edge);
  cursor: pointer;
  transition: translate 0.12s var(--dw-ease), box-shadow 0.12s var(--dw-ease), background-color 0.12s var(--dw-ease);
}
.dw-quadrant__add:hover { background-color: var(--dw-red); translate: 0 -1px; }
.dw-quadrant__add:active { translate: 0 2px; box-shadow: inset 0 0 0 1px var(--dw-rule), 0 1px 0 var(--dw-edge); }
.dw-quadrant__scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 2px 4px 4px 2px;
  scrollbar-width: thin;
  scrollbar-color: var(--dw-edge) transparent;
}
.dw-quadrant__scroll::-webkit-scrollbar { width: 7px; }
.dw-quadrant__scroll::-webkit-scrollbar-thumb { background: var(--dw-edge); border-radius: 99px; }
.dw-quadrant__empty {
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 10px 8px;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: var(--dw-ink-faint);
  font-family: var(--dw-font-body);
  text-align: center;
  cursor: pointer;
}
.dw-quadrant__empty:hover { background: rgba(255, 255, 255, 0.42); color: var(--dw-ink); }
.dw-quadrant__empty-plus { font-size: 24px; font-weight: 500; line-height: 1; color: var(--quad-accent); }
.dw-quadrant__empty strong { font-size: 12.5px; font-weight: 600; color: var(--dw-ink-soft); }
.dw-quadrant__empty small { font-size: 10.5px; font-weight: 500; }

/* 象限里的待办卡：压紧一点，给滚动和轴让位 */
.dw-quadrant__scroll > .dw-todo { flex: none; }
.dw-quadrant .dw-todo { padding: 12px 11px 10px; border-radius: 14px; }
.dw-quadrant .dw-todo__top { gap: 4px; font-size: 11px; }
.dw-quadrant .dw-todo__text { font-size: 15px; line-height: 1.5; margin: 8px 0; }
.dw-quadrant .dw-todo__line { gap: 7px; }
.dw-quadrant .dw-todo__status { width: 24px; height: 24px; font-size: 13px; }
.dw-quadrant .dw-todo__foot { padding-top: 8px; gap: 4px; flex-wrap: wrap; }
.dw-quadrant .dw-todo__foot .dw-btn { padding: 0 9px; }
.dw-quadrant .dw-linkbtn { padding: 2px 3px; }
.dw-quadrant .dw-todo__hidden-toggle { font-size: 10.5px; padding: 0 7px; }
.dw-quadrant .dw-todo.is-drop-target { box-shadow: inset 0 0 0 2px var(--dw-blue), 0 3px 0 var(--dw-edge); }
.dw-quadrant .dw-hidden-list { margin-top: 9px; padding: 9px; }
.dw-quadrant .dw-hidden-row { padding: 6px 8px; }
.dw-quadrant .dw-todo__line-text { overflow-wrap: anywhere; }
.dw-quadrant .dw-quadrant-field { margin-top: 8px; }
.dw-quadrant .dw-quadrant-field .dw-field__label { font-size: 10.5px; }
.dw-quadrant .dw-quadrant-picker { gap: 5px; }
.dw-quadrant .dw-quadrant-pick { min-height: 34px; padding: 0 7px; gap: 5px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--dw-rule), 0 2px 0 var(--dw-edge); }
.dw-quadrant .dw-quadrant-pick__copy strong { font-size: 11.5px; }
.dw-quadrant .dw-quadrant-pick__copy small { display: none; }
.dw-quadrant .dw-quadrant-pick__dot { width: 7px; height: 7px; }
.dw-quadrant .dw-editor .dw-textarea { min-height: 228px; }
.dw-quadrant .dw-editor .dw-form-foot { margin-top: 4px; }

/* 合成器 / 编辑器的四象限 picker */
.dw-quadrant-field { margin-top: 14px; gap: 8px; }
.dw-quadrant-picker { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.dw-quadrant-pick {
  --quad-accent: var(--dw-ink-faint);
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 7px 11px;
  border: 0;
  border-radius: 14px;
  background: var(--dw-card);
  background-image: var(--dw-hum-grain);
  color: var(--dw-ink);
  font-family: var(--dw-font-body);
  text-align: left;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 3px 0 var(--dw-edge);
  cursor: pointer;
  transition: translate 0.12s var(--dw-ease), box-shadow 0.12s var(--dw-ease);
}
.dw-quadrant-pick:hover { translate: 0 -1px; }
.dw-quadrant-pick:active { translate: 0 2px; box-shadow: inset 0 0 0 1px var(--dw-rule), 0 1px 0 var(--dw-edge); }
.dw-quadrant-pick--do { --quad-accent: var(--dw-red-deep); }
.dw-quadrant-pick--plan { --quad-accent: var(--dw-mint-deep); }
.dw-quadrant-pick--quick { --quad-accent: var(--dw-blue); }
.dw-quadrant-pick--later { --quad-accent: var(--dw-ink-faint); }
.dw-quadrant-pick__dot { width: 9px; height: 9px; flex: none; border-radius: 50%; background: var(--quad-accent); }
.dw-quadrant-pick__copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dw-quadrant-pick__copy strong { font-family: var(--dw-font-body); font-size: 13.5px; font-weight: 600; line-height: 1.15; color: var(--dw-ink); }
.dw-quadrant-pick__copy small { font-family: var(--dw-font-body); font-size: 10px; font-weight: 500; line-height: 1.2; color: var(--dw-ink-faint); white-space: nowrap; }
.dw-quadrant-pick.is-active { background: var(--dw-ink); color: var(--dw-card); box-shadow: 0 3px 0 #000; }
.dw-quadrant-pick.is-active .dw-quadrant-pick__copy strong { color: var(--dw-card); }
.dw-quadrant-pick.is-active .dw-quadrant-pick__copy small { color: #c9c6bc; }
.dw-quadrant-pick.is-active .dw-quadrant-pick__dot { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.24); }

/* 待办区拿回更大的舞台：宽屏时它占中间两列 */
@container (min-width: 760px) {
  .dw-grid {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    grid-template-areas:
      'ideas echo'
      'todos todos'
      'pulse pulse';
    gap: 26px 24px;
  }
  .dw-section--echo .dw-letters { display: flex; flex-direction: column; gap: 10px; }
  .dw-section--echo { align-self: start; }
}
@container (min-width: 1060px) {
  .dw-grid {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr) minmax(0, 1fr) minmax(290px, 0.9fr);
    grid-template-areas:
      'ideas todos todos echo'
      'pulse pulse pulse pulse';
    gap: 26px 18px;
  }
  .dw-section--echo .dw-letters { display: flex; flex-direction: column; gap: 10px; }
  .dw-section--ideas .dw-notes { columns: 1; }
  .dw-section--ideas { min-height: 0; }
  /* 四栏时灵感/信箱变窄：让标题占一行，工具按钮落到下一行 */
  .dw-section--ideas .dw-section__head,
  .dw-section--echo .dw-section__head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 10px;
  }
  .dw-section--ideas .dw-section__head h2,
  .dw-section--echo .dw-section__head h2 { flex: 1 1 auto; white-space: nowrap; }
  .dw-section--ideas .dw-tools,
  .dw-section--echo .dw-tools { flex: 1 1 100%; justify-content: flex-start; }
}
@media (max-width: 700px) {
  .dw-matrix { grid-template-columns: 18px minmax(0, 1fr); gap: 0 2px; }
  .dw-quadrant { height: 280px; padding: 10px 8px 8px; border-radius: 16px; }
  .dw-quadrant__head { gap: 4px; padding-bottom: 6px; margin-bottom: 5px; }
  .dw-quadrant__title { font-size: 16px; }
  .dw-quadrant__kicker { font-size: 9px; }
  .dw-quadrant__count { display: none; }
  .dw-quadrant__add { width: 28px; height: 28px; font-size: 17px; }
  .dw-matrix__grid { gap: 8px; }
  .dw-quadrant .dw-todo { padding: 10px 9px 8px; }
  .dw-quadrant .dw-todo__text { font-size: 14px; }
  .dw-matrix__axis-x { font-size: 9.5px; }
  .dw-matrix__axis-y .dw-matrix__axis-name { font-size: 9.5px; }
}


/* 待办：每个成员一张独立矩阵，顶部成员名片切换 */
.dw-people {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin: 0 0 14px;
  padding: 1px 2px 4px;
}
.dw-person {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 34px;
  padding: 0 7px 0 6px;
  border: 0;
  border-radius: 999px;
  background-color: var(--dw-card);
  background-image: var(--dw-hum-grain);
  color: var(--dw-ink-soft);
  font-family: var(--dw-font-body);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  box-shadow: inset 0 0 0 1px var(--dw-rule), 0 3px 0 var(--dw-edge);
  cursor: pointer;
  transition: translate 0.12s var(--dw-ease), box-shadow 0.12s var(--dw-ease), background-color 0.12s var(--dw-ease);
}
.dw-person:hover { translate: 0 -1px; }
.dw-person:active { translate: 0 2px; box-shadow: inset 0 0 0 1px var(--dw-rule), 0 1px 0 var(--dw-edge); }
.dw-person__face { font-size: 15px; line-height: 1; }
.dw-person__name { white-space: nowrap; }
.dw-person__me {
  padding: 1px 4px;
  border-radius: 999px;
  background: var(--dw-red);
  color: var(--dw-ink);
  font-size: 9px;
  font-weight: 600;
  line-height: 1.45;
}
.dw-person.is-active { background-color: var(--dw-ink); color: var(--dw-card); box-shadow: 0 3px 0 #000; }
.dw-person.is-active .dw-person__me { background: var(--dw-red); color: var(--dw-ink); }
.dw-quadrant__empty.is-readonly { cursor: default; }
.dw-quadrant__empty.is-readonly:hover { background: transparent; color: var(--dw-ink-faint); }
@media (max-width: 700px) {
  .dw-people { gap: 6px; margin-bottom: 11px; }
  .dw-person { min-height: 34px; padding: 0 8px 0 6px; font-size: 12px; }
  .dw-person__face { font-size: 15px; }
}


/* 新版整体布局：第一行待办(宽) + 预订日历(窄)，第二行灵感 = 匿名信箱，第三行团队脉搏 */
.dw-grid {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  grid-template-columns: none;
  grid-template-areas: none;
  gap: 26px;
}
.dw-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: 26px; align-items: start; min-width: 0; }
.dw-row--top { grid-template-columns: minmax(0, 1fr); }
.dw-row--bottom { grid-template-columns: minmax(0, 1fr); }
.dw-row > .dw-section { grid-area: auto; min-width: 0; }
.dw-section--ideas, .dw-section--todos, .dw-section--echo, .dw-section--pulse, .dw-section--calendar { grid-area: auto; }

@container (min-width: 900px) {
  .dw-row--top { grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr); }
  .dw-row--bottom { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
}
@container (min-width: 1060px) {
  .dw-row--top { grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr); }
  .dw-row--bottom { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  /* 第二行两个大区块恢复宽度后：灵感 2 栏、信箱 2 栏，标题与工具同一行 */
  .dw-section--ideas .dw-notes { columns: 2; column-gap: 18px; }
  .dw-section--echo .dw-letters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .dw-section--ideas .dw-section__head,
  .dw-section--echo .dw-section__head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 12px;
  }
  .dw-section--ideas .dw-tools,
  .dw-section--echo .dw-tools { flex: 0 1 auto; justify-content: flex-end; }
}
@container (max-width: 899px) {
  .dw-grid { gap: 22px; }
  .dw-row { gap: 22px; }
}


/* 整张待办卡可拖到其它象限；行排序改由行尾小把手承担 */
.dw-todo.is-draggable { cursor: grab; }
.dw-todo.is-draggable:active { cursor: grabbing; }
.dw-quadrant { position: relative; }
.dw-quadrant__drop {
  position: absolute;
  top: 50px;
  left: 50%;
  translate: -50% 0;
  z-index: 5;
  pointer-events: none;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--dw-ink);
  color: var(--dw-card);
  font-family: var(--dw-font-body);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  box-shadow: 0 3px 0 #000, 0 8px 14px -8px rgba(18, 22, 28, 0.4);
}
.dw-quadrant.is-drop-target .dw-quadrant__scroll {
  border-radius: 12px;
  background: rgba(0, 100, 191, 0.045);
  box-shadow: inset 0 0 0 1px rgba(0, 100, 191, 0.14);
}
.dw-todo__line-grip {
  flex: none;
  padding: 0 2px;
  color: var(--dw-ink-faint);
  font-family: var(--dw-font-body);
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -1px;
  cursor: grab;
  user-select: none;
  opacity: 0;
  transition: opacity 0.14s var(--dw-ease);
}
.dw-todo:hover .dw-todo__line-grip,
.dw-todo__line:hover .dw-todo__line-grip { opacity: 0.7; }
.dw-todo__line-grip:hover { opacity: 1 !important; color: var(--dw-ink); }
.dw-todo__line-grip:active { cursor: grabbing; }
@media (hover: none) { .dw-todo__line-grip { opacity: 0.55; } }

`;


    /* ------------------------------------------------------------ 原子组件 */
    function SidebarIcon() {
      return h(
        'span',
        { className: 'dw-sidebar-icon', 'aria-hidden': 'true' },
        h(
          'svg',
          { viewBox: '0 0 24 24', width: 18, height: 18 },
          h('rect', { x: 4.5, y: 10, width: 15, height: 10, rx: 1.6, fill: 'currentColor', opacity: 0.16 }),
          h('circle', { cx: 12, cy: 7.2, r: 5.1, fill: '#f7d21a' }),
          h('circle', { cx: 10.2, cy: 5.8, r: 1.5, fill: '#fefcf8', opacity: 0.9 }),
          h('path', { d: 'M12 12.2v5.4', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', opacity: 0.7 }),
        ),
      );
    }

    function Face({ member, online }) {
      if (!member) return null;
      return h(
        'span',
        {
          className: cx('dw-face', online && 'is-online'),
          title: `${member.name}${online ? ' · online' : ''}`,
          'aria-label': member.name,
        },
        member.emoji || '◌',
      );
    }

    function Presence({ members, online, t }) {
      const onlineIds = new Set(online.map((member) => member.id));
      const people = members.filter((member) => member.demo !== true);
      const shown = (people.length > 0 ? people : members).slice(0, 5);
      return h(
        'div',
        { className: 'dw-presence', role: 'group', 'aria-label': `${online.length} ${t('online')}` },
        shown.map((member) => h(Face, { key: member.id, member, online: onlineIds.has(member.id) })),
      );
    }

    function SectionHead({ title, tools }) {
      return h(
        'header',
        { className: 'dw-section__head' },
        h('h2', null, title),
        tools && tools.length > 0 ? h('div', { className: 'dw-tools' }, tools) : null,
      );
    }

    function EmptyBox({ title, actions }) {
      return h(
        'div',
        { className: 'dw-empty' },
        h('strong', null, title),
        actions && actions.length > 0 ? h('div', { className: 'dw-empty__actions' }, actions) : null,
      );
    }

    function Strike({ label, onClick, disabled, primary }) {
      return h(
        'button',
        {
          type: 'button',
          className: cx('dw-btn', 'dw-btn--small', primary ? 'dw-btn--primary' : 'dw-btn--quiet'),
          onClick,
          disabled: Boolean(disabled),
        },
        label,
      );
    }

    function tiltOf(id) {
      let hash = 0;
      for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) | 0;
      const step = (Math.abs(hash) % 5) - 2;
      return `${(step * 0.35).toFixed(2)}deg`;
    }
    function toneOf(id) {
      let hash = 0;
      for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) | 0;
      return (Math.abs(hash) % 5) + 1;
    }

    function weekData(data, lang) {
      const days = [];
      const now = new Date();
      for (let offset = 6; offset >= 0; offset -= 1) {
        const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
        days.push({
          key: dayKey(day),
          label: lang === 'zh' ? `${day.getMonth() + 1}/${day.getDate()}` : day.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }),
          ideas: 0,
          todos: 0,
          opinions: 0,
        });
      }
      const index = new Map(days.map((day, position) => [day.key, position]));
      const put = (iso, field) => {
        const key = dayKey(new Date(iso));
        const position = index.get(key);
        if (position !== undefined) days[position][field] += 1;
      };
      for (const idea of data.ideas) put(idea.createdAt, 'ideas');
      for (const todo of data.todos) put(todo.createdAt, 'todos');
      for (const opinion of data.opinions) put(opinion.createdAt, 'opinions');
      const max = Math.max(1, ...days.map((day) => day.ideas + day.todos + day.opinions));
      return { days, max };
    }

    function memberActivity(data, online, me) {
      const onlineIds = new Set(online.map((member) => member.id));
      const counts = new Map();
      const bump = (memberId) => {
        if (!memberId) return;
        counts.set(memberId, (counts.get(memberId) || 0) + 1);
      };
      for (const idea of data.ideas) bump(idea.authorId);
      for (const todo of data.todos) bump(todo.authorId);
      const rows = data.members
        .map((member) => ({
          member,
          count: counts.get(member.id) || 0,
          online: onlineIds.has(member.id),
          isMe: Boolean(me && me.id === member.id),
        }))
        .filter((row) => row.count > 0 || row.member.demo !== true)
        .sort((a, b) => b.count - a.count);
      const max = Math.max(1, ...rows.map((row) => row.count));
      return { rows, max };
    }

    /* ------------------------------------------------------------ 便签 */
    function NoteCard({ idea, t, lang, me, actions }) {
      const [stamp, setStamp] = useState(null);
      const tilt = tiltOf(idea.id);
      const tone = toneOf(idea.id);
      const mine = (kind) => Boolean(me && Array.isArray(idea.reactions?.[kind]?.by) && idea.reactions[kind].by.includes(me.id));

      function press(kind) {
        setStamp(kind);
        setTimeout(() => setStamp(null), 300);
        void actions.reactIdea(idea, kind);
      }

      function openDetail() {
        actions.openIdea(idea.id);
      }

      const reactions = [{ kind: 'fire', label: t('fire'), icon: '🔥' }];

      return h(
        'article',
        {
          className: cx('dw-note', `dw-note--tone-${tone}`, idea.pinned && 'is-pinned'),
          style: { '--dw-tilt': tilt },
          role: 'button',
          tabIndex: 0,
          'aria-label': `${actions.nameOf(idea.authorId)} · ${t('viewDetail')}`,
          onClick: (event) => {
            if (event.target.closest('button, textarea, input')) return;
            openDetail();
          },
          onKeyDown: (event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              openDetail();
            }
          },
        },
        h(
          'div',
          { className: 'dw-note__top' },
          idea.pinned ? h('span', { className: 'dw-pin-note', title: t('pinned') }, '📌') : null,
          h('span', { className: 'dw-face-mini', 'aria-hidden': 'true' }, actions.emojiOf(idea.authorId)),
          h('span', null, actions.nameOf(idea.authorId)),
          idea.demo ? h('span', { className: 'dw-chip dw-chip--demo' }, t('demoTag')) : null,
          h('span', { className: 'dw-spacer' }),
          h('span', { className: 'dw-note__time' }, relTime(idea.createdAt, lang)),
        ),
        h('p', { className: 'dw-note__text is-clamped' }, idea.text),
        h(
          'div',
          { className: 'dw-note__foot' },
          reactions.map((reaction) =>
            h(
              'button',
              {
                key: reaction.kind,
                type: 'button',
                className: cx('dw-react', mine(reaction.kind) && 'is-mine', stamp === reaction.kind && 'is-stamping'),
                'aria-pressed': mine(reaction.kind),
                onClick: (event) => {
                  event.stopPropagation();
                  press(reaction.kind);
                },
                title: reaction.label,
              },
              h('span', { 'aria-hidden': 'true' }, reaction.icon),
              h('span', { className: 'dw-react__count' }, String(idea.reactions?.[reaction.kind]?.count ?? 0)),
            ),
          ),
        ),
      );
    }

    /* 便签详情：点击任何一张便签后，在一张更大的棉纸卡上完整阅读 */
    function IdeaDetailSheet({ idea, t, lang, me, actions, onClose }) {
      const [editing, setEditing] = useState(false);
      const [draft, setDraft] = useState(idea.text);
      const [armed, setArmed] = useState(false);
      const mine = Boolean(me && Array.isArray(idea.reactions?.fire?.by) && idea.reactions.fire.by.includes(me.id));

      useEffect(() => {
        setDraft(idea.text);
        setEditing(false);
        setArmed(false);
      }, [idea.id]);

      useEffect(() => {
        if (!armed) return undefined;
        const timer = setTimeout(() => setArmed(false), 3200);
        return () => clearTimeout(timer);
      }, [armed]);

      function save() {
        const next = draft.trim();
        if (!next || next === idea.text) {
          setEditing(false);
          return;
        }
        actions.updateIdea(idea, { text: next }).then(() => setEditing(false)).catch(() => {});
      }

      return h(
        React.Fragment,
        null,
        h('div', { className: 'dw-scrim', onClick: onClose, 'aria-hidden': 'true' }),
        h(
          'div',
          {
            className: 'dw-card dw-card--idea dw-in',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'dw-idea-detail-title',
          },
          h('h2', { className: 'dw-sr-only', id: 'dw-idea-detail-title' }, t('ideaDetailTitle')),
          h(
            'header',
            { className: 'dw-idea-detail__head' },
            h('span', { className: 'dw-idea-detail__face', 'aria-hidden': 'true' }, actions.emojiOf(idea.authorId)),
            h(
              'div',
              { className: 'dw-idea-detail__who' },
              h('strong', null, actions.nameOf(idea.authorId)),
              h(
                'span',
                { className: 'dw-idea-detail__meta' },
                fullTime(idea.createdAt, lang),
                idea.demo ? h('span', { className: 'dw-chip dw-chip--demo' }, t('demoTag')) : null,
                idea.pinned ? h('span', { className: 'dw-chip' }, t('pinned')) : null,
              ),
            ),
            h(
              'button',
              { type: 'button', className: 'dw-close', onClick: onClose, 'aria-label': t('close') },
              '×',
            ),
          ),
          h(
            'div',
            { className: 'dw-idea-detail__body' },
            editing
              ? h(
                  'div',
                  { className: 'dw-idea-detail__editor-wrap' },
                  h('textarea', {
                    className: 'dw-textarea dw-idea-detail__editor',
                    value: draft,
                    maxLength: 2000,
                    autoFocus: true,
                    'aria-label': t('edit'),
                    onChange: (event) => setDraft(event.target.value),
                  }),
                  h(
                    'div',
                    { className: cx('dw-counter', textLength(draft) >= 1800 && 'is-near-limit') },
                    `${textLength(draft)} / 2000`,
                  ),
                )
              : h('p', { className: 'dw-idea-detail__text' }, idea.text),
          ),
          editing
            ? h(
                'footer',
                { className: 'dw-idea-detail__foot dw-idea-detail__foot--edit' },
                h(Strike, { label: t('cancel'), onClick: () => setEditing(false) }),
                h(Strike, { label: t('save'), primary: true, onClick: save }),
              )
            : h(
                'footer',
                { className: 'dw-idea-detail__foot' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: cx('dw-react', 'dw-react--detail', mine && 'is-mine'),
                    'aria-pressed': mine,
                    onClick: () => actions.reactIdea(idea, 'fire'),
                    title: t('fire'),
                  },
                  h('span', { 'aria-hidden': 'true' }, '🔥'),
                  h('span', { className: 'dw-react__count' }, String(idea.reactions?.fire?.count ?? 0)),
                ),
                h('span', { className: 'dw-spacer' }),
                h(
                  'button',
                  { type: 'button', className: 'dw-linkbtn', onClick: () => actions.togglePin(idea) },
                  idea.pinned ? t('unpin') : t('pin'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dw-linkbtn',
                    onClick: () => {
                      setDraft(idea.text);
                      setEditing(true);
                    },
                  },
                  t('edit'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: cx('dw-linkbtn', 'dw-linkbtn--danger', armed && 'is-armed'),
                    onClick: () => {
                      if (armed) void actions.deleteIdea(idea);
                      else setArmed(true);
                    },
                  },
                  armed ? t('confirmDelete') : t('delete'),
                ),
              ),
        ),
      );
    }

    function IdeasSection({ data, t, lang, me, actions, onCompose, onDemo }) {
      function drawOne() {
        const pool = data.ideas;
        if (pool.length === 0) {
          actions.toast(t('emptyIdeasTitle'));
          return;
        }
        const pick = pool[Math.floor(Math.random() * pool.length)];
        actions.openIdea(pick.id);
      }
      return h(
        'section',
        { className: 'dw-section dw-section--ideas dw-in' },
        h(SectionHead, {
          title: t('ideas'),
          tools: [
            h('button', { key: 'draw', type: 'button', className: 'dw-btn dw-btn--small dw-btn--quiet', onClick: drawOne }, t('drawIdea')),
            h('button', { key: 'add', type: 'button', className: 'dw-btn dw-btn--small', onClick: () => onCompose('idea') }, `＋ ${t('addIdea')}`),
          ],
        }),
        data.ideas.length === 0
          ? h(EmptyBox, {
              title: t('emptyIdeasTitle'),
              desc: t('emptyIdeasDesc'),
              actions: [
                h(Strike, { key: 'add', label: `＋ ${t('addIdea')}`, primary: true, onClick: () => onCompose('idea') }),
                h(Strike, { key: 'demo', label: t('loadDemo'), onClick: onDemo }),
              ],
            })
          : h(
              'div',
              { className: 'dw-notes' },
              data.ideas.map((idea) =>
                h(NoteCard, {
                  key: idea.id,
                  idea,
                  t,
                  lang,
                  me,
                  actions,
                }),
              ),
            ),
      );
    }

                /* ------------------------------------------------------------ 待办 */
    const TODO_PREFS_KEY = 'ding-wall.todos.prefs.v1';
    const TODO_STATUSES = ['todo', 'doing', 'done'];

    /** 本机只留「卡片顺序」；隐藏清单改为存在墙上、全员共享。 */
    function loadTodoPrefs() {
      try {
        const raw = window.localStorage.getItem(TODO_PREFS_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        const order = parsed && parsed.order && typeof parsed.order === 'object' ? parsed.order : {};
        const hiddenLines = parsed && Array.isArray(parsed.hiddenLines) ? parsed.hiddenLines.filter((key) => typeof key === 'string') : [];
        return { order, hiddenLines };
      } catch {
        return { order: {}, hiddenLines: [] };
      }
    }

    function saveTodoPrefs(prefs) {
      try {
        window.localStorage.setItem(TODO_PREFS_KEY, JSON.stringify(prefs));
      } catch {
        /* 隐私模式或配额满：只在本次会话里生效 */
      }
    }

    function todoLineStatuses(todo) {
      const text = String(todo.text || '');
      const source = Array.isArray(todo.lineStatuses) ? todo.lineStatuses : [];
      const fallback = TODO_STATUSES.includes(todo.status) ? todo.status : 'todo';
      return text.split('\n').map((line, index) => (TODO_STATUSES.includes(source[index]) ? source[index] : fallback));
    }

    /** 隐藏的粒度是「某张卡的某一行」，用 卡片 id + 行文本 当键，编辑别的行不会串。 */
    function todoLineKey(todoId, text) {
      return `${todoId}\u0000${text}`;
    }

    function hiddenEntryOf(todo, line) {
      return { todoId: todo.id, text: line };
    }

    /** 四象限 picker：合成器和待办编辑里共用。 */
    function QuadrantPicker({ t, value, onChange }) {
      return h(
        'div',
        { className: 'dw-quadrant-picker', role: 'radiogroup', 'aria-label': t('quadrantLabel') },
        TODO_QUADRANTS.map((quad) => {
          const active = (value || 'plan') === quad.id;
          return h(
            'button',
            {
              key: quad.id,
              type: 'button',
              role: 'radio',
              'aria-checked': active,
              className: cx('dw-quadrant-pick', `dw-quadrant-pick--${quad.id}`, active && 'is-active'),
              onClick: () => onChange(quad.id),
            },
            h('span', { className: 'dw-quadrant-pick__dot', 'aria-hidden': 'true' }),
            h(
              'span',
              { className: 'dw-quadrant-pick__copy' },
              h('strong', null, t(quad.labelKey)),
              h('small', null, t(quad.hintKey)),
            ),
          );
        }),
      );
    }

    function TodosSection({ data, t, lang, me, actions, onCompose }) {
      const [editingId, setEditingId] = useState(null);
      const [draft, setDraft] = useState('');
      const [armed, setArmed] = useState(null);
      const [openHidden, setOpenHidden] = useState('');
      const [editQuadrant, setEditQuadrant] = useState('plan');
      const [menu, setMenu] = useState(null);
      const [drag, setDrag] = useState(null);
      const [dropKey, setDropKey] = useState('');
      const [dropQuadrant, setDropQuadrant] = useState('');
      const [pickedAuthor, setPickedAuthor] = useState(null);
      const [prefs, setPrefs] = useState(loadTodoPrefs);
      const [optimisticHidden, setOptimisticHidden] = useState(null);
      const migrated = useRef(false);
      const seedEntries = useRef(
        loadTodoPrefs()
          .hiddenLines.map((key) => {
            const index = key.indexOf('\u0000');
            return index > 0 ? { todoId: key.slice(0, index), text: key.slice(index + 1) } : null;
          })
          .filter(Boolean),
      );
      const statuses = {
        todo: { label: t('statusTodo'), glyph: '○', next: 'doing' },
        doing: { label: t('statusDoing'), glyph: '◐', next: 'done' },
        done: { label: t('statusDone'), glyph: '✓', next: 'todo' },
      };

      const meId = me ? me.id : '';
      const rawMembers = Array.isArray(data.members) ? data.members : [];
      const baseMembers = rawMembers.length
        ? rawMembers
        : [{ id: meId || '__me', name: me && me.name ? me.name : t('anonymous'), emoji: me && me.emoji ? me.emoji : '◌' }];
      const knownMemberIds = new Set(baseMembers.map((member) => member.id));
      const photoTodos = [...new Set(data.todos.map((todo) => todo.authorId).filter((id) => id && !knownMemberIds.has(id)))];
      const extraMembers = photoTodos.map((id) => {
        const member = actions.memberOf ? actions.memberOf(id) : null;
        return { id, name: member ? member.name : actions.nameOf(id), emoji: member ? member.emoji : '◌' };
      });
      const allMembers = [...baseMembers, ...extraMembers];
      const memberList = meId
        ? allMembers.slice().sort((a, b) => (b.id === meId ? 1 : 0) - (a.id === meId ? 1 : 0))
        : allMembers;
      // 默认永远选本地登录的本人；只有本人明确点过别人的名片才临时切过去。
      // pickedAuthor 记住「是在哪个 meId 下点的」，登录身份一换就自动失效回到本人。
      const pickedAuthorId =
        pickedAuthor && pickedAuthor.forMe === meId && memberList.some((member) => member.id === pickedAuthor.id)
          ? pickedAuthor.id
          : '';
      const ownBoardId = meId && memberList.some((member) => member.id === meId) ? meId : '';
      const selectedAuthorId = pickedAuthorId || ownBoardId || (memberList[0] ? memberList[0].id : '');
      const wallEntries = Array.isArray(data.hidden) ? data.hidden : [];
      const entries = optimisticHidden || (data.hideRecord ? wallEntries : seedEntries.current);
      const hiddenSet = new Set(entries.map((entry) => todoLineKey(entry.todoId || '', entry.text || '')));
      const orderIds = (prefs.order && prefs.order[meId]) || [];

      // 旧版本把隐藏存在本机：墙上还没有共享记录时，把本机那份迁上去一次。
      useEffect(() => {
        if (migrated.current) return;
        if (!data) return;
        if (data.hideRecord || seedEntries.current.length === 0) {
          migrated.current = true;
          return;
        }
        migrated.current = true;
        applyHidden(seedEntries.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [data]);

      // 右键菜单：点别处或滚动就收起来。
      useEffect(() => {
        if (!menu) return undefined;
        const close = () => setMenu(null);
        document.addEventListener('click', close);
        document.addEventListener('scroll', close, true);
        return () => {
          document.removeEventListener('click', close);
          document.removeEventListener('scroll', close, true);
        };
      }, [menu]);

      function selectMember(memberId) {
        setPickedAuthor(memberId === meId ? null : { id: memberId, forMe: meId });
        setEditingId(null);
        setDraft('');
        setArmed(null);
        setOpenHidden('');
        setMenu(null);
        setDrag(null);
        setDropKey('');
        setDropQuadrant('');
      }

      function cacheHiddenToLocal(next) {
        saveTodoPrefs({ ...prefs, hiddenLines: next.map((entry) => todoLineKey(entry.todoId, entry.text)) });
      }

      function applyHidden(next) {
        const seen = new Set();
        const unique = [];
        for (const entry of next) {
          if (!entry || !entry.todoId || !entry.text) continue;
          const key = todoLineKey(entry.todoId, entry.text);
          if (seen.has(key)) continue;
          seen.add(key);
          unique.push({ todoId: entry.todoId, text: entry.text });
        }
        setOptimisticHidden(unique);
        cacheHiddenToLocal(unique);
        Promise.resolve(actions.saveHidden(unique))
          .catch(() => {})
          .finally(() => setOptimisticHidden(null));
      }

      function hideLines(todo, lines) {
        const additions = lines
          .filter((line) => line.trim() !== '')
          .map((line) => hiddenEntryOf(todo, line));
        if (additions.length === 0) return;
        applyHidden(entries.concat(additions));
        setMenu(null);
      }

      function unhideLine(todo, line) {
        const key = todoLineKey(todo.id, line);
        applyHidden(entries.filter((entry) => todoLineKey(entry.todoId, entry.text) !== key));
      }

      // 每张卡可见的行（被隐藏的行只是不画出来，原文和行状态都不动）。
      function visibleRows(todo) {
        const text = String(todo.text || '');
        const statusesOfLines = todoLineStatuses(todo);
        return text
          .split('\n')
          .map((line, index) => ({ line, index, status: statusesOfLines[index] }))
          .filter((row) => row.line.trim() === '' || !hiddenSet.has(todoLineKey(todo.id, row.line)));
      }

      /** 这张卡被隐藏的行（顺序与原文一致）。 */
      function hiddenRowsOf(todo) {
        const statusesOfLines = todoLineStatuses(todo);
        const rows = [];
        String(todo.text || '')
          .split('\n')
          .forEach((line, index) => {
            if (line.trim() === '') return;
            if (!hiddenSet.has(todoLineKey(todo.id, line))) return;
            rows.push({ line, index, status: statusesOfLines[index] });
          });
        return rows;
      }

      const orderedTodos = data.todos.slice().sort((a, b) => {
        const indexA = orderIds.indexOf(a.id);
        const indexB = orderIds.indexOf(b.id);
        if (indexA !== -1 && indexB !== -1) return indexA - indexB;
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;
        return Date.parse(b.createdAt) - Date.parse(a.createdAt);
      });
      const selectedMember = memberList.find((member) => member.id === selectedAuthorId) || memberList[0] || null;
      const isOwnBoard = Boolean(meId && selectedAuthorId === meId);
      const selectedTodos = orderedTodos.filter((todo) => todo.authorId === selectedAuthorId);

      /* ---------------- 拖动：卡片（只拖自己的）与卡内行 ---------------- */

      function canDragCard(todo) {
        return Boolean(meId && todo.authorId === meId);
      }

      function beginCardDrag(event, todo) {
        if (!canDragCard(todo)) return;
        event.stopPropagation();
        setDrag({ kind: 'card', id: todo.id });
        try {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', todo.id);
        } catch {
          /* 个别浏览器限制：忽略 */
        }
      }

      function overCard(event, todo) {
        if (!drag || drag.kind !== 'card' || drag.id === todo.id) return;
        event.preventDefault();
        event.stopPropagation();
        const sourceTodo = data.todos.find((item) => item.id === drag.id);
        const targetQuadrant = quadrantOfTodo(todo);
        if (sourceTodo && quadrantOfTodo(sourceTodo) !== targetQuadrant) {
          if (dropQuadrant !== targetQuadrant) setDropQuadrant(targetQuadrant);
        } else if (dropQuadrant) {
          setDropQuadrant('');
        }
        if (dropKey !== todo.id) setDropKey(todo.id);
      }

      function dropOnCard(event, todo) {
        event.preventDefault();
        event.stopPropagation();
        const source = drag;
        setDrag(null);
        setDropKey('');
        setDropQuadrant('');
        if (!source || source.kind !== 'card' || source.id === todo.id) return;
        const sourceTodo = data.todos.find((item) => item.id === source.id);
        const targetQuadrant = quadrantOfTodo(todo);
        if (sourceTodo && quadrantOfTodo(sourceTodo) !== targetQuadrant) {
          void actions.updateTodo(sourceTodo, { quadrant: targetQuadrant });
        }
        const next = orderedTodos.map((item) => item.id).filter((id) => id !== source.id);
        const index = next.indexOf(todo.id);
        if (index < 0) return;
        next.splice(index, 0, source.id);
        const nextPrefs = { ...prefs, order: { ...prefs.order, [meId]: next } };
        setPrefs(nextPrefs);
        saveTodoPrefs({ ...nextPrefs, hiddenLines: entries.map((entry) => todoLineKey(entry.todoId, entry.text)) });
      }

      function overQuadrant(event, quadrant) {
        if (!drag || drag.kind !== 'card') return;
        if (event.target.closest('.dw-todo')) return;
        const sourceTodo = data.todos.find((item) => item.id === drag.id);
        if (!sourceTodo || quadrantOfTodo(sourceTodo) === quadrant) return;
        event.preventDefault();
        if (dropQuadrant !== quadrant) {
          setDropQuadrant(quadrant);
          setDropKey('');
        }
      }

      function leaveQuadrant(event, quadrant) {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        setDropQuadrant((current) => (current === quadrant ? '' : current));
      }

      function dropOnQuadrant(event, quadrant) {
        event.preventDefault();
        const source = drag;
        setDrag(null);
        setDropKey('');
        setDropQuadrant('');
        if (!source || source.kind !== 'card') return;
        const sourceTodo = data.todos.find((item) => item.id === source.id);
        if (!sourceTodo || quadrantOfTodo(sourceTodo) === quadrant) return;
        const next = orderedTodos.map((item) => item.id).filter((id) => id !== source.id);
        const firstInQuadrant = selectedTodos.find((item) => quadrantOfTodo(item) === quadrant);
        const index = firstInQuadrant ? next.indexOf(firstInQuadrant.id) : -1;
        if (index >= 0) next.splice(index, 0, source.id);
        else next.push(source.id);
        const nextPrefs = { ...prefs, order: { ...prefs.order, [meId]: next } };
        setPrefs(nextPrefs);
        saveTodoPrefs({ ...nextPrefs, hiddenLines: entries.map((entry) => todoLineKey(entry.todoId, entry.text)) });
        void actions.updateTodo(sourceTodo, { quadrant });
      }

      function canMoveLines(todo) {
        return Boolean(meId && todo.authorId === meId) && editingId !== todo.id;
      }

      function beginLineDrag(event, todo, index) {
        if (!canMoveLines(todo)) return;
        event.stopPropagation();
        setDrag({ kind: 'line', id: todo.id, index });
        try {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', String(index));
        } catch {
          /* 个别浏览器限制：忽略 */
        }
      }

      function overLine(event, todo, index) {
        if (!drag || drag.kind !== 'line' || drag.id !== todo.id || drag.index === index) return;
        event.preventDefault();
        const key = `${todo.id}:${index}`;
        if (dropKey !== key) setDropKey(key);
      }

      function dropOnLine(event, todo, index) {
        event.preventDefault();
        const source = drag;
        setDrag(null);
        setDropKey('');
        if (!source || source.kind !== 'line' || source.id !== todo.id || source.index === index) return;
        void moveLine(todo, source.index, index);
      }

      /** 行序改动写回墙：text 与 lineStatuses 一起重排，别的客户端也看到新顺序。 */
      function moveLine(todo, from, to) {
        const lines = String(todo.text || '').split('\n');
        if (from < 0 || to < 0 || from >= lines.length || to >= lines.length) return undefined;
        const insertAt = from < to ? to - 1 : to;
        const nextLines = lines.slice();
        const nextStatuses = todoLineStatuses(todo).slice();
        const movedLine = nextLines.splice(from, 1)[0];
        const movedStatus = nextStatuses.splice(from, 1)[0];
        nextLines.splice(insertAt, 0, movedLine);
        nextStatuses.splice(insertAt, 0, movedStatus);
        return actions.updateTodo(todo, { text: nextLines.join('\n'), lineStatuses: nextStatuses });
      }

      function endDrag() {
        setDrag(null);
        setDropKey('');
        setDropQuadrant('');
      }

      function startEdit(todo) {
        setDraft(todo.text);
        setEditQuadrant(quadrantOfTodo(todo));
        setEditingId(todo.id);
        setArmed(null);
      }

      function saveEdit(todo) {
        const next = draft.trim();
        const nextQuadrant = TODO_QUADRANTS.some((item) => item.id === editQuadrant) ? editQuadrant : quadrantOfTodo(todo);
        setEditingId(null);
        setArmed(null);
        if (!next) return;
        if (next === todo.text && nextQuadrant === quadrantOfTodo(todo)) return;
        void actions.updateTodo(todo, { text: next, quadrant: nextQuadrant });
      }

      function renderCard(todo) {
        const editing = editingId === todo.id;
        const draggableCard = canDragCard(todo);
        const movableLines = canMoveLines(todo);
        const rows = visibleRows(todo);
        const hiddenRows = hiddenRowsOf(todo);
        const hiddenOpen = openHidden === todo.id;
        const draggingCard = Boolean(drag && drag.kind === 'card' && drag.id === todo.id);
        return h(
          'article',
          {
            key: todo.id,
            className: cx(
              'dw-todo',
              todo.status === 'done' && 'is-done',
              draggableCard && 'is-draggable',
              draggingCard && 'is-dragging',
              dropKey === todo.id && 'is-drop-target',
            ),
            draggable: draggableCard && !editing,
            onDragStart: (event) => {
              if (event.target.closest('button, textarea, input, select, a, .dw-todo__line-grip, .dw-todo__grip')) {
                if (!event.target.closest('.dw-todo__line-grip, .dw-todo__grip')) event.preventDefault();
                return;
              }
              beginCardDrag(event, todo);
            },
            onDragEnd: endDrag,
            onDragOver: (event) => overCard(event, todo),
            onDragLeave: () => setDropKey((current) => (current === todo.id ? '' : current)),
            onDrop: (event) => dropOnCard(event, todo),
          },
          h(
            'div',
            { className: 'dw-todo__top' },
            h('span', { className: 'dw-face-mini', 'aria-hidden': 'true' }, actions.emojiOf(todo.authorId)),
            h('span', null, actions.nameOf(todo.authorId)),
            h(
              'button',
              {
                type: 'button',
                className: cx('dw-todo__hidden-toggle', hiddenOpen && 'is-open'),
                onClick: () => {
                  if (hiddenRows.length === 0) {
                    actions.toast(t('hiddenEmpty'));
                    return;
                  }
                  setOpenHidden((current) => (current === todo.id ? '' : todo.id));
                },
                title: t('hiddenHint'),
              },
              hiddenOpen ? t('backToTodos') : `${t('showHiddenList')} (${hiddenRows.length})`,
            ),
            todo.demo ? h('span', { className: 'dw-chip dw-chip--demo' }, t('demoTag')) : null,
            h('span', { className: 'dw-spacer' }),
            h('span', { className: 'dw-note__time' }, relTime(todo.createdAt, lang)),
          ),
          editing
            ? h(
                'div',
                { className: 'dw-editor' },
                h('textarea', {
                  className: 'dw-textarea',
                  value: draft,
                  maxLength: 2000,
                  'aria-label': t('edit'),
                  onChange: (event) => setDraft(event.target.value),
                }),
                h(
                  'div',
                  { className: cx('dw-counter', textLength(draft) >= 1800 && 'is-near-limit') },
                  `${textLength(draft)} / 2000`,
                ),
                h(
                  'div',
                  { className: 'dw-field dw-quadrant-field' },
                  h('span', { className: 'dw-field__label' }, t('quadrantLabel')),
                  h(QuadrantPicker, { t, value: editQuadrant, onChange: setEditQuadrant }),
                ),
                h(
                  'div',
                  { className: 'dw-form-foot', style: { marginTop: 0, paddingTop: 0, borderTop: 0 } },
                  h(Strike, { label: t('cancel'), onClick: () => setEditingId(null) }),
                  h(Strike, { label: t('save'), primary: true, onClick: () => saveEdit(todo) }),
                ),
              )
            : h(
                'div',
                { className: 'dw-todo__text' },
                rows.map((row) => {
                  if (row.line.trim() === '') {
                    return h('div', {
                      key: `blank-${row.index}`,
                      className: 'dw-todo__line is-blank',
                      onDragOver: (event) => overLine(event, todo, row.index),
                      onDrop: (event) => dropOnLine(event, todo, row.index),
                    }, '\u00a0');
                  }
                  const statusMeta = statuses[row.status] || statuses.todo;
                  const lineKey = `${todo.id}:${row.index}`;
                  const draggingLine = Boolean(drag && drag.kind === 'line' && drag.id === todo.id && drag.index === row.index);
                  return h(
                    'div',
                    {
                      key: row.index,
                      className: cx(
                        'dw-todo__line',
                        row.status === 'doing' && 'is-doing',
                        row.status === 'done' && 'is-done',
                        draggingLine && 'is-dragging',
                        dropKey === lineKey && 'is-drop-target',
                      ),
                      onDragOver: (event) => overLine(event, todo, row.index),
                      onDragLeave: () => setDropKey((current) => (current === lineKey ? '' : current)),
                      onDrop: (event) => dropOnLine(event, todo, row.index),
                      onContextMenu: (event) => {
                        event.preventDefault();
                        const section = event.currentTarget.closest('.dw-section--todos');
                        const sectionRect = section
                          ? section.getBoundingClientRect()
                          : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
                        const menuWidth = 158;
                        const menuHeight = 96;
                        const rawX = event.clientX - sectionRect.left;
                        const rawY = event.clientY - sectionRect.top;
                        const minX = Math.max(0, 8 - sectionRect.left);
                        const maxX = Math.max(minX, Math.min(sectionRect.width - menuWidth - 8, window.innerWidth - menuWidth - 8 - sectionRect.left));
                        const minY = Math.max(0, 8 - sectionRect.top);
                        const maxY = Math.max(minY, Math.min(sectionRect.height - menuHeight - 8, window.innerHeight - menuHeight - 8 - sectionRect.top));
                        setMenu({
                          todoId: todo.id,
                          text: row.line,
                          x: Math.max(minX, Math.min(rawX, maxX)),
                          y: Math.max(minY, Math.min(rawY, maxY)),
                        });
                      },
                    },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: cx('dw-todo__status', `is-${row.status}`),
                        title: `${statusMeta.label} · ${t('cycleStatus')}`,
                        'aria-label': `${statusMeta.label} · ${t('cycleStatus')}`,
                        onClick: (event) => {
                          event.stopPropagation();
                          const nextStatuses = todoLineStatuses(todo);
                          nextStatuses[row.index] = statusMeta.next;
                          void actions.updateTodo(todo, { lineStatuses: nextStatuses });
                        },
                      },
                      h('span', { 'aria-hidden': 'true' }, statusMeta.glyph),
                    ),
                    h('span', { className: 'dw-todo__line-text' }, row.line),
                    movableLines
                      ? h(
                          'span',
                          {
                            className: 'dw-todo__line-grip',
                            draggable: true,
                            'aria-hidden': 'true',
                            title: t('dragLineHint'),
                            onDragStart: (event) => beginLineDrag(event, todo, row.index),
                            onDragEnd: endDrag,
                          },
                          '≡',
                        )
                      : null,
                  );
                }),
                hiddenOpen && hiddenRows.length > 0
                  ? h(
                      'div',
                      { className: 'dw-hidden-list' },
                      hiddenRows.map((row) =>
                        h(
                          'div',
                          { key: `hidden-${row.index}`, className: 'dw-hidden-row' },
                          h('span', { className: 'dw-hidden-row__text' }, row.line),
                          h('button', { type: 'button', className: 'dw-linkbtn', onClick: () => unhideLine(todo, row.line) }, t('unhide')),
                        ),
                      ),
                    )
                  : null,
              ),
          h(
            'div',
            { className: 'dw-todo__foot' },
            h(Strike, { label: t('edit'), onClick: () => startEdit(todo) }),
            h(Strike, {
              label: armed === todo.id ? t('confirmDelete') : t('delete'),
              onClick: () => {
                if (armed === todo.id) {
                  setArmed(null);
                  void actions.deleteTodo(todo);
                } else {
                  setArmed(todo.id);
                }
              },
            }),
            draggableCard
              ? h(
                  'span',
                  {
                    className: 'dw-todo__grip',
                    'aria-hidden': 'true',
                    title: t('dragHint'),
                    draggable: true,
                    onDragStart: (event) => beginCardDrag(event, todo),
                    onDragEnd: endDrag,
                  },
                  '⋮⋮',
                )
              : null,
          ),
        );
      }

      function renderQuadrant(quad) {
        const items = selectedTodos.filter((todo) => quadrantOfTodo(todo) === quad.id);
        return h(
          'div',
          {
            key: quad.id,
            className: cx('dw-quadrant', `dw-quadrant--${quad.id}`, dropQuadrant === quad.id && 'is-drop-target'),
          },
          h(
            'div',
            { className: 'dw-quadrant__head' },
            h(
              'div',
              { className: 'dw-quadrant__heading' },
              h(
                'span',
                { className: 'dw-quadrant__kicker' },
                h('span', { className: 'dw-quadrant__dot', 'aria-hidden': 'true' }),
                t(quad.hintKey),
              ),
              h('h3', { className: 'dw-quadrant__title' }, t(quad.labelKey)),
            ),
            h('span', { className: 'dw-quadrant__count' }, String(items.length)),
            isOwnBoard
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'dw-quadrant__add',
                    onClick: () => onCompose('todo', quad.id),
                    title: t('addHere'),
                    'aria-label': `${t('addHere')} · ${t(quad.labelKey)}`,
                  },
                  '＋',
                )
              : null,
          ),
          dropQuadrant === quad.id
            ? h('span', { className: 'dw-quadrant__drop', role: 'status' }, t('dropHere'))
            : null,
          h(
            'div',
            {
              className: 'dw-quadrant__scroll',
              onDragOver: (event) => overQuadrant(event, quad.id),
              onDragLeave: (event) => leaveQuadrant(event, quad.id),
              onDrop: (event) => dropOnQuadrant(event, quad.id),
            },
            items.length > 0
              ? items.map(renderCard)
              : isOwnBoard
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dw-quadrant__empty',
                      onClick: () => onCompose('todo', quad.id),
                    },
                    h('span', { className: 'dw-quadrant__empty-plus', 'aria-hidden': 'true' }, '＋'),
                    h('strong', null, t('matrixEmpty')),
                    h('small', null, t('matrixAddHere')),
                  )
                : h(
                    'div',
                    { className: 'dw-quadrant__empty is-readonly' },
                    h('strong', null, t('matrixEmpty')),
                  ),
          ),
        );
      }

      const menuTodo = menu ? data.todos.find((todo) => todo.id === menu.todoId) : null;

      return h(
        'section',
        { className: 'dw-section dw-section--todos dw-in' },
        h(SectionHead, {
          title: t('todos'),
          tools: isOwnBoard
            ? [
                h(
                  'button',
                  { key: 'add', type: 'button', className: 'dw-btn dw-btn--small', onClick: () => onCompose('todo') },
                  `＋ ${t('addTodo')}`,
                ),
              ]
            : [],
        }),
        h(
          'div',
          { className: 'dw-people', role: 'tablist', 'aria-label': t('matrixPeople') },
          memberList.map((member) => {
            const active = member.id === selectedAuthorId;
            const mine = Boolean(meId && member.id === meId);
            const count = data.todos.filter((todo) => todo.authorId === member.id).length;
            return h(
              'button',
              {
                key: member.id,
                type: 'button',
                role: 'tab',
                'aria-selected': active,
                title: `${member.name || t('anonymous')} · ${count} ${t('todos')}`,
                className: cx('dw-person', active && 'is-active', mine && 'is-mine'),
                onClick: () => selectMember(member.id),
              },
              h('span', { className: 'dw-person__face', 'aria-hidden': 'true' }, member.emoji || '◌'),
              h('span', { className: 'dw-person__name' }, member.name || t('anonymous')),
              mine ? h('span', { className: 'dw-person__me' }, t('matrixMine')) : null,
            );
          }),
        ),
        h(
          'div',
          { key: selectedAuthorId, className: 'dw-matrix', role: 'group', 'aria-label': t('matrixLabel') },
          h(
            'div',
            { className: 'dw-matrix__axis-y', 'aria-hidden': 'true' },
            h('span', { className: 'dw-matrix__axis-arrow' }, '↑'),
            h('span', { className: 'dw-matrix__axis-name' }, t('matrixImportance')),
          ),
          h(
            'div',
            { className: 'dw-matrix__body' },
            h(
              'div',
              { className: 'dw-matrix__axis-x', 'aria-hidden': 'true' },
              h('span', null, `← ${t('matrixNotUrgent')}`),
              h('span', { className: 'dw-matrix__axis-name' }, t('matrixUrgency')),
              h('span', null, `${t('matrixUrgent')} →`),
            ),
            h('div', { className: 'dw-matrix__grid' }, TODO_QUADRANTS.map(renderQuadrant)),
            h(
              'p',
              { className: 'dw-matrix__hint' },
              isOwnBoard
                ? t('matrixHint')
                : t('matrixPeerHint').replace('{name}', selectedMember ? selectedMember.name || '' : ''),
            ),
          ),
        ),
        menuTodo
          ? h(
              'div',
              {
                className: 'dw-line-menu',
                style: { left: `${menu.x}px`, top: `${menu.y}px` },
                onClick: (event) => event.stopPropagation(),
              },
              h('button', { type: 'button', className: 'dw-menu__item', onClick: () => hideLines(menuTodo, [menu.text]) }, t('hideThis')),
              h(
                'button',
                { type: 'button', className: 'dw-menu__item', onClick: () => hideLines(menuTodo, String(menuTodo.text || '').split('\n')) },
                t('hideCard'),
              ),
            )
          : null,
      );
    }

    /* ------------------------------------------------------------ 匿名信箱 */
    function ThumbIcon({ filled }) {
      return h(
        'svg',
        {
          className: 'dw-thumb',
          viewBox: '0 0 24 24',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('path', {
          d: 'M7.3 10.4 10.3 4c.3-.7 1.4-.9 1.9-.2.3.4.4.9.2 1.4L12 9.2h5.1c1.1 0 1.9 1 1.7 2.1l-1.1 4.9a2 2 0 0 1-2 1.6H7.3',
          fill: filled ? 'currentColor' : 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinejoin: 'round',
          strokeLinecap: 'round',
        }),
        h('rect', {
          x: '2.5',
          y: '10.2',
          width: '3.3',
          height: '8.4',
          rx: '1.1',
          fill: filled ? 'currentColor' : 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
        }),
      );
    }

    function EchoDetailSheet({ opinion, t, lang, actions, onClose }) {
      const [armed, setArmed] = useState(false);
      const mine = Boolean(actions.hasEchoed(opinion));
      const moods = {
        casual: t('moodCasual'),
        suggest: t('moodSuggest'),
        worry: t('moodWorry'),
        vent: t('moodVent'),
      };

      useEffect(() => {
        setArmed(false);
      }, [opinion.id]);

      useEffect(() => {
        if (!armed) return undefined;
        const timer = setTimeout(() => setArmed(false), 3200);
        return () => clearTimeout(timer);
      }, [armed]);

      async function remove() {
        if (!armed) {
          setArmed(true);
          return;
        }
        await actions.deleteOpinion(opinion);
        onClose();
      }

      return h(
        React.Fragment,
        null,
        h('div', { className: 'dw-scrim', onClick: onClose, 'aria-hidden': 'true' }),
        h(
          'div',
          {
            className: 'dw-card dw-card--letter dw-in',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'dw-letter-detail-title',
          },
          h('h2', { className: 'dw-sr-only', id: 'dw-letter-detail-title' }, t('letterDetailTitle')),
          h(
            'header',
            { className: 'dw-echo-detail__head' },
            h('span', { className: `dw-mood dw-mood--${opinion.mood || 'casual'}` }, moods[opinion.mood] || moods.casual),
            opinion.demo ? h('span', { className: 'dw-chip dw-chip--demo' }, t('demoTag')) : null,
            h('span', { className: 'dw-spacer' }),
            h('span', { className: 'dw-echo-detail__time' }, fullTime(opinion.createdAt, lang)),
            h('button', { type: 'button', className: 'dw-close', onClick: onClose, 'aria-label': t('close') }, '×'),
          ),
          h('div', { className: 'dw-echo-detail__body' }, h('p', { className: 'dw-echo-detail__text' }, opinion.text)),
          h(
            'footer',
            { className: 'dw-echo-detail__foot' },
            h(
              'button',
              {
                type: 'button',
                className: cx('dw-react', 'dw-react--detail', mine && 'is-mine'),
                'aria-pressed': mine,
                onClick: () => actions.reactOpinion(opinion),
                title: t('echoSecond'),
              },
              h(ThumbIcon, { filled: mine }),
              h('span', { className: 'dw-react__count' }, String(opinion.reactions?.echo?.count ?? 0)),
            ),
            h('span', { className: 'dw-spacer' }),
            h(
              'button',
              {
                type: 'button',
                className: cx('dw-linkbtn', 'dw-linkbtn--danger', armed && 'is-armed'),
                onClick: () => void remove(),
              },
              armed ? t('confirmDelete') : t('delete'),
            ),
          ),
        ),
      );
    }

    function EchoSection({ data, t, lang, actions, onCompose }) {
      const [openId, setOpenId] = useState(null);
      const detail = openId ? data.opinions.find((item) => item.id === openId) || null : null;
      const moods = {
        casual: t('moodCasual'),
        suggest: t('moodSuggest'),
        worry: t('moodWorry'),
        vent: t('moodVent'),
      };

      useEffect(() => {
        if (openId && !data.opinions.some((item) => item.id === openId)) setOpenId(null);
      }, [data.opinions, openId]);

      useEffect(() => {
        if (!openId) return undefined;
        function onKeyDown(event) {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          setOpenId(null);
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
      }, [openId]);

      function drawLetter() {
        if (data.opinions.length === 0) {
          actions.toast(t('emptyLettersTitle'));
          return;
        }
        const pick = data.opinions[Math.floor(Math.random() * data.opinions.length)];
        setOpenId(pick.id);
      }

      return h(
        'section',
        { className: 'dw-section dw-section--echo dw-in' },
        h(SectionHead, {
          title: t('echo'),
          tools: [
            h('button', { key: 'draw', type: 'button', className: 'dw-btn dw-btn--small dw-btn--quiet', onClick: drawLetter }, t('drawLetter')),
            h('button', { key: 'write', type: 'button', className: 'dw-btn dw-btn--small', onClick: () => onCompose('opinion') }, `＋ ${t('writeLetter')}`),
          ],
        }),
        h(
          'div',
          { className: 'dw-mailbox' },
          h('div', { className: 'dw-slot', 'aria-hidden': 'true' }),
          data.opinions.length === 0
            ? h(EmptyBox, {
                title: t('emptyLettersTitle'),
                desc: t('emptyLettersDesc'),
                actions: [h(Strike, { key: 'write', label: t('writeLetter'), primary: true, onClick: () => onCompose('opinion') })],
              })
            : h(
                'div',
                { className: 'dw-letters' },
                data.opinions.map((opinion) =>
                  h(
                    'article',
                    {
                      key: opinion.id,
                      className: 'dw-letter',
                      role: 'button',
                      tabIndex: 0,
                      'aria-label': t('viewLetter'),
                      onClick: (event) => {
                        if (event.target.closest('button')) return;
                        setOpenId(opinion.id);
                      },
                      onKeyDown: (event) => {
                        if (event.target !== event.currentTarget) return;
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setOpenId(opinion.id);
                        }
                      },
                    },
                    h(
                      'div',
                      { className: 'dw-letter__head' },
                      h('span', { className: `dw-mood dw-mood--${opinion.mood || 'casual'}` }, moods[opinion.mood] || moods.casual),
                      opinion.demo ? h('span', { className: 'dw-chip dw-chip--demo' }, t('demoTag')) : null,
                      h('span', { className: 'dw-spacer' }),
                      h('span', null, relTime(opinion.createdAt, lang)),
                    ),
                    h('p', { className: 'dw-letter__text is-clamped' }, opinion.text),
                    h(
                      'div',
                      { className: 'dw-letter__foot' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: cx('dw-react', Boolean(actions.hasEchoed(opinion)) && 'is-mine'),
                          'aria-pressed': Boolean(actions.hasEchoed(opinion)),
                          onClick: (event) => {
                            event.stopPropagation();
                            actions.reactOpinion(opinion);
                          },
                          title: t('echoSecond'),
                        },
                        h(ThumbIcon, { filled: Boolean(actions.hasEchoed(opinion)) }),
                        h('span', { className: 'dw-react__count' }, String(opinion.reactions?.echo?.count ?? 0)),
                      ),
                    ),
                  ),
                ),
              ),
        ),
        detail
          ? h(EchoDetailSheet, {
              key: detail.id,
              opinion: detail,
              t,
              lang,
              actions,
              onClose: () => setOpenId(null),
            })
          : null,
      );
    }

    function weekdayLabels(t) {
      const raw = t('calendarWeekdays');
      const list = typeof raw === 'string' ? raw.split(',') : [];
      return list.length === 7 ? list : ['一', '二', '三', '四', '五', '六', '日'];
    }

    function monthLabelOf(year, month, lang) {
      if (lang === 'zh') return `${year} 年 ${month + 1} 月`;
      return new Date(year, month, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }

    function dayLabelOf(dateKey, lang) {
      const date = new Date(`${dateKey}T00:00:00`);
      if (!Number.isFinite(date.getTime())) return dateKey;
      return date.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', { month: 'long', day: 'numeric', weekday: 'long' });
    }

    function fillTemplate(template, values) {
      let text = String(template);
      for (const key of Object.keys(values)) text = text.split(`{${key}}`).join(String(values[key]));
      return text;
    }

    function authorNameOf(actions, t, memberId) {
      const member = actions.memberOf ? actions.memberOf(memberId) : null;
      return member ? member.name : t('calendarUnknownAuthor');
    }

    function authorFaceOf(actions, memberId) {
      const member = actions.memberOf ? actions.memberOf(memberId) : null;
      return member ? member.emoji || '◌' : '◌';
    }

    function CalendarSection({ data, t, lang, me, actions }) {
      const now = new Date();
      const todayKey = keyOfDate(now);
      const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() });
      const [sheet, setSheet] = useState(null);
      const bookings = data.bookings || [];
      const cells = useMemo(() => monthGrid(cursor.year, cursor.month), [cursor.year, cursor.month]);
      const byDate = useMemo(() => {
        const map = {};
        for (const booking of bookings) {
          if (!map[booking.date]) map[booking.date] = [];
          map[booking.date].push(booking);
        }
        return map;
      }, [bookings]);
      const monthPrefix = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}`;
      const monthCount = bookings.filter((booking) => booking.date.slice(0, 7) === monthPrefix).length;

      // 弹层自己处理 Esc：面板层的键盘监听不认识这个弹层。
      useEffect(() => {
        if (!sheet) return undefined;
        function onKeyDown(event) {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          setSheet(null);
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
      }, [sheet]);

      function shiftMonth(delta) {
        setCursor((current) => {
          const next = new Date(current.year, current.month + delta, 1);
          return { year: next.getFullYear(), month: next.getMonth() };
        });
      }

      function goToday() {
        const today = new Date();
        setCursor({ year: today.getFullYear(), month: today.getMonth() });
        setSheet({ mode: 'day', dateKey: keyOfDate(today) });
      }

      function openDay(dateKey) {
        setSheet({ mode: 'day', dateKey });
      }

      function openForm(dateKey, target) {
        setSheet({ mode: 'form', dateKey, booking: target || null });
      }

      const weekdays = weekdayLabels(t);
      const activeDate = sheet ? sheet.dateKey : '';
      return h(
        'section',
        { className: 'dw-section dw-section--calendar dw-in' },
        h(SectionHead, {
          title: t('calendar'),
          tools: [
            h('button', { key: 'today', type: 'button', className: 'dw-btn dw-btn--small dw-btn--quiet', onClick: goToday }, t('calendarToday')),
            h('button', { key: 'book', type: 'button', className: 'dw-btn dw-btn--small', onClick: () => openForm(todayKey, null) }, `＋ ${t('calendarBook')}`),
          ],
        }),
        h(
          'div',
          { className: 'dw-cal' },
          h(
            'div',
            { className: 'dw-cal__top' },
            h('span', { className: 'dw-cal__month' }, monthLabelOf(cursor.year, cursor.month, lang)),
            h('span', { className: 'dw-cal__count' }, fillTemplate(t('calendarMonthCount'), { n: monthCount })),
            h(
              'div',
              { className: 'dw-cal__nav' },
              h('button', { type: 'button', className: 'dw-cal__navbtn', onClick: () => shiftMonth(-1), 'aria-label': t('calendarPrev'), title: t('calendarPrev') }, '‹'),
              h('button', { type: 'button', className: 'dw-cal__navbtn', onClick: () => shiftMonth(1), 'aria-label': t('calendarNext'), title: t('calendarNext') }, '›'),
            ),
          ),
          h(
            'div',
            { className: 'dw-cal__week', 'aria-hidden': 'true' },
            weekdays.map((label, index) => h('span', { key: `${label}-${index}`, className: cx(index >= 5 && 'is-weekend') }, label)),
          ),
          h(
            'div',
            { className: 'dw-cal__grid', role: 'grid', 'aria-label': t('calendar') },
            cells.map((cell) => {
              const dayBookings = byDate[cell.key] || [];
              const conflict = hasConflict(dayBookings);
              const shown = dayBookings.slice(0, BOOK_CHIPS_PER_DAY);
              const hidden = dayBookings.length - shown.length;
              const label = dayBookings.length > 0 ? `${dayLabelOf(cell.key, lang)} · ${dayBookings.length}` : dayLabelOf(cell.key, lang);
              return h(
                'button',
                {
                  key: cell.key,
                  type: 'button',
                  role: 'gridcell',
                  'aria-label': label,
                  className: cx(
                    'dw-cal__cell',
                    !cell.inMonth && 'is-out',
                    cell.key === todayKey && 'is-today',
                    cell.key === activeDate && 'is-active',
                    conflict && 'has-conflict',
                  ),
                  onClick: () => openDay(cell.key),
                },
                h('span', { className: 'dw-cal__day' }, String(cell.day)),
                conflict ? h('span', { className: 'dw-cal__flag', 'aria-hidden': 'true' }, '!') : null,
                shown.length > 0
                  ? h(
                      'span',
                      { className: 'dw-cal__chips' },
                      shown.map((booking) =>
                        h(
                          'span',
                          {
                            key: booking.id,
                            className: cx('dw-cal__chip', conflictsOf(booking, dayBookings).length > 0 && 'is-conflict'),
                            title: `${rangeLabel(booking)} · ${authorNameOf(actions, t, booking.authorId)}`,
                          },
                          booking.start.replace(/^0/, ''),
                        ),
                      ),
                      hidden > 0 ? h('span', { className: 'dw-cal__more' }, `+${hidden}`) : null,
                    )
                  : null,
              );
            }),
          ),
        ),
        sheet
          ? h(BookingSheet, {
              key: `${sheet.mode}:${sheet.dateKey}:${sheet.booking ? sheet.booking.id : 'new'}`,
              t,
              lang,
              me,
              actions,
              mode: sheet.mode,
              dateKey: sheet.dateKey,
              booking: sheet.booking || null,
              bookings,
              onClose: () => setSheet(null),
              onEdit: (booking) => openForm(booking.date, booking),
              onNew: (dateKey) => openForm(dateKey, null),
            })
          : null,
      );
    }

    function BookingSheet({ t, lang, me, actions, mode, dateKey, booking, bookings, onClose, onEdit, onNew }) {
      const [form, setForm] = useState({
        date: booking ? booking.date : dateKey,
        start: booking ? booking.start : '09:00',
        end: booking ? booking.end : '10:00',
        text: booking ? booking.text : '',
      });
      const [busy, setBusy] = useState(false);
      const [error, setError] = useState('');
      const [armedId, setArmedId] = useState('');
      const dayBookings = bookingsOn(bookings, dateKey);

      function patch(next) {
        setForm((current) => ({ ...current, ...next }));
        setError('');
      }

      async function submit() {
        if (busy) return;
        if (!isDateKey(form.date)) {
          setError(t('calendarDateInvalid'));
          return;
        }
        if (minutesOf(form.end) <= minutesOf(form.start)) {
          setError(t('calendarTimeInvalid'));
          return;
        }
        const text = String(form.text || '').trim();
        if (text === '') {
          setError(t('calendarContentRequired'));
          return;
        }
        if (!me) {
          setError(t('calendarNeedIdentity'));
          return;
        }
        setBusy(true);
        setError('');
        try {
          await actions.saveBooking({ date: form.date, start: form.start, end: form.end, text }, booking || null);
          actions.toast(booking ? t('calendarUpdated') : t('calendarSaved'));
          onClose();
        } catch (err) {
          setError(String(err && err.message ? err.message : err));
        } finally {
          setBusy(false);
        }
      }

      async function remove(target) {
        if (armedId !== target.id) {
          setArmedId(target.id);
          return;
        }
        setBusy(true);
        setError('');
        try {
          await actions.deleteBooking(target);
          setArmedId('');
          actions.toast(t('calendarRemoved'));
        } catch (err) {
          setError(String(err && err.message ? err.message : err));
        } finally {
          setBusy(false);
        }
      }

      if (mode === 'day') {
        return h(
          React.Fragment,
          null,
          h('div', { className: 'dw-scrim', onClick: onClose, 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'dw-card dw-card--sheet dw-in', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dw-book-day-title' },
            h(
              'div',
              { className: 'dw-card__head' },
              h('h2', { className: 'dw-card__title', id: 'dw-book-day-title' }, dayLabelOf(dateKey, lang)),
              h('button', { type: 'button', className: 'dw-close', onClick: onClose, 'aria-label': t('close') }, '×'),
            ),
            dayBookings.length === 0
              ? h(EmptyBox, {
                  title: t('calendarEmptyDay'),
                  actions: [h(Strike, { key: 'book', label: t('calendarBookDay'), primary: true, onClick: () => onNew(dateKey) })],
                })
              : h(
                  'div',
                  { className: 'dw-booklist' },
                  dayBookings.map((item) => {
                    const conflicts = conflictsOf(item, dayBookings);
                    const mine = Boolean(me && me.id === item.authorId);
                    return h(
                      'article',
                      { key: item.id, className: cx('dw-bookrow', conflicts.length > 0 && 'is-conflict') },
                      h(
                        'div',
                        { className: 'dw-bookrow__head' },
                        h('span', { className: 'dw-bookrow__time' }, rangeLabel(item)),
                        h(
                          'span',
                          { className: 'dw-bookrow__who' },
                          `${authorFaceOf(actions, item.authorId)} ${authorNameOf(actions, t, item.authorId)}`,
                        ),
                        mine ? h('span', { className: 'dw-bookrow__mine' }, t('calendarMine')) : null,
                        h('span', { style: { flex: 1 } }),
                        conflicts.length > 0
                          ? h(
                              'span',
                              {
                                className: 'dw-bookrow__badge',
                                title: fillTemplate(t('calendarConflictWith'), {
                                  who: authorNameOf(actions, t, conflicts[0].authorId),
                                  range: rangeLabel(conflicts[0]),
                                }),
                              },
                              `${t('calendarConflict')} · ${rangeLabel(conflicts[0])}`,
                            )
                          : null,
                      ),
                      h('p', { className: 'dw-bookrow__text' }, item.text),
                      mine
                        ? h(
                            'div',
                            { className: 'dw-bookrow__foot' },
                            h('button', { type: 'button', className: 'dw-linkbtn', onClick: () => onEdit(item) }, t('edit')),
                            h(
                              'button',
                              {
                                type: 'button',
                                className: cx('dw-linkbtn', 'dw-linkbtn--danger', armedId === item.id && 'is-armed'),
                                onClick: () => remove(item),
                                disabled: busy,
                              },
                              armedId === item.id ? t('confirmDelete') : t('calendarRemove'),
                            ),
                          )
                        : null,
                    );
                  }),
                ),
            error ? h('p', { className: 'dw-error', style: { marginTop: 8 } }, error) : null,
            h(
              'div',
              { className: 'dw-form-foot' },
              h('button', { type: 'button', className: 'dw-btn dw-btn--primary', onClick: () => onNew(dateKey) }, `＋ ${t('calendarBookDay')}`),
            ),
          ),
        );
      }

      // 填写模式：一边填一边算这次会不会撞上别人。
      const ready = isDateKey(form.date) && minutesOf(form.end) > minutesOf(form.start);
      const clash = ready ? conflictsOf({ id: booking ? booking.id : '__new__', date: form.date, start: form.start, end: form.end }, bookings)[0] || null : null;
      const warning = clash
        ? fillTemplate(t('calendarConflictWarn'), { who: authorNameOf(actions, t, clash.authorId), range: rangeLabel(clash) })
        : '';
      return h(
        React.Fragment,
        null,
        h('div', { className: 'dw-scrim', onClick: onClose, 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'dw-card dw-card--sheet dw-booking-form dw-in', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dw-book-form-title' },
          h(
            'div',
            { className: 'dw-card__head' },
            h(
              'div',
              null,
              h('h2', { className: 'dw-card__title', id: 'dw-book-form-title' }, booking ? t('calendarEditTitle') : t('calendarBook')),
            ),
            h('button', { type: 'button', className: 'dw-close', onClick: onClose, 'aria-label': t('close') }, '×'),
          ),
          h(
            'div',
            { className: 'dw-field' },
            h('label', { className: 'dw-field__label', htmlFor: 'dw-book-date' }, t('calendarDate')),
            h('input', {
              id: 'dw-book-date',
              className: 'dw-input',
              type: 'date',
              value: form.date,
              onChange: (event) => patch({ date: event.target.value }),
            }),
          ),
          h(
            'div',
            { className: 'dw-time-row' },
            h(
              'div',
              { className: 'dw-field' },
              h('label', { className: 'dw-field__label', htmlFor: 'dw-book-start' }, t('calendarStart')),
              h(
                'select',
                {
                  id: 'dw-book-start',
                  className: 'dw-input dw-select',
                  value: form.start,
                  onChange: (event) => {
                    const start = event.target.value;
                    const next = { start };
                    // 开始时间挪到结束之后时，把结束顺手往后推一小时。
                    if (minutesOf(form.end) <= minutesOf(start)) {
                      const bumped = Math.min(minutesOf(start) + 60, BOOK_DAY_MINUTES - 30);
                      next.end = `${pad2(Math.floor(bumped / 60))}:${pad2(bumped % 60)}`;
                    }
                    patch(next);
                  },
                },
                timeChoices(BOOK_START_TIMES, form.start).map((value) => h('option', { key: value, value }, value)),
              ),
            ),
            h(
              'div',
              { className: 'dw-field' },
              h('label', { className: 'dw-field__label', htmlFor: 'dw-book-end' }, t('calendarEnd')),
              h(
                'select',
                {
                  id: 'dw-book-end',
                  className: 'dw-input dw-select',
                  value: form.end,
                  onChange: (event) => patch({ end: event.target.value }),
                },
                timeChoices(BOOK_END_TIMES, form.end).map((value) => h('option', { key: value, value }, value)),
              ),
            ),
          ),
          warning ? h('p', { className: 'dw-warn' }, warning) : null,
          h(
            'div',
            { className: 'dw-field' },
            h('label', { className: 'dw-field__label', htmlFor: 'dw-book-text' }, t('calendarContent')),
            h('textarea', {
              id: 'dw-book-text',
              className: 'dw-textarea',
              value: form.text,
              maxLength: 2000,
              placeholder: t('calendarContentPlaceholder'),
              onChange: (event) => patch({ text: event.target.value }),
              onKeyDown: (event) => {
                if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
                  event.preventDefault();
                  void submit();
                }
              },
            }),
            h(
              'div',
              { className: cx('dw-counter', textLength(form.text) >= 1800 && 'is-near-limit') },
              `${textLength(form.text)} / 2000`,
            ),
          ),
          error ? h('p', { className: 'dw-error', style: { marginTop: 8 } }, error) : null,
          h(
            'div',
            { className: 'dw-form-foot' },
            h('button', { type: 'button', className: 'dw-btn dw-btn--primary', onClick: submit, disabled: busy }, busy ? t('calendarSaving') : t('submit')),
          ),
        ),
      );
    }

    /* ------------------------------------------------------------ 团队心律 */
    function PulseSection({ data, t, lang, me, online }) {
      const week = useMemo(() => weekData(data, lang), [data, lang]);
      const activity = useMemo(() => memberActivity(data, online, me), [data, online, me]);
      const totalTodos = data.todos.length;
      const doneTodos = data.todos.filter((todo) => todo.status === 'done').length;
      const ratio = totalTodos === 0 ? 0 : Math.round((doneTodos / totalTodos) * 100);
      const todayCount = week.days[6] ? week.days[6].ideas + week.days[6].todos + week.days[6].opinions : 0;
      const weekTotal = week.days.reduce((sum, day) => sum + day.ideas + day.todos + day.opinions, 0);
      return h(
        'section',
        { className: 'dw-section dw-section--pulse dw-in' },
        h(SectionHead, { title: t('pulse') }),
        h(
          'div',
          { className: 'dw-pulse' },
          h(
            'div',
            { className: 'dw-pulse__head' },
            h('span', null, lang === 'zh' ? '近七日上墙' : 'Last 7 days'),
            h(
              'span',
              { className: 'dw-legend' },
              h('span', null, h('i', { className: 'dw-dot dw-dot--idea', style: { display: 'inline-block' } }), t('idea')),
              h('span', null, h('i', { className: 'dw-dot dw-dot--todo', style: { display: 'inline-block' } }), t('todo')),
              h('span', null, h('i', { className: 'dw-dot dw-dot--opinion', style: { display: 'inline-block' } }), t('opinion')),
            ),
          ),
          h(
            'div',
            { className: 'dw-week-wrap' },
            h(
              'div',
              { className: 'dw-week' },
              week.days.map((day) => {
                const total = day.ideas + day.todos + day.opinions;
                return h(
                  'div',
                  { className: 'dw-week__col', key: day.key, title: `${day.label}: ${total}` },
                  total === 0
                    ? null
                    : [
                        day.ideas ? h('div', { key: 'i', className: 'dw-week__bar dw-week__bar--ideas', style: { height: `${(day.ideas / week.max) * 100}%` } }) : null,
                        day.todos ? h('div', { key: 't', className: 'dw-week__bar dw-week__bar--todos', style: { height: `${(day.todos / week.max) * 100}%` } }) : null,
                        day.opinions ? h('div', { key: 'o', className: 'dw-week__bar dw-week__bar--opinions', style: { height: `${(day.opinions / week.max) * 100}%` } }) : null,
                      ],
                );
              }),
            ),
            h('div', { className: 'dw-week__labels' }, week.days.map((day) => h('span', { className: 'dw-week__label', key: day.key }, day.label))),
          ),
          h(
            'div',
            { className: 'dw-stats' },
            h(
              'div',
              null,
              h('div', { className: 'dw-stat__label' }, t('today')),
              h('div', { className: 'dw-stat__value' }, String(todayCount), h('span', { className: 'dw-stat__unit' }, t('sheets'))),
              h('div', { className: 'dw-stat__label', style: { marginTop: 2 } }, `${t('weekTotal')} ${weekTotal}`),
            ),
            h(
              'div',
              null,
              h('div', { className: 'dw-stat__label' }, t('completion')),
              h(
                'div',
                {
                  className: 'dw-ring',
                  style: { '--dw-ratio': `${ratio}%` },
                  role: 'progressbar',
                  'aria-valuemin': 0,
                  'aria-valuemax': 100,
                  'aria-valuenow': ratio,
                },
                h('span', { className: 'dw-ring__label' }, `${ratio}%`),
              ),
              h('div', { className: 'dw-meter' }, h('span', null, `${t('doneOf')} ${doneTodos} / ${totalTodos}`)),
            ),
          ),
          h(
            'div',
            { className: 'dw-members-wrap' },
            h('div', { className: 'dw-stat__label', style: { marginBottom: 5 } }, t('members')),
            h(
              'div',
              { className: 'dw-members' },
              activity.rows.length === 0
                ? h('div', { className: 'dw-week__label' }, t('nothing'))
                : activity.rows.slice(0, 5).map((row) =>
                    h(
                      'div',
                      { className: 'dw-member', key: row.member.id },
                      h('span', { className: 'dw-face-mini', 'aria-hidden': 'true' }, row.member.emoji || '◌'),
                      h('span', { className: 'dw-member__name' }, row.member.name + (row.isMe ? ` · ${t('online')}` : '')),
                      h('span', { className: 'dw-member__bar' }, h('i', { style: { width: `${Math.round((row.count / activity.max) * 100)}%` } })),
                      h('span', { className: 'dw-member__count' }, String(row.count)),
                      h('span', { className: cx('dw-dot', row.online ? 'dw-dot--online' : ''), title: row.online ? t('online') : '' }),
                    ),
                  ),
            ),
          ),
        ),
      );
    }

    /* ------------------------------------------------------------ 合成器 */
    function ComposerSheet({ t, lang, composer, error, busy, onClose, onChange, onSubmit }) {
      const textareaRef = useRef(null);
      const type = composer.type;
      const titles = { idea: t('composerIdeaTitle'), todo: t('composerTodoTitle'), opinion: t('composerOpinionTitle') };
      const placeholders = {
        idea: t('composerIdeaPlaceholder'),
        todo: t('composerTodoPlaceholder'),
        opinion: t('composerOpinionPlaceholder'),
      };
      const max = 2000;
      const moods = [
        { value: 'casual', label: t('moodCasual') },
        { value: 'suggest', label: t('moodSuggest') },
        { value: 'worry', label: t('moodWorry') },
        { value: 'vent', label: t('moodVent') },
      ];
      useEffect(() => {
        const timer = setTimeout(() => textareaRef.current?.focus(), 30);
        return () => clearTimeout(timer);
      }, [type]);
      return h(
        React.Fragment,
        null,
        h('div', { className: 'dw-scrim', onClick: onClose, 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'dw-card dw-card--sheet dw-in', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dw-composer-title' },
          h(
            'div',
            { className: 'dw-card__head' },
            h(
              'div',
              null,
              h('h2', { className: 'dw-card__title', id: 'dw-composer-title' }, titles[type]),
            ),
            h('button', { type: 'button', className: 'dw-close', onClick: onClose, 'aria-label': t('close') }, '×'),
          ),
          h(
            'div',
            { className: 'dw-tabs', role: 'tablist', 'aria-label': t('newPin') },
            [
              { key: 'idea', label: t('idea') },
              { key: 'todo', label: t('todo') },
              { key: 'opinion', label: t('opinion') },
            ].map((tab) =>
              h(
                'button',
                {
                  key: tab.key,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': type === tab.key,
                  className: cx('dw-tab', type === tab.key && 'is-active'),
                  onClick: () => onChange({ type: tab.key }),
                },
                tab.label,
              ),
            ),
          ),
          h(
            'div',
            { className: 'dw-field' },
            h('textarea', {
              id: 'dw-composer-text',
              ref: textareaRef,
              className: 'dw-textarea dw-composer__text',
              value: composer.text,
              maxLength: max,
              placeholder: placeholders[type],
              'aria-label': titles[type],
              onChange: (event) => onChange({ text: event.target.value }),
            }),
            h(
              'div',
              { className: cx('dw-counter', textLength(composer.text) >= max * 0.9 && 'is-near-limit') },
              `${textLength(composer.text)} / ${max}`,
            ),
          ),
          type === 'todo'
            ? h(
                'div',
                { className: 'dw-field dw-quadrant-field' },
                h('span', { className: 'dw-field__label' }, t('quadrantLabel')),
                h(QuadrantPicker, {
                  t,
                  value: composer.quadrant || 'plan',
                  onChange: (quadrant) => onChange({ quadrant }),
                }),
              )
            : null,
          type === 'opinion'
            ? h(
                'div',
                null,
                h(
                  'div',
                  { className: 'dw-field' },
                  h(
                    'div',
                    { className: 'dw-moods' },
                    moods.map((mood) =>
                      h(
                        'button',
                        {
                          key: mood.value,
                          type: 'button',
                          className: cx('dw-mood-btn', composer.mood === mood.value && 'is-active'),
                          onClick: () => onChange({ mood: mood.value }),
                        },
                        mood.label,
                      ),
                    ),
                  ),
                ),
              )
            : null,
          error ? h('p', { className: 'dw-error', style: { marginTop: 8 } }, error) : null,
          h(
            'div',
            { className: 'dw-form-foot' },
            h(
              'button',
              { type: 'button', className: 'dw-btn dw-btn--primary', onClick: onSubmit, disabled: busy },
              busy ? t('submitting') : t('submit'),
            ),
          ),
        ),
      );
    }

    /* ------------------------------------------------------------ 名片 */
    function IdentitySheet({ t, lang, me, members, busy, error, onSave, onPick, onClose }) {
      const [name, setName] = useState(me ? me.name : '');
      const [emoji, setEmoji] = useState(me ? me.emoji : EMOJIS[0]);
      const canClose = Boolean(me);
      const quick = (members || []).filter((member) => member.demo !== true && (!me || member.id !== me.id));
      return h(
        React.Fragment,
        null,
        h('div', { className: 'dw-scrim', onClick: canClose ? onClose : undefined, 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'dw-card dw-card--identity dw-in', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dw-identity-title' },
          h(
            'div',
            { className: 'dw-card__head' },
            h(
              'div',
              null,
              h('h2', { className: 'dw-card__title', id: 'dw-identity-title' }, me ? t('identityEditTitle') : t('identityTitle')),
            ),
            canClose ? h('button', { type: 'button', className: 'dw-close', onClick: onClose, 'aria-label': t('close') }, '×') : null,
          ),
          quick.length > 0 && !me
            ? h(
                'div',
                { className: 'dw-field' },
                h(
                  'div',
                  { className: 'dw-moods' },
                  quick.map((member) =>
                    h(
                      'button',
                      { key: member.id, type: 'button', className: 'dw-mood-btn', onClick: () => onPick(member) },
                      `${member.emoji || '◌'} ${member.name}`,
                    ),
                  ),
                ),
              )
            : null,
          h(
            'div',
            { className: 'dw-field' },
            h('input', {
              id: 'dw-identity-name',
              className: 'dw-input',
              value: name,
              maxLength: 24,
              placeholder: t('namePlaceholder'),
              'aria-label': t('nameLabel'),
              onChange: (event) => setName(event.target.value),
            }),
          ),
          h(
            'div',
            { className: 'dw-field' },
            h(
              'div',
              { className: 'dw-emoji-grid', role: 'radiogroup', 'aria-label': t('emojiLabel') },
              EMOJIS.map((face) =>
                h(
                  'button',
                  {
                    key: face,
                    type: 'button',
                    role: 'radio',
                    'aria-checked': emoji === face,
                    className: cx('dw-emoji', emoji === face && 'is-active'),
                    onClick: () => setEmoji(face),
                  },
                  face,
                ),
              ),
            ),
          ),
          error ? h('p', { className: 'dw-error', style: { marginTop: 8 } }, error) : null,
          h(
            'div',
            { className: 'dw-form-foot' },
            h(
              'button',
              { type: 'button', className: 'dw-btn dw-btn--primary', disabled: busy, onClick: () => onSave({ name, emoji }) },
              busy ? t('identitySaving') : me ? t('save') : t('identitySubmit'),
            ),
          ),
        ),
      );
    }

    /* ------------------------------------------------------------ 连接团队墙 */
    function ConnectionSheet({ t, lang, serverHost, code, busy, error, onCode, onSubmit }) {
      return h(
        React.Fragment,
        null,
        h('div', { className: 'dw-scrim', 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'dw-card dw-in', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dw-connect-title' },
          h(
            'div',
            { className: 'dw-card__head' },
            h(
              'div',
              null,
              h('h2', { className: 'dw-card__title', id: 'dw-connect-title' }, t('connectTitle')),
            ),
            null,
          ),
          serverHost
            ? h('p', { className: 'dw-hint', style: { marginTop: 6 } }, `${t('connectTarget')}${serverHost}`)
            : null,
          h(
            'div',
            { className: 'dw-field', style: { marginTop: 12 } },
            h('input', {
              id: 'dw-access-code',
              className: 'dw-input',
              type: 'password',
              value: code,
              autoFocus: true,
              autoComplete: 'current-password',
              placeholder: t('accessCodePlaceholder'),
              'aria-label': t('accessCodeLabel'),
              onChange: (event) => onCode(event.target.value),
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  onSubmit();
                }
              },
            }),
          ),
          error ? h('p', { className: 'dw-error', style: { marginTop: 8 } }, error) : null,
          h(
            'div',
            { className: 'dw-form-foot' },
            h(
              'button',
              { type: 'button', className: 'dw-btn dw-btn--primary', disabled: busy, onClick: onSubmit },
              busy ? t('connecting') : t('connectAction'),
            ),
          ),
        ),
      );
    }

    /* ------------------------------------------------------------ 晨报 */
    function MorningView({ t, lang, data, me, online, page, auto, onPage, onClose, onToggleAuto }) {
      const ideas = data.ideas;
      const todos = data.todos;
      const opinions = data.opinions;
      const week = weekData(data, lang);
      const doneTodos = todos.filter((todo) => todo.status === 'done').length;
      const ratio = todos.length === 0 ? 0 : Math.round((doneTodos / todos.length) * 100);
      const todayCount = week.days[6] ? week.days[6].ideas + week.days[6].todos + week.days[6].opinions : 0;
      const weekTotal = week.days.reduce((sum, day) => sum + day.ideas + day.todos + day.opinions, 0);
      const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
      const onlineCount = (online || []).filter((member) => membersHas(data.members, member.id)).length;
      const headline = ideas[0] || null;
      const moods = { casual: t('moodCasual'), suggest: t('moodSuggest'), worry: t('moodWorry'), vent: t('moodVent') };
      const labels = [t('headline'), t('todoBoard'), t('echoLetter')];

      function memberName(memberId) {
        const member = data.members.find((item) => item.id === memberId);
        return member ? member.name : t('anonymous');
      }
      function memberEmoji(memberId) {
        const member = data.members.find((item) => item.id === memberId);
        return member ? member.emoji || '◌' : '◌';
      }

      const headlineBlock = h(
        'div',
        { className: 'dw-paper__section' },
        h('div', { className: 'dw-paper__label' }, labels[0]),
        h('div', { className: 'dw-paper__headline' }, headline ? headline.text : t('noIdea')),
        headline ? h('p', { className: 'dw-paper__byline' }, `${memberEmoji(headline.authorId)} ${memberName(headline.authorId)} · ${relTime(headline.createdAt, lang)}`) : null,
      );

      const ideasBlock = h(
        'div',
        { className: 'dw-paper__section' },
        h('div', { className: 'dw-paper__label' }, t('ideasGlance')),
        ideas.length === 0
          ? h('p', { className: 'dw-paper__empty' }, t('noIdea'))
          : h(
              'div',
              { className: 'dw-paper__list' },
              ideas.slice(0, 5).map((idea, index) =>
                h(
                  'div',
                  { className: 'dw-paper__row', key: idea.id },
                  h('span', { className: 'dw-index' }, String(index + 1).padStart(2, '0')),
                  h('span', null, truncate(idea.text, 44)),
                  h('span', { className: 'dw-who' }, `${memberEmoji(idea.authorId)} ${memberName(idea.authorId)}`),
                ),
              ),
            ),
      );

      const todoGroups = ['todo', 'doing', 'done'].map((status) => ({
        status,
        label: status === 'todo' ? t('statusTodo') : status === 'doing' ? t('statusDoing') : t('statusDone'),
        items: todos.filter((todo) => todo.status === status),
      }));

      const todoBlock = h(
        'div',
        { className: 'dw-paper__section' },
        h('div', { className: 'dw-paper__label' }, labels[1]),
        todos.length === 0
          ? h('p', { className: 'dw-paper__empty' }, t('noTodo'))
          : h(
              'div',
              { className: 'dw-paper__cols' },
              h(
                'div',
                null,
                todoGroups.map((group) =>
                  h(
                    'div',
                    { key: group.status, style: { marginBottom: 8 } },
                    h('div', { className: 'dw-stat__label', style: { marginBottom: 3 } }, `${group.label} · ${group.items.length}`),
                    group.items.length === 0
                      ? h('p', { className: 'dw-paper__empty', style: { marginTop: 0 } }, '—')
                      : h(
                          'div',
                          { className: 'dw-paper__list' },
                          group.items.slice(0, 4).map((todo) =>
                            h(
                              'div',
                              { className: 'dw-paper__row', key: todo.id },
                              h('span', { className: 'dw-dot dw-dot--todo', style: { flex: 'none', marginTop: 6 } }),
                              h('span', null, truncate(todo.text, 30)),
                              h('span', { className: 'dw-who' }, `${memberEmoji(todo.authorId)} ${memberName(todo.authorId)}`),
                            ),
                          ),
                        ),
                  ),
                ),
              ),
              h(
                'div',
                null,
                h('div', { className: 'dw-stat__label', style: { marginBottom: 3 } }, t('members')),
                h(
                  'div',
                  { className: 'dw-members' },
                  memberActivity(data, online, me).rows.slice(0, 6).map((row) =>
                    h(
                      'div',
                      { className: 'dw-member', key: row.member.id },
                      h('span', { className: 'dw-face-mini' }, row.member.emoji || '◌'),
                      h('span', { className: 'dw-member__name' }, row.member.name),
                      h('span', { className: 'dw-member__count' }, String(row.count)),
                      h('span', { className: cx('dw-dot', row.online && 'dw-dot--online') }),
                    ),
                  ),
                ),
              ),
            ),
      );

      const opinion = opinions[0];
      const echoBlock = h(
        'div',
        { className: 'dw-paper__section' },
        h('div', { className: 'dw-paper__label' }, labels[2]),
        opinion
          ? h(
              'div',
              null,
              h('div', { className: 'dw-paper__headline', style: { fontSize: 16 } }, opinion.text),
              h(
                'p',
                { className: 'dw-paper__byline' },
                `${moods[opinion.mood] || moods.casual} · ${relTime(opinion.createdAt, lang)} · ${t('anonSeal')}`,
              ),
            )
          : h('p', { className: 'dw-paper__empty' }, t('noEcho')),
      );

      const pulseBlock = h(
        'div',
        { className: 'dw-paper__section' },
        h('div', { className: 'dw-paper__label' }, t('pulseLine')),
        h(
          'div',
          { className: 'dw-paper__stats' },
          h('div', { className: 'dw-paper__stat' }, h('b', null, String(todayCount)), h('span', null, t('today'))),
          h('div', { className: 'dw-paper__stat' }, h('b', null, String(weekTotal)), h('span', null, t('week'))),
          h('div', { className: 'dw-paper__stat' }, h('b', null, `${ratio}%`), h('span', null, t('completion'))),
          h('div', { className: 'dw-paper__stat' }, h('b', null, String(onlineCount)), h('span', null, t('online'))),
        ),
      );

      const pages = [
        h(React.Fragment, { key: 'p0' }, headlineBlock, h('div', { className: 'dw-paper__cols' }, ideasBlock, h('div', null, pulseBlock))),
        h(React.Fragment, { key: 'p1' }, todoBlock),
        h(React.Fragment, { key: 'p2' }, echoBlock, pulseBlock),
      ];
      const current = clamp(page, 0, pages.length - 1);

      return h(
        'div',
        { className: 'dw-morning', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('morningTitle') },
        h(
          'div',
          { className: 'dw-paper' },
          h('h2', { className: 'dw-paper__title' }, t('morningShort')),
          h(
            'p',
            { className: 'dw-paper__meta' },
            `${todayLabel(lang)} · ${lang === 'zh' ? `第 ${dayOfYear} 期` : `Issue ${dayOfYear}`}`,
          ),
          pages.map((content, index) => (index === current ? content : null)),
        ),
        h(
          'div',
          { className: 'dw-morning__bar' },
          h(Strike, { label: `← ${t('prev')}`, onClick: () => onPage((current + pages.length - 1) % pages.length) }),
          h('span', { className: 'dw-morning__page' }, `${current + 1} / ${pages.length}`),
          h(Strike, { label: `${t('next')} →`, onClick: () => onPage((current + 1) % pages.length) }),
          h(Strike, { label: auto ? t('autoPlaying') : t('autoPlay'), primary: auto, onClick: onToggleAuto }),
          h(Strike, { label: `${t('exit')} ⏎`, onClick: onClose }),
        ),
      );
    }

    function membersHas(members, id) {
      return members.some((member) => member.id === id);
    }

    function Toast({ message, action }) {
      return h(
        'div',
        { className: 'dw-toast dw-in', role: 'status', 'aria-live': 'polite' },
        h('span', null, message),
        action ? h('button', { type: 'button', className: 'dw-toast__action', onClick: action.onClick }, action.label) : null,
      );
    }

    /* ------------------------------------------------------------ 主面板 */
    function DingWallPanel({ t, lang }) {
      const savedMe = useMemo(() => loadSavedMember(), []);
      const [snapshot, setSnapshot] = useState(null);
      const [loadError, setLoadError] = useState('');
      const [me, setMe] = useState(savedMe);
      const meRef = useRef(savedMe);
      const [identityOpen, setIdentityOpen] = useState(!savedMe);
      const [identityBusy, setIdentityBusy] = useState(false);
      const [identityError, setIdentityError] = useState('');
      const [composer, setComposer] = useState(null);
      const [composerBusy, setComposerBusy] = useState(false);
      const [composerError, setComposerError] = useState('');
      const [connection, setConnection] = useState('connecting');
      const [sseOnline, setSseOnline] = useState(false);
      const [online, setOnline] = useState([]);
      const [openIdeaId, setOpenIdeaId] = useState(null);
      const [morning, setMorning] = useState(null);
      const [config, setConfig] = useState(null);
      const [updateInfo, setUpdateInfo] = useState(null);
      const [updating, setUpdating] = useState(false);
      const [updateMessage, setUpdateMessage] = useState('');
      const [needsConnect, setNeedsConnect] = useState(false);
      const [connectCode, setConnectCode] = useState('');
      const [connectBusy, setConnectBusy] = useState(false);
      const [connectError, setConnectError] = useState('');
      const [toastState, setToastState] = useState(null);
      const toastTimer = useRef(null);
      const refreshTimer = useRef(null);
      const submitRef = useRef(null);

      const applyMe = useCallback((member) => {
        meRef.current = member || null;
        setMe(member || null);
        saveMember(member || null);
      }, []);

      const showToast = useCallback((message, action) => {
        clearTimeout(toastTimer.current);
        setToastState({ message, action: action || null });
        toastTimer.current = setTimeout(() => setToastState(null), action ? 10000 : 3200);
      }, []);

      useEffect(
        () => () => {
          clearTimeout(toastTimer.current);
          clearTimeout(refreshTimer.current);
        },
        [],
      );

      const refresh = useCallback(async () => {
        const next = await request('/state');
        setSnapshot(next);
        setLoadError('');
        setConnection('online');
        const saved = meRef.current;
        if (saved) {
          const found = next.members.find((member) => member.id === saved.id);
          if (found) {
            meRef.current = found;
            setMe(found);
            saveMember(found);
          } else {
            // 本机名片在服务端不存在：例如从「本机墙」切到「共享墙」、共享墙被重置、
            // 或换了一台墙服务。必须清掉旧身份并重新认领，否则所有写入都会 invalid_member。
            applyMe(null);
            setIdentityOpen(true);
            setComposer(null);
            showToast(lang === 'zh' ? '名片在共享墙上不存在，请重新认领一张' : 'Your card is not on this wall — claim a new one.');
          }
        } else if (next.members.length === 0) {
          setIdentityOpen(true);
        }
        return next;
      }, [applyMe, lang, showToast]);

      useEffect(() => {
        let alive = true;
        refresh().catch((error) => {
          if (error && error.code === 'connect_required') {
            if (alive) setNeedsConnect(true);
            return;
          }
          if (alive) setLoadError(String(error && error.message ? error.message : error));
        });
        return () => {
          alive = false;
        };
      }, [refresh]);

      useEffect(() => {
        request('/config')
          .then((next) => {
            setConfig(next);
            if (next && next.shared && !next.secured) setNeedsConnect(true);
          })
          .catch(() => {});
      }, []);

      useEffect(() => {
        let alive = true;
        const check = () => {
          request('/update')
            .then((info) => {
              if (alive) setUpdateInfo(info);
            })
            .catch(() => {});
        };
        check();
        const timer = setInterval(check, 30 * 60 * 1000);
        return () => {
          alive = false;
          clearInterval(timer);
        };
      }, []);

      const applyUpdate = useCallback(async () => {
        if (updating) return;
        setUpdating(true);
        setUpdateMessage('');
        try {
          const result = await request('/update', { method: 'POST' });
          if (!result || !result.ok) {
            setUpdateMessage(result && result.message ? result.message : t('updateFailed'));
            setUpdating(false);
            return;
          }
          setUpdateInfo((current) => ({
            ...(current || {}),
            updateAvailable: false,
            latestVersion: result.to || (current && current.latestVersion) || '',
          }));
          if (!result.updated) {
            setUpdateMessage(t('updateLatest'));
            setUpdating(false);
            return;
          }
          if (result.restartRequired) {
            setUpdateMessage(t('updateRestart'));
            setUpdating(false);
            showToast(t('updateRestart'));
            return;
          }
          setUpdateMessage(t('updateReload'));
          setTimeout(() => {
            window.location.reload();
          }, 900);
        } catch (error) {
          setUpdateMessage(String(error && error.message ? error.message : error));
          setUpdating(false);
        }
      }, [showToast, t, updating]);

      const connectWall = useCallback(async () => {
        const code = connectCode.trim();
        if (code === '') {
          setConnectError(t('accessCodeRequired'));
          return;
        }
        if (connectBusy) return;
        setConnectBusy(true);
        setConnectError('');
        try {
          const next = await request('/connect', { method: 'POST', body: { code } });
          setConfig(next);
          setNeedsConnect(false);
          setConnectCode('');
          showToast(t('connectedToast'));
          await refresh().catch((error) => {
            if (error && error.code === 'connect_required') setNeedsConnect(true);
          });
        } catch (error) {
          setConnectError(String(error && error.message ? error.message : error));
        } finally {
          setConnectBusy(false);
        }
      }, [connectBusy, connectCode, refresh, showToast, t]);

      const meId = me ? me.id : '';
      useEffect(() => {
        if (typeof window.EventSource !== 'function') return undefined;
        setSseOnline(false);
        const query = meId ? `?memberId=${encodeURIComponent(meId)}` : '';
        let source = null;
        try {
          source = new window.EventSource(`${API}/events${query}`);
        } catch {
          return undefined;
        }
        const onOpen = () => {
          setSseOnline(true);
          setConnection('online');
        };
        const onPresence = (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (Array.isArray(payload.online)) setOnline(payload.online);
          } catch {
            /* 忽略坏帧 */
          }
        };
        const onStateChanged = (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (payload && payload.origin === CLIENT_ID) return;
          } catch {
            /* 忽略坏帧 */
          }
          clearTimeout(refreshTimer.current);
          refreshTimer.current = setTimeout(() => {
            refresh().catch(() => {});
          }, 120);
        };
        const onError = () => {
          setSseOnline(false);
          // SSE 断线不等于墙不可达：先用一次 HTTP 刷新确认；HTTP 正常就不显示“未连接”。
          refresh()
            .then(() => setConnection('online'))
            .catch(() => setConnection('reconnecting'));
        };
        source.addEventListener('open', onOpen);
        source.addEventListener('hello', onOpen);
        source.addEventListener('presence', onPresence);
        source.addEventListener('state-changed', onStateChanged);
        source.addEventListener('error', onError);
        return () => {
          try {
            source.close();
          } catch {
            /* 已关闭 */
          }
          clearTimeout(refreshTimer.current);
        };
      }, [meId, refresh]);

      // SSE 不可用（代理/中间层不支持长连接等）时：轮询兜底，保证多人墙仍能同步。
      const hasSnapshot = Boolean(snapshot);
      useEffect(() => {
        if (!hasSnapshot || sseOnline) return undefined;
        const timer = setInterval(() => {
          refresh().catch(() => setConnection('reconnecting'));
        }, 5000);
        return () => clearInterval(timer);
      }, [hasSnapshot, sseOnline, refresh]);

      useEffect(() => {
        if (!morning || !morning.auto) return undefined;
        const timer = setInterval(() => {
          setMorning((current) => (current ? { ...current, page: (current.page + 1) % 3 } : current));
        }, 6500);
        return () => clearInterval(timer);
      }, [morning]);

      function memberById(memberId) {
        if (!snapshot) return null;
        return snapshot.members.find((member) => member.id === memberId) || null;
      }

      function requireMe() {
        if (!meRef.current) {
          showToast(t('reactNeedIdentity'));
          return null;
        }
        return meRef.current;
      }

      function openComposer(type, quadrant) {
        setComposer({
          type,
          text: '',
          mood: 'casual',
          quadrant: TODO_QUADRANTS.some((item) => item.id === quadrant) ? quadrant : 'plan',
        });
        setComposerError('');
        setComposerBusy(false);
      }

      function closeComposer() {
        if (!composerBusy) setComposer(null);
      }

      function openMorning() {
        const hasContent = Boolean(view && (view.ideas.length > 0 || view.todos.length > 0 || view.opinions.length > 0));
        if (!hasContent) {
          showToast(t('morningRequires'));
          return;
        }
        setMorning({ page: 0, auto: false });
      }

      async function submitComposer() {
        const current = composer;
        if (!current || composerBusy) return;
        const text = String(current.text || '').trim();
        if (!text) {
          setComposerError(lang === 'zh' ? '先写点内容吧。' : 'Write something first.');
          return;
        }
        setComposerBusy(true);
        setComposerError('');
        try {
          if (current.type === 'idea') {
            const member = requireMe();
            if (!member) {
              setComposerBusy(false);
              return;
            }
            await request('/ideas', { method: 'POST', body: { text }, memberId: member.id });
          } else if (current.type === 'todo') {
            const member = requireMe();
            if (!member) {
              setComposerBusy(false);
              return;
            }
            await request('/todos', {
              method: 'POST',
              body: {
                text,
                quadrant: TODO_QUADRANTS.some((item) => item.id === current.quadrant) ? current.quadrant : 'plan',
              },
              memberId: member.id,
            });
          } else {
            await request('/opinions', { method: 'POST', body: { text, mood: current.mood || 'casual' } });
          }
          setComposer(null);
          setComposerBusy(false);
          await refresh();
          showToast(current.type === 'idea' ? t('ideaAdded') : current.type === 'todo' ? t('todoAdded') : t('letterSent'));
        } catch (error) {
          setComposerBusy(false);
          if (error && error.code === 'invalid_member') {
            applyMe(null);
            setIdentityOpen(true);
            setComposer(null);
            showToast(lang === 'zh' ? '名片在共享墙上不存在，请重新认领一张' : 'Your card is not on this wall — claim a new one.');
            return;
          }
          setComposerError(String(error && error.message ? error.message : error));
        }
      }
      submitRef.current = submitComposer;

      function handleComposerChange(partial) {
        setComposer((current) => (current ? { ...current, ...partial } : current));
        setComposerError('');
      }

      async function saveIdentity({ name, emoji }) {
        const trimmed = String(name || '').trim();
        if (!trimmed) {
          setIdentityError(t('nameRequired'));
          return;
        }
        if (trimmed.length > 24) {
          setIdentityError(t('nameTooLong'));
          return;
        }
        setIdentityBusy(true);
        setIdentityError('');
        const current = meRef.current;
        try {
          const result = current
            ? await request(`/members/${current.id}`, { method: 'PATCH', body: { name: trimmed, emoji } })
            : await request('/members', { method: 'POST', body: { name: trimmed, emoji } });
          if (result && result.member) applyMe(result.member);
          setIdentityOpen(false);
          await refresh();
          showToast(lang === 'zh' ? '名片钉好了' : 'Card pinned');
        } catch (error) {
          setIdentityError(String(error && error.message ? error.message : error));
        } finally {
          setIdentityBusy(false);
        }
      }

      async function reactIdea(idea, kind) {
        const member = requireMe();
        if (!member) return;
        try {
          await request(`/ideas/${idea.id}/react`, { method: 'POST', body: { kind }, memberId: member.id });
          await refresh();
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function updateIdea(idea, patch) {
        try {
          await request(`/ideas/${idea.id}`, { method: 'PATCH', body: patch });
          await refresh();
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
          throw error;
        }
      }

      async function togglePin(idea) {
        try {
          await request(`/ideas/${idea.id}`, { method: 'PATCH', body: { pinned: !idea.pinned } });
          await refresh();
          showToast(idea.pinned ? t('unpin') : t('pinned'));
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      /**
       * 撤销删除：用原文重建一条。
       * 墙的接口允许用 x-member-id 指定作者，所以尽量把内容挂回原主人；
       * 原主人已经不在墙上时退回当前用户，保证还能恢复。
       */
      function authorIdFor(memberId) {
        const member = memberId ? memberById(memberId) : null;
        if (member) return member.id;
        return meRef.current ? meRef.current.id : null;
      }

      async function restoreIdea(idea) {
        const authorId = authorIdFor(idea.authorId);
        const created = await request('/ideas', { method: 'POST', body: { text: idea.text }, memberId: authorId || undefined });
        if (idea.pinned && created && created.idea) {
          await request(`/ideas/${created.idea.id}`, { method: 'PATCH', body: { pinned: true } });
        }
        await refresh();
      }

      async function restoreTodo(todo) {
        const authorId = authorIdFor(todo.authorId);
        await request('/todos', {
          method: 'POST',
          body: { text: todo.text, status: todo.status, quadrant: quadrantOfTodo(todo) },
          memberId: authorId || undefined,
        });
        await refresh();
      }

      async function restoreOpinion(opinion) {
        await request('/opinions', { method: 'POST', body: { text: opinion.text, mood: opinion.mood || 'casual' } });
        await refresh();
      }

      /** 删除后 10 秒内可撤销；撤销完把 toast 换成「已恢复」。 */
      function offerUndo(restore) {
        showToast(t('deletedToast'), {
          label: t('undo'),
          onClick: () => {
            restore()
              .then(() => showToast(t('restoredToast')))
              .catch((error) => showToast(String(error && error.message ? error.message : error)));
          },
        });
      }

      async function deleteIdea(idea) {
        try {
          await request(`/ideas/${idea.id}`, { method: 'DELETE' });
          setOpenIdeaId((current) => (current === idea.id ? null : current));
          await refresh();
          offerUndo(() => restoreIdea(idea));
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function saveBooking(input, existing) {
        const member = meRef.current;
        if (!member) throw new Error(t('calendarNeedIdentity'));
        const text = encodeBooking(input);
        if (existing) {
          await request(`/ideas/${existing.id}`, { method: 'PATCH', body: { text } });
        } else {
          await request('/ideas', { method: 'POST', body: { text }, memberId: member.id });
        }
        await refresh();
      }

      /** 隐藏清单存在墙上：一次写入/更新那条 ⟦DW-HIDE/1⟧ 记录，全队实时同步。 */
      async function saveHidden(entries) {
        const text = encodeHideIndex(entries);
        const member = meRef.current;
        try {
          if (view && view.hideRecord) {
            await request(`/ideas/${view.hideRecord.id}`, { method: 'PATCH', body: { text } });
          } else if (member) {
            await request('/ideas', { method: 'POST', body: { text }, memberId: member.id });
          } else {
            showToast(t('calendarNeedIdentity'));
            return;
          }
          await refresh();
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function deleteBooking(booking) {
        await request(`/ideas/${booking.id}`, { method: 'DELETE' });
        await refresh();
      }

      async function moveTodo(todo, status) {
        if (!todo || todo.status === status) return;
        try {
          await request(`/todos/${todo.id}`, { method: 'PATCH', body: { status } });
          await refresh();
          if (status === 'done') {
            showToast(t('doneToast'), {
              label: t('undo'),
              onClick: () => {
                void undoDone(todo);
              },
            });
          }
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function undoDone(todo) {
        try {
          await request(`/todos/${todo.id}`, { method: 'PATCH', body: { status: 'doing' } });
          await refresh();
          showToast(t('undoDone'));
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function updateTodo(todo, patch) {
        try {
          await request(`/todos/${todo.id}`, { method: 'PATCH', body: patch });
          await refresh();
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
          throw error;
        }
      }

      async function deleteTodo(todo) {
        try {
          await request(`/todos/${todo.id}`, { method: 'DELETE' });
          await refresh();
          offerUndo(() => restoreTodo(todo));
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function reactOpinion(opinion) {
        const member = requireMe();
        if (!member) return;
        try {
          await request(`/opinions/${opinion.id}/react`, { method: 'POST', body: { kind: 'echo' }, memberId: member.id });
          await refresh();
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function deleteOpinion(opinion) {
        const member = requireMe();
        if (!member) return;
        try {
          await request(`/opinions/${opinion.id}`, { method: 'DELETE', memberId: member.id });
          await refresh();
          showToast(t('letterDeleted'), {
            label: t('undo'),
            onClick: () => {
              restoreOpinion(opinion)
                .then(() => showToast(t('restoredToast')))
                .catch((error) => showToast(String(error && error.message ? error.message : error)));
            },
          });
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function seedDemo() {
        try {
          await request('/demo/seed', { method: 'POST' });
          await refresh();
          showToast(t('demoToast'));
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      async function clearDemo() {
        try {
          await request('/demo', { method: 'DELETE' });
          await refresh();
          showToast(t('demoCleared'));
        } catch (error) {
          showToast(String(error && error.message ? error.message : error));
        }
      }

      useEffect(() => {
        function onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (event.key === 'Escape') {
            if (openIdeaId) {
              setOpenIdeaId(null);
              return;
            }
            if (morning) {
              setMorning(null);
              return;
            }
            if (identityOpen && meRef.current) {
              setIdentityOpen(false);
              return;
            }
            if (composer) {
              setComposer(null);
              return;
            }
            return;
          }
          if (openIdeaId) return;
          if (identityOpen) return;
          if (isTypingTarget(event.target)) {
            if (composer && (event.metaKey || event.ctrlKey) && event.key === 'Enter') {
              event.preventDefault();
              void submitRef.current?.();
            }
            // 输入框内不绑定任何普通字符快捷键（尤其数字 1/2/3），否则会吞掉输入。
            return;
          }
          if (event.key === 'n' || event.key === 'N') {
            event.preventDefault();
            openComposer('idea');
            return;
          }
          if (event.key === 'm' || event.key === 'M') {
            event.preventDefault();
            openMorning();
            return;
          }
          if (morning) {
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              setMorning((current) => (current ? { ...current, page: (current.page + 1) % 3 } : current));
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              setMorning((current) => (current ? { ...current, page: (current.page + 2) % 3 } : current));
            }
          }
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
      });

      const actions = {
        emojiOf: (memberId) => {
          const member = memberById(memberId);
          return member ? member.emoji || '◌' : '◌';
        },
        nameOf: (memberId) => {
          const member = memberById(memberId);
          return member ? member.name : t('anonymous');
        },
        memberOf: (memberId) => memberById(memberId),
        saveBooking,
        deleteBooking,
        saveHidden,
        toast: showToast,
        openIdea: (id) => setOpenIdeaId(id),
        closeIdea: () => setOpenIdeaId(null),
        hasEchoed: (opinion) => Boolean(me && me.id && Array.isArray(opinion.reactions && opinion.reactions.echo && opinion.reactions.echo.by) && opinion.reactions.echo.by.includes(me.id)),
        reactIdea,
        updateIdea,
        togglePin,
        deleteIdea,
        moveTodo,
        updateTodo,
        deleteTodo,
        reactOpinion,
        deleteOpinion,
        seedDemo,
        clearDemo,
      };

      // 把预订从「便签」数据里摘出来：墙上只留真正的便签，日历拿 bookings。
      const view = useMemo(() => (snapshot ? { ...snapshot, ...splitBookings(snapshot.ideas) } : null), [snapshot]);
      const hasDemo = Boolean(
        view &&
          (view.ideas.some((item) => item.demo) ||
            view.todos.some((item) => item.demo) ||
            view.opinions.some((item) => item.demo)),
      );
      const detailIdea = openIdeaId && view ? view.ideas.find((item) => item.id === openIdeaId) || null : null;

      useEffect(() => {
        if (openIdeaId && view && !view.ideas.some((item) => item.id === openIdeaId)) setOpenIdeaId(null);
      }, [openIdeaId, view]);

      return h(
        'div',
        { className: 'dw-root' },
        h('style', null, CSS),
        !snapshot
          ? h(
              'div',
              { className: 'dw-loading' },
              loadError
                ? h(
                    React.Fragment,
                    null,
                    h('p', null, `${t('errorPrefix')}${loadError}`),
                    h(Strike, {
                      label: t('retry'),
                      primary: true,
                      onClick: () => {
                        setLoadError('');
                        refresh().catch((error) => setLoadError(String(error && error.message ? error.message : error)));
                      },
                    }),
                  )
                : h(React.Fragment, null, h('span', { className: 'dw-loading__dot' }), h('p', null, t('loading'))),
            )
          : h(
              React.Fragment,
              null,
              h(
                'header',
                { className: 'dw-head' },
                h(
                  'div',
                  { className: 'dw-brand' },
                  h('span', { className: 'dw-pin', 'aria-hidden': 'true' }),
                  h(
                    'div',
                    null,
                    h(
                      'h1',
                      null,
                      t('brand'),
                      config && config.version ? h('span', { className: 'dw-brand__ver' }, `v${config.version}`) : null,
                    ),
                  ),
                ),
                h(
                  'div',
                  { className: 'dw-head-right' },
                  h(
                    'div',
                    { className: 'dw-head-actions' },
                    hasDemo
                      ? h(
                          'button',
                          { type: 'button', className: 'dw-btn dw-btn--quiet dw-btn--small', onClick: clearDemo },
                          lang === 'zh' ? '清除示例' : 'Clear demo',
                        )
                      : null,
                    h(Presence, { members: snapshot.members, online, me, t }),
                    h(
                      'button',
                      { type: 'button', className: 'dw-btn', onClick: openMorning },
                      '☀ ',
                      h('span', { className: 'dw-btn__label' }, t('morning')),
                    ),
                    h(
                      'button',
                      { type: 'button', className: 'dw-btn', onClick: () => setIdentityOpen(true) },
                      me
                        ? h(React.Fragment, null, h('span', { 'aria-hidden': 'true' }, me.emoji || '◌'), ' ', h('span', { className: 'dw-btn__label' }, me.name))
                        : h('span', { className: 'dw-btn__label' }, t('claim')),
                    ),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'dw-scroll' },
                updateInfo && updateInfo.updateAvailable
                  ? h(
                      'div',
                      { className: 'dw-update', role: 'status' },
                      h(
                        'span',
                        { className: 'dw-update__text' },
                        `${t('updateAvailable')} · ${updateInfo.latestVersion}`,
                        updateMessage ? h('span', { className: 'dw-update__msg' }, updateMessage) : null,
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dw-btn dw-btn--small dw-btn--primary',
                          disabled: updating,
                          onClick: applyUpdate,
                        },
                        updating ? t('updating') : t('updateNow'),
                      ),
                    )
                  : null,
                connection === 'reconnecting' ? h('div', { className: 'dw-banner' }, t('offline')) : null,
                h(
                  'div',
                  { className: 'dw-grid' },
                  h(
                    'div',
                    { className: 'dw-row dw-row--top' },
                    h(TodosSection, { data: view, t, lang, me, actions, onCompose: openComposer }),
                    h(CalendarSection, { data: view, t, lang, me, actions }),
                  ),
                  h(
                    'div',
                    { className: 'dw-row dw-row--bottom' },
                    h(IdeasSection, {
                      data: view,
                      t,
                      lang,
                      me,
                      actions,
                      onCompose: openComposer,
                      onDemo: seedDemo,
                    }),
                    h(EchoSection, { data: view, t, lang, actions, onCompose: openComposer }),
                  ),
                  h(PulseSection, { data: view, t, lang, me, online }),
                ),
                h(
                  'div',
                  { className: 'dw-hum-ground', 'aria-hidden': 'true' },
                  h('i', { className: 'dw-hum-hill dw-hum-hill--far' }),
                  h('i', { className: 'dw-hum-hill dw-hum-hill--mid' }),
                  h('i', { className: 'dw-hum-hill dw-hum-hill--near' }),
                  h('i', { className: 'dw-hum-soil' }),
                ),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dw-fab',
                  onClick: () => openComposer('idea'),
                  'aria-label': t('newPin'),
                },
                h('span', { className: 'dw-fab__plus', 'aria-hidden': 'true' }, '＋'),
                h('span', null, t('newPin')),
                h('span', { className: 'dw-fab__kbd', 'aria-hidden': 'true' }, 'N'),
              ),
              detailIdea
                ? h(IdeaDetailSheet, {
                    idea: detailIdea,
                    t,
                    lang,
                    me,
                    actions,
                    onClose: () => setOpenIdeaId(null),
                  })
                : null,
              composer
                ? h(ComposerSheet, {
                    t,
                    lang,
                    composer,
                    error: composerError,
                    busy: composerBusy,
                    onClose: closeComposer,
                    onChange: handleComposerChange,
                    onSubmit: submitComposer,
                  })
                : null,
              identityOpen && !needsConnect
                ? h(IdentitySheet, {
                    t,
                    lang,
                    me,
                    members: snapshot.members,
                    busy: identityBusy,
                    error: identityError,
                    onSave: saveIdentity,
                    onPick: (member) => {
                      applyMe(member);
                      setIdentityOpen(false);
                      void refresh();
                    },
                    onClose: () => setIdentityOpen(false),
                  })
                : null,
              morning
                ? h(MorningView, {
                    t,
                    lang,
                    data: view,
                    me,
                    online,
                    page: morning.page,
                    auto: morning.auto,
                    onPage: (page) => setMorning((current) => (current ? { ...current, page } : current)),
                    onToggleAuto: () => setMorning((current) => (current ? { ...current, auto: !current.auto } : current)),
                    onClose: () => setMorning(null),
                  })
                : null,
              toastState ? h(Toast, { message: toastState.message, action: toastState.action }) : null,
            ),
        needsConnect
          ? h(ConnectionSheet, {
              t,
              lang,
              serverHost: config && config.serverHost ? config.serverHost : '',
              code: connectCode,
              busy: connectBusy,
              error: connectError,
              onCode: (value) => {
                setConnectCode(value);
                if (connectError) setConnectError('');
              },
              onSubmit: connectWall,
            })
          : null,
      );
    }

    /* ------------------------------------------------------------ 插件入口 */
    const plugin = {
      name: NAMESPACE,
      inject: ['slots', 'layout', 'locale'],
      apply(ctx) {
        let active = 'zh';
        try {
          const locale = ctx.locale && typeof ctx.locale.getLocale === 'function' ? ctx.locale.getLocale() : null;
          const code = locale ? locale.active || locale.locale || locale.current : null;
          if (typeof code === 'string') active = code.toLowerCase().startsWith('zh') ? 'zh' : 'en';
        } catch {
          active = 'zh';
        }
        let translate = null;
        try {
          translate = ctx.locale && typeof ctx.locale.bind === 'function' ? ctx.locale.bind(NAMESPACE) : null;
        } catch {
          translate = null;
        }
        const dict = active === 'zh' ? ZH : EN;
        const t = (key) => {
          if (typeof translate === 'function') {
            try {
              const value = translate(key);
              if (typeof value === 'string' && value.trim() !== '' && value !== key) return value;
            } catch {
              /* 回退到内置词典 */
            }
          }
          return dict[key] ?? ZH[key] ?? key;
        };
        try {
          ctx.effect(() => ctx.locale.register(NAMESPACE, { zh: ZH, en: EN }), 'ding-wall: ui dictionaries');
        } catch {
          /* 语言服务不可用时使用内置词典 */
        }
        const Panel = (props) => h(DingWallPanel, { ...props, t, lang: active });
        ctx.inject(['layout'], (pageCtx) => {
          const slots = pageCtx.slots;
          slots.inject('main', () => {
            const offPage = slots.register({ name: 'main', key: PANEL_ID, locale: NAMESPACE }, Panel);
            const offIcon = slots.inject('sidebar.panellist', () =>
              slots.register(
                {
                  name: 'sidebar.panellist',
                  id: PANEL_ID,
                  order: 33,
                  locale: NAMESPACE,
                  label: () => t('sidebarLabel'),
                },
                SidebarIcon,
              ),
            );
            return () => {
              try {
                offIcon();
              } catch {
                /* 已卸载 */
              }
              try {
                offPage();
              } catch {
                /* 已卸载 */
              }
            };
          });
        });
      },
    };

    return plugin;
  },
});
