# 钉一钉 · Ding Wall

**给小团队的一张剪纸共享墙 —— 一个 DeepSeek Harness 面板插件。**

页面现在分两行：第一行是待办矩阵（宽）与预订日历（窄），第二行是灵感与匿名信箱平分，团队脉搏在下方通栏。奶油纸、纸纤维和撕边围成一张工作台；Chillax 圆体、卡纸按压控件，梨黄主操作、蓝链接、珊瑚单点、薄荷成长。想法、待办、匿名意见和预订留在同一张桌面上，实时同步。

安装后默认连接团队共享墙：首次打开面板时输入一次团队访问码即可开始使用；想单独使用也可以切回本机墙。

[English](README.en.md) · **简体中文** · [让 Agent 安装](#让-agent-安装) · [让 Agent 更新](AGENT-UPDATE.md) · [手动安装](#手动安装) · [截图](#截图) · [功能](#功能)

![钉一钉面板](screenshots/panel-wide.png)

## 让 Agent 安装

如果你想让 Agent 帮你安装，把下面这句话发给一个能在你电脑上执行操作的 AI Agent（DeepSeek Harness、Claude Code、Codex，或任何有 shell / 文件权限的 Agent）：

### 一句话安装

> 安装 DeepSeek Harness 插件 **https://github.com/Into-the-Numind/Ding-Wall** —— 克隆到固定目录、作为本地插件包安装，提醒我完全重启 DeepSeek Harness，然后提醒我在面板里输入团队访问码。

### 怎么算装好了

- `dsh-ding-wall` 出现在插件列表中，且处于启用状态；
- **完全重启应用**后，侧栏出现红色图钉「钉一钉」；
- 点开面板，首次会要求输入**团队访问码**，连接成功后底部显示「共享墙」；
- 连接成功后首次进入会要求认领一张团队名片，之后就能看到团队墙内容；
- 想只用本机墙：把 `serverUrl` 设为空（见[本机墙（可选）](#本机墙可选)）。

> 如果你的 DSH 版本插件管理器不支持安装本地目录，就用安装其他本地插件包的方式安装这个文件夹。如果图钉没出现，先确认是**完全重启**了 Harness，而不是只刷新了窗口。

## 截图

| 信息墙：第一行待办 + 预订日历 | 第二行：灵感与匿名信箱平分 |
| --- | --- |
| ![信息墙](screenshots/panel-wide.png) | ![第二行](screenshots/ideas-echo-row.png) |

| 晨报模式 |
| --- |
| ![晨报模式](screenshots/morning-mode.png) |

| 钉一张 | 认领名片 |
| --- | --- |
| ![钉一张](screenshots/composer.png) | ![认领名片](screenshots/identity.png) |

| 便签详情 | 匿名信详情 |
| --- | --- |
| ![便签详情](screenshots/note-detail.png) | ![匿名信详情](screenshots/letter-detail.png) |

| 灵感编辑（三倍高度） | 待办编辑（三倍高度） |
| --- | --- |
| ![灵感编辑](screenshots/edit-idea.png) | ![待办编辑](screenshots/edit-todo.png) |

| 我的待办矩阵 | 切换到别人的矩阵 |
| --- | --- |
| ![待办矩阵](screenshots/todo-matrix.png) | ![成员矩阵](screenshots/todo-matrix-person.png) |

| 每条待办拖到其他象限 | 在象限里添加待办 |
| --- | --- |
| ![拖动中的象限](screenshots/todo-drag.png) | ![象限选择](screenshots/todo-quadrant-composer.png) |

| 隐藏列表 | 编辑待办（可改象限） |
| --- | --- |
| ![隐藏列表](screenshots/todo-hidden.png) | ![编辑待办](screenshots/todo-edit.png) |

| 团队脉搏 | 预订日历 |
| --- | --- |
| ![团队脉搏](screenshots/team-pulse.png) | ![预订日历](screenshots/booking-calendar.png) |

| 预订表单 | 窄面板 |
| --- | --- |
| ![预订表单](screenshots/booking-form.png) | ![窄面板](screenshots/panel-narrow.png) |

| 待办右键菜单（跟随点击点） |
| --- |
| ![待办右键菜单](screenshots/todo-menu.png) |


## 功能

- **头像**：除原有 12 个动物/自然头像外，新增 50 个有趣头像（动物、食物、自然、小物件与表情），共 62 个可选；小窗口里头像区随名片滚动。
- **灵感卡**：点一下就能把想法放上桌面；点击任意便签会打开一张更大的详情卡，完整阅读、回应、置顶、编辑或撕下。
- **待办矩阵**：横轴是紧急程度，纵轴是重要性；**每个成员各有一张独立矩阵**，顶部用成员名片切换（默认始终打开本地登录本人的矩阵，带「我」标记；刷新或换本地身份后也会回到本人）。四块象限各自独立滚动；自己的矩阵里每个象限右上角都有「＋」，点了就在该象限添加待办，合成器和编辑状态里也能直接选象限。
- **待办就是一条一条的项，不再有「待办卡」**：每个象限是一张向下延伸的清单，每一行就是一条独立待办；**直接按住任意一条拖到别的象限**，目标象限会亮起并提示「松手，放到这个象限」。点状态圆圈切换「未开始 / 推进中 / 已完成」；悬停可编辑（文字和象限都能改）或删除；右键可把这一条收进「隐藏列表」，在待办区顶部随时翻回来。**排序只记在本机**；**隐藏清单通过墙上的 `⟦DW-HIDE/1⟧` 共享记录同步给全队**。合成器里粘贴多行会按行拆成多条独立待办。
- **旧数据迁移**：升级到 0.8.0 时，旧的「一张卡多行」待办会按非空行自动拆成独立待办，保留原作者、逐行状态、象限和隐藏记录；旧卡片上的火苗归第一条。服务端数据在升级启动时一次性迁移并备份。
- **删除可撤销**：待办、便签、匿名信删除后 10 秒内可以一键撤销，用原文重建并把作者挂回原主人。
- **匿名信箱**：匿名意见不记录作者，服务端不会存是谁写的；点击信件打开详情弹窗，可点赞或删除（团队内清理，服务端仍不留作者信息）。
- **预订日历**：第一行右侧的一张整月日历（周一到周日），谁在哪天哪段时间占了都写在格子里，只显示开始时间；点开某天能看到发起人、完整时间段和具体安排，时间撞了会提示。起止时间 30 分钟一档，预订内容上限 2000 字。
- **团队心跳**：在线状态、活动条、手绘风格的一周节奏。
- **晨报模式**：适合站会的报纸版面，每天刷新。
- **HUM 视觉**：奶油纸与纤维、剪纸质撕边、Chillax 圆体、卡纸按压控件；梨黄主操作、蓝链接、珊瑚单点、薄荷成长。内嵌 Chillax 500/600（Fontshare），不依赖外链字体。
- **预订日历与便签同源**：预订以一条 `⟦DW-BOOK/1⟧` 开头的记录存进墙里，插件渲染前把它从便签中摘出来，只放进日历；不需要修改团队墙服务端。网页版暂不显示日历，但会过滤掉这些标记记录，不会把原始标记当成便签展示。
- **可拖拽顶栏**：桌面版 Harness 中，插件顶部空白区域可以按住拖动窗口；顶栏按钮保留点击。
- **2000 字上限**：灵感、待办、匿名意见统一提升到 2000 字；合成器和便签/待办编辑器都显示当前字数。
- **默认连团队墙**：安装后连接团队的共享墙，输入一次访问码即可；访问码只存在本机。想单独使用可切换本机墙模式。
- **中英双语**：跟随 Harness 的语言设置。

## 环境要求与兼容性

- DeepSeek Harness Desktop 的 Web UI。基于 **DSH 0.2.1** 系列（2026 年 11 月）开发与测试。
- 插件使用了 Harness 的客户端插槽 API（`sidebar.panellist`、主面板、locale、layout）；这些 API 尚未冻结，未来 DSH 大版本可能需要小幅适配。
- 无需构建、运行时无 npm 依赖：客户端是预构建 ESM bundle，宿主侧只用 Node 内置模块。
- 支持 Harness Desktop 所在的 macOS / Windows / Linux。

## 手动安装

1. 克隆到一个固定目录：

   ```bash
   git clone https://github.com/Into-the-Numind/Ding-Wall.git ~/dsh-plugins/dsh-ding-wall
   ```

   Windows（PowerShell）：
   ```powershell
   git clone https://github.com/Into-the-Numind/Ding-Wall.git "$env:USERPROFILE\dsh-plugins\dsh-ding-wall"
   ```

2. 打开 DeepSeek Harness 的**插件 → 添加插件 → 本地目录**，选择克隆下来的文件夹（包含 `package.json` 的那一层），启用插件。

3. **完全退出并重启 DeepSeek Harness。**（宿主侧插件代码在启动时加载；刷新页面只会重载 UI。）

4. 点击侧栏红色图钉「钉一钉」。首次打开时输入团队访问码，连接成功后认领你的团队名片。

### 更新

```bash
cd ~/dsh-plugins/dsh-ding-wall
git pull
```

然后完全重启 Harness。如果更新后插件仍显示「本机墙」，在插件管理器里重新安装一次该目录（确保新的 bundle 默认配置生效），或检查 profile 补丁里有没有覆盖 `serverUrl`。

### 卸载

在插件管理器中移除插件。墙的数据仍保留在 `$DSH_HOME/ding-wall/`；如需彻底清空，删除该目录即可。（macOS 上 `$DSH_HOME` 一般是 `~/.dsh`。）

## 数据、隐私与网络

- **默认连接团队墙**：墙的数据存储在团队自托管的共享服务上，团队成员共享同一面墙。
- **访问码只存在本机**：首次连接后保存在 `$DSH_HOME/ding-wall/connection.json`（权限 600），不会下发浏览器，也不会写进仓库。
- **匿名意见**：信箱条目不会持久化任何作者标识。
- **无遥测、无统计；** 更新检查会访问 GitHub 读取公开版本号，不发送个人数据。
- 宿主插件以你的用户权限运行——和任何 Harness 插件一样，介意的话安装前先读源码。
- 本机墙模式（把 `serverUrl` 设为空）下，数据只存在本机 `$DSH_HOME/ding-wall/wall.json`。

## 更新插件

从 v0.2.4 起，插件会在面板顶部自动检查新版本；发现更新时会出现「发现新版本 · x.y.z」和「更新」按钮。

- 如果这次更新只改了客户端，更新完成后面板会自动刷新；
- 如果包含宿主代码或 bundle 清单变更，会提示**完全退出并重启 DeepSeek Harness** 后生效；
- 自动更新依赖安装时使用的 **git clone 目录**（本 README 的安装方式）；用 zip 覆盖安装时按钮会提示去 GitHub Releases 手动下载；
- 更新检查只读取仓库公开的 `package.json` 版本号，不发送任何个人数据；
- 如果本地 `main` 与 `origin/main` 历史分叉（常见于安装过 PR 分支或本地提交过），v0.4.4 会先创建 `ding-wall-backup-<时间>-<提交>` 本地分支，再对齐到 `origin/main`，不会丢掉本地提交；
- 旧版更新器仍报 `Not possible to fast-forward` 时，先手动修复一次（PowerShell）：
  ```powershell
  cd $env:USERPROFILE\dsh-plugins\dsh-ding-wall
  git status
  git branch backup/ding-wall-before-update HEAD
  git fetch origin main
  git reset --hard FETCH_HEAD
  ```
  然后完全重启 Harness。若 `git status` 显示有未提交修改，先 `git stash push -u -m "before-ding-wall-update"` 再重置。

> 还在 v0.2.3 或更早版本的用户没有这个按钮：先手动 `git pull` 并重启 Harness 升级到 v0.2.4，之后就能用面板里的更新按钮。

## 团队墙（默认）与本机墙（可选）

安装后默认连接团队的共享墙：`https://139.155.129.13`。首次打开面板会要求输入**团队访问码**，输入一次后只保存在本机（`$DSH_HOME/ding-wall/connection.json`，权限 600），不会写进仓库或浏览器。

### 本机墙（可选）

如果只想在这台电脑上单独使用，不连接团队服务，在 profile 补丁里把 `serverUrl` 设为空：

```yaml
- id: ding-wall
  name: dsh-ding-wall
  config:
    serverUrl: ""
```

这样数据存在本机 `$DSH_HOME/ding-wall/wall.json`，不联网。

### 换一个墙服务（高级）

团队墙服务端不在本仓库内；插件只依赖一套很小的 JSON + SSE 接口。要连接其它自建墙，覆盖 `serverUrl` / `serverToken`（自签证书再加 `serverCa`）：

```yaml
- id: ding-wall
  name: dsh-ding-wall
  config:
    serverUrl: "https://your-wall.example.com"
    serverToken: "your-team-access-code"
    # serverCa: |
    #   -----BEGIN CERTIFICATE-----
    #   ...
    #   -----END CERTIFICATE-----
```

如果只是队友要加入默认团队墙：安装/更新插件 → 完全重启 Harness → 在面板里输入团队访问码即可，不需要手动改配置。

## 快捷键

| 快捷键 | 操作 |
| --- | --- |
| `Ctrl`/`⌘` + `Enter` | 提交当前弹层 |
| `Esc` | 关闭弹层 |

## 开发

```bash
npm test
# 或者：node --test test/host.test.mjs test/client.test.mjs
```

无需安装依赖，测试直接跑在 Node.js 20+。

| 路径 | 说明 |
| --- | --- |
| `package.json` | DSH 插件包清单（`dsh.bundle` + `dsh.client`） |
| `cordis.patch.yml` | 插件包补丁：侧栏入口 + 主面板 |
| `lib/index.js` | 宿主插件：本地存储、共享模式代理、`/api/ding-wall/*` 路由 |
| `lib/store.js`、`lib/api.js`、`lib/sse.js` | 本地 API、原子 JSON 落盘、SSE 广播 |
| `lib/proxy.js` | 共享模式反向代理（含 SSE、访问码与 CA 固定） |
| `client.js` | 预构建客户端 bundle：React 面板、样式、中英词典 |
| `test/` | 宿主与客户端契约测试 |

## 许可证

[MIT](LICENSE) © Into the Numind
