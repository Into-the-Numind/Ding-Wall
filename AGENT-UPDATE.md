# 让 Agent 更新「钉一钉」并改成可一键更新的 git 安装

把下面整段话发给**对方自己的 Agent**（DeepSeek Harness、Claude Code、Codex 等都可以）。  
目标有两个：把插件升到最新版，并让安装目录变成干净的 git clone，之后就能在面板里一键更新。

---

```text
请帮我安装/更新 DeepSeek Harness 的「钉一钉」面板插件，并把它改成以后能在面板里一键更新的 git 安装。

仓库：
https://github.com/Into-the-Numind/Ding-Wall

背景与约束：
- 这个插件可能已经用 zip / 本地目录装过，也可能从未安装；旧目录里不一定有 .git。
- 插件数据（墙内容、名片、团队访问码）在 $DSH_HOME/ding-wall/，不在插件代码目录里。
- 不要动服务器、不要改团队墙访问码、不要删除 $DSH_HOME/ding-wall/。
- 不要把 zip 解压目录作为最终安装目录；最终目录必须是 git clone。
- 如果路径、权限或插件注册方式不确定，先问我，不要直接删除。

请按顺序执行：

1. 找到当前 DSH profile 和已安装的插件目录
   - $DSH_HOME 默认是 ~/.dsh；Windows 是 %USERPROFILE%\.dsh。
   - 检查 $DSH_HOME/profiles/*/package.json 和 node_modules 中的 dsh-ding-wall，确认插件实际指向哪个目录。
   - 解析软链接，记录真实目录路径。
   - 如果从未安装，使用标准目录：
     macOS/Linux: ~/dsh-plugins/dsh-ding-wall
     Windows: %USERPROFILE%\dsh-plugins\dsh-ding-wall

2. 如果当前目录已经是本仓库的 git clone
   cd <插件目录>
   git fetch origin main
   git checkout main
   git pull --ff-only
   git status --porcelain
   工作区必须干净；然后跳到第 5 步。

3. 如果当前是 zip / 复制目录，里面没有 .git
   - 先把旧目录完整复制或移动成旁边的备份：<目录>.backup-<时间戳>
   - 如果旧路径是软链接，先解析真实目录；移动/替换真实目录，保留软链接路径不变。
   - 然后用同一个真实路径 clone：
     git clone https://github.com/Into-the-Numind/Ding-Wall.git <旧目录的真实路径>
   - 保持 DSH profile 原来的注册路径不变，避免出现两份插件。
   - 不要删除备份，直到我确认新版本正常。

4. 如果没有安装过
   git clone https://github.com/Into-the-Numind/Ding-Wall.git <标准目录>
   - 如果你有 DSH 的 plugin_manager 工具，就用 install_bundle 安装这个绝对目录；
   - 如果没有，最后告诉我：需要在 Harness 的「插件 → 添加插件 → 本地目录」选择这个目录并启用。

5. 确认最终安装满足一键更新条件
   - <安装目录>/.git 存在；
   - git branch --show-current 是 main；
   - git remote get-url origin 指向 https://github.com/Into-the-Numind/Ding-Wall.git；如果指向 fork/旧仓库，改成这个官方地址；
   - git status --porcelain 为空；
   - package.json 的 version 不低于 0.6.4（或当前 origin/main 最新版本）；
   - DSH profile 的插件注册确实指向这个 git 目录，不能还指向旧的 zip 目录。

6. 不要自己强制关闭正在运行的 Harness
   完成后只告诉我：
   - 最终插件目录；
   - 当前版本号；
   - 是否需要在插件管理器里移除/重新添加条目；
   - 并提醒我「完全退出并重启 DeepSeek Harness」。

7. 重启后验证
   - 打开「钉一钉」，右上角版本号应是最新版；
   - 以后有新版本时，面板顶部会出现「发现新版本 / 更新」；
   - 点击更新后如果提示宿主变化，再完整重启一次 Harness。

不要执行服务器部署，不要修改团队访问码，不要删除 $DSH_HOME/ding-wall/。
```

---

## 为什么这样能一键更新

「钉一钉」的自动更新依赖安装目录本身是一个干净的 git clone（有 `.git`、分支 `main`、工作区干净）。  
zip 安装目录没有 `.git`，所以面板更新按钮不可用；按上面的提示词换成 git 目录后，以后只需：

1. 打开面板，点顶部的「更新」；
2. 如果提示宿主变化，完全退出并重启 Harness。

数据、名片和团队访问码都不会因为换安装目录而丢失。
