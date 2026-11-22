# LumenHub

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-readme-hero.svg" alt="LumenHub 文娱艺人信息 Personal Agent" width="100%" />
</p>

<p align="center">
  <strong>可以直接对话、持续追踪文娱艺人动态的个人 AI 助手</strong><br />
  把喜欢的艺人、作品、演出与直播交给 LumenHub，随时了解最新信息、整理时间线并设置提醒。
</p>

<p align="center">
  <a href="https://github.com/treasuresyq/LumenHub-Personal-Agent">GitHub</a> ·
  <a href="https://lumenhub.treasuresyq.top">在线演示</a> ·
  <a href="https://lumenhub.treasuresyq.top/mobile">移动端演示</a> ·
  <a href="DESIGN.md">设计规范</a> ·
  <a href="docs/API.md">API</a> ·
  <a href="SECURITY.md">安全策略</a>
</p>

## 产品定位

LumenHub 面向文娱艺人信息场景，是一个以“关注—聚合—理解—提醒”为核心的个人 Personal Agent。它服务于想持续了解喜欢艺人的个人用户，也为后续接入艺人本人、经纪团队或内容运营方的信息维护能力预留了 Agent、Workspace、Memory、权限与渠道边界。

用户不需要在演出日历、直播预告、音乐平台、影视资讯和公开动态之间反复切换；可以直接问 LumenHub：某位艺人最近有什么活动、什么时候直播、有没有新作品、哪些信息已经确认，以及接下来值得关注什么。

- **艺人关注**：维护关注列表、艺人标签、内容偏好与想追踪的主题。
- **动态聚合**：整理演出、直播、综艺、影视、音乐、采访和公开社交动态。
- **对话检索**：用自然语言询问某位艺人的近期活动、作品、行程与公开信息。
- **时间线理解**：把零散动态按艺人、时间、城市、内容类型和来源整理成可读摘要。
- **收藏与提醒**：保存演出、直播、新歌、新剧和重要公告，形成个人追踪清单。
- **来源与新鲜度**：标注信息来源、发布时间、更新时间和核验状态，区分已确认事实与待核验内容。

当前静态页面展示的是 LumenHub 的产品体验方向；根目录的 OpenDot 工程提供后续 Agent、Runtime、Workspace、Memory、渠道与执行能力的源码底座。演示数据不代表已经接入真实平台、实时爬取或艺人团队内部系统。

## 界面与体验

LumenHub 的产品体验以“对话先行，信息可核验”为设计原则：用户从一个艺人问题开始，助手给出结论、时间线和来源，再按需展开活动详情、作品卡片、提醒设置或原始链接。

演示站采用暖琥珀橙（#c2410c）、深棕和奶油色作为品牌语义：琥珀色表示正在发生或值得关注的动态，深色用于承载艺人、时间和来源等核心信息，浅色卡片用于呈现日历、活动和作品。

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-readme-hero.svg" alt="LumenHub 艺人动态与活动信息演示" width="900" />
</p>

下面是当前 LumenHub 演示站的真实界面截面，覆盖桌面端对话、档期检索、商务邀约准备、信息来源核验以及移动端访问路径：

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-desktop-chat.png" alt="LumenHub 桌面端艺人信息对话界面" width="900" />
</p>

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-availability-chat.png" alt="LumenHub 艺人档期与日历检索界面" width="900" />
</p>

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-booking-prep.png" alt="LumenHub 演艺商务邀约准备界面" width="900" />
</p>

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-source-review.png" alt="LumenHub 艺人信息来源与新鲜度核验界面" width="900" />
</p>

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-mobile-chat.png" alt="LumenHub 移动端艺人信息对话界面" width="420" />
</p>

<p align="center">
  <a href="https://lumenhub.treasuresyq.top">打开桌面端演示</a> ·
  <a href="https://lumenhub.treasuresyq.top/mobile">打开移动端演示</a>
</p>

静态演示中的艺人、活动、直播、作品和更新时间均为产品叙事用的示例数据。它用于验证信息层级、对话路径、桌面 / 移动端布局和品牌表达，不证明真实数据源、实时模型能力或平台授权已经完成。

## 品牌与兼容性

项目和应用品牌为 **LumenHub**，个人署名为 **TreasuresYQ**。LumenHub 的产品层使用文娱艺人信息、作品、活动、来源和提醒等业务语言；OpenDot 根目录工程中的 Runtime、Workspace、Session、Memory、Channel、Capability 与执行安全边界保持源码级兼容。

为避免破坏原有工程能力，根目录源码中的部分兼容标识仍会保留，包括 MINICLAW_* 环境变量、miniclaw 包 / 工具名称、已有数据库与 API、Cookie / 存储键、Docker 镜像标签以及 Electron 标识。这些是运行兼容层，不代表用户界面仍使用原产品品牌。详细边界见 [品牌兼容说明](docs/opendot-brand-compatibility.md)。

LumenHub 业务改造遵循以下原则：

- 不把公开演示数据伪装成真实艺人档期或实时动态。
- 不抓取、存储或公开未经授权的私人行程、联系方式和内部商务信息。
- 不因艺人名称相同而合并不同人物；艺人身份需要可核验的来源或人工确认。
- 不把传闻、粉丝讨论和官方公告混为同一可信等级。
- 不修改 OpenDot 内部函数、协议和安全边界来换取表面上的品牌替换。

## 核心功能

### Agent 与艺人关注

- 用 Agent Profile 保存 LumenHub 的助手身份、模型、思考级别、Skills、MCP 与执行策略。
- 以关注的艺人和内容主题作为个人 Workspace 的业务上下文。
- 支持记录“我想知道什么”：新作品、演出、直播、综艺、采访、公开活动或城市信息。
- 将用户的关注偏好、已读状态、收藏和提醒设置与个人 Session 隔离。
- 后续可为艺人本人或经纪团队提供独立 Workspace，用于维护可公开发布的艺人资料与活动信息。

### 动态聚合与信息检索

- 将演出、直播、线下活动、综艺、影视、音乐、采访和公开动态统一为信息条目。
- 支持按艺人、城市、日期、内容类型、作品和来源进行筛选。
- 对同一动态进行来源归并、发布时间排序和重复信息识别。
- 在回答中提供“发生了什么、什么时候、在哪里、来源是什么、是否已确认”的结构化结论。
- 对没有可靠来源的内容明确标记待核验，不让助手用猜测填补事实空白。

### 作品与活动时间线

- 以艺人为中心展示演出、直播、发布、上映、播出、采访和公开活动时间线。
- 以日历视图呈现用户关注的未来事件和已收藏提醒。
- 允许从一条动态继续追问，例如“这场直播几点开始”“还有哪些城市”“这部作品在哪里可以看”。
- 通过来源、更新时间和状态标签帮助用户判断信息的新鲜程度。
- 后续可接入经授权的官方日历、RSS、公开 API、团队后台或人工录入数据。

### Pi Agent Runtime

- 基于 Pi Agent Runtime 提供 prompt、流式输出、工具调用、Session 持久化与恢复。
- 支持 abort、follow-up、原生 compaction 和持久化 JSONL Session。
- 复用现有 MCP capability handler，并映射为稳定的 mcp__miniclaw__* 工具。
- Subagents 通过 Pi extension 与显式的 spawn / stop 生命周期桥接，可用于分别处理艺人动态检索、信息去重和摘要生成。
- Runtime 不会静默假装拥有缺失能力；尚未接入的搜索、抓取或平台 API 能力会保持明确不可用。

### Memory 与上下文

- Memory 按 Workspace 隔离，不在不同用户、艺人或信息空间之间隐式共享。
- 支持保存用户关注偏好、已确认事实、收藏、阅读状态和提醒决策。
- 写入使用 revision 与 compare-and-set，避免并发更新覆盖用户的收藏或提醒。
- 每条信息可记录来源 Session、来源类型、观察时间和变更历史，便于回溯 provenance。
- Runtime 只注入当前用户允许使用的艺人信息、收藏和偏好，不把未经授权的私人信息当作普通记忆。

### Skills、MCP 与 Plugins

- 内置、宿主机、项目、用户、Workspace 和 Plugin 层级的 Skills 统一解析。
- 能力库集中展示艺人信息检索、来源核验、摘要整理、提醒管理和内容导出的可用状态。
- Plugin Catalog 支持扫描、导入、版本快照和用户启用配置。
- Agent 运行前计算有效能力 Manifest，并按策略注入 Skills、MCP、Memory、Workspace 与渠道上下文。
- 路径穿越、符号链接逃逸、越权 Workspace 与未授权 capability 会在边界层拒绝。

### 渠道与提醒自动化

- 支持将消息渠道绑定到指定 Workspace 或个人 Session，并按用户、话题和 owner 规则进行 ACL 判断。
- 支持通过 Web、PWA、Electron 以及后续接入的消息渠道接收艺人动态摘要与提醒。
- Scheduler 支持 Cron、固定间隔和一次性提醒，提供立即运行、暂停、取消、运行历史和结果投递。
- 后台任务、Subagent 和渠道回复沿用同一套 Workspace、Session、owner 与权限上下文。
- 提醒只针对用户主动关注或收藏的内容，不默认订阅或推送与用户无关的信息。

### Electron Desktop

- Electron 只是 Desktop Shell，复用现有 Web Client，不在 Renderer 中承载数据库、文件系统、凭证、Docker 或 shell / process 权限。
- Main Process 负责窗口生命周期、外部链接、菜单和受限 IPC；Preload 只暴露白名单 API。
- 默认保留 macOS arm64 打包配置，并保留 Windows、Linux 目标配置。
- 同一套 Renderer 可以连接本地 Backend，也可以通过 MINICLAW_SERVER_URL 连接远程 LumenHub / OpenDot 服务。

## 工作原理

~~~text
Web Client / Electron Desktop / Message Channels
                         │ HTTP + WebSocket / Channel Adapters
                         ▼
                 LumenHub Backend
       Auth · API · Queue · Scheduler · ACL
                         │
        ┌────────────────┼─────────────────┐
        ▼                ▼                 ▼
   Artist Watchlist   Event Records     Source Registry
   User Preferences   Work / Live       Freshness / Status
   Saved Items        Releases           Provenance
                         │
                         ▼
                 Pi Agent Runner
                   Host / Docker
                         │
                         ▼
                Pi Agent Runtime
       Retrieve · Verify · Summarize · Remind
~~~

核心边界保持清晰：Backend 负责认证、用户偏好、艺人信息、来源记录、持久化、队列、调度、渠道和授权；Pi Runner 负责 Agent 执行；Workspace 决定用户与信息的运行边界；来源注册表负责保存信息出处与新鲜度；Electron Renderer 只负责界面和受限的桌面桥接。

当前仓库里的 public/ 是 LumenHub 静态展示层，lumenhub-demo-worker/worker.js 只负责托管它；根目录 src/、web/、apps/、container/ 和 shared/ 是后续把演示产品落到真实 Agent 工程时使用的源码层。

## 快速开始

### 环境要求

- Node.js 22.19 或更高版本（推荐 Node.js 24 LTS；Pi Durable 存储需要内置 SQLite）
- npm
- GNU Make
- 如果使用容器执行模式，需要 Docker

### 先体验 LumenHub 演示

只启动当前静态演示站：

~~~bash
python3 -m http.server 8788 --directory public
~~~

线上演示：

- <https://lumenhub.treasuresyq.top>
- <https://lumenhub.treasuresyq.top/mobile>

### 启动根目录 Agent 工程

根目录工程沿用 OpenDot 的 Backend、Web Client、Agent Runner 和 Electron 开发脚本。首次安装或依赖更新后：

~~~bash
git clone https://github.com/treasuresyq/LumenHub-Personal-Agent.git
cd LumenHub-Personal-Agent

npm install
npm --prefix web install
npm --prefix container/agent-runner install

# 构建 Backend、Web 与 Agent Runner
npm run build:all

# 启动本地 Backend
npm start
~~~

默认地址：<http://127.0.0.1:3000>

开发模式可以直接启动 Backend 和 Vite Web Client：

~~~bash
npm run dev:all
~~~

首次进入时完成管理员初始化和 Provider 配置即可。Provider / 渠道接入可以选择稍后设置，之后再在设置中补齐模型和渠道配置。当前业务层的艺人信息数据模型、经授权的数据接入和提醒产品化仍在持续开发中。

Agent 容器镜像默认沿用兼容配置，可通过 MINICLAW_CONTAINER_IMAGE 或 CONTAINER_IMAGE 覆盖。容器模式要求 Docker 可用且镜像已安装；也可以在仓库根目录执行：

~~~bash
docker build --pull -t helsome/miniclaw-agent:latest container
~~~

第三方 OpenAI Completions 接口需在 Provider 的自定义环境变量中设置 MINICLAW_MODEL_API=openai-completions；默认协议为 anthropic-messages。生产容器使用镜像内配套源码和 Prompt；仅开发时可显式设置 MINICLAW_CONTAINER_LIVE_SOURCE=true 挂载本机源码。

### 启动 Electron Desktop

先启动 Backend 与 Vite：

~~~bash
npm run dev:all
~~~

再在另一个终端启动桌面端：

~~~bash
MINICLAW_RENDERER_URL=http://127.0.0.1:5173 npm run desktop:dev
~~~

打包命令：

~~~bash
npm run desktop:package:dir
npm run desktop:package
~~~

打包配置位于 [electron/electron-builder.yml](electron/electron-builder.yml)，图标资源位于 [electron/assets](electron/assets)。正式发布前请为目标平台配置签名与公证。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| npm run dev:all | 启动 Backend 与 Vite Web Client |
| npm run build:all | 构建 Backend、Web Client 与 Agent Runner |
| npm run typecheck | 检查 Backend 与 Personal Agent TypeScript |
| make typecheck | 执行 Backend、Web、Agent Runner 的完整类型与文档检查 |
| npm test -- --run | 运行 Vitest 测试 |
| npm run desktop:typecheck | 检查 Electron Main / Preload 类型 |
| npm run desktop:build | 构建 Electron Main / Preload bundle |
| npm run desktop:package:dir | 构建并生成目录形式的桌面应用 |
| npm run desktop:package | 构建并打包桌面应用 |
| make backup | 创建运行时数据备份 |
| make restore FILE=... | 恢复指定备份 |
| make status | 查看 Backend、日志和 Docker 状态 |
| make stop | 停止当前端口上的服务 |

## 配置入口

| 环境变量 | 用途 | 默认值 |
| --- | --- | --- |
| MINICLAW_SERVER_URL | Electron 要连接的 Backend 地址 | http://127.0.0.1:3000 |
| MINICLAW_RENDERER_URL | Electron 要加载的 Renderer 地址 | 与 Server URL 相同 |
| MINICLAW_CONTAINER_IMAGE | Agent Runner 使用的容器镜像 | helsome/miniclaw-agent:latest |
| CONTAINER_IMAGE | 容器镜像的兼容覆盖项 | 同上 |
| WEB_PORT | Makefile 启动 Backend 使用的端口 | 3000 |
| MINICLAW_DEMO_OPEN | 回环地址免登录演示模式 | 关闭 |
| PROVIDER_SETUP_SKIPPED | 没有系统设置时跳过 Provider 引导 | 关闭 |

艺人数据源、账号授权和提醒服务接入时，应单独配置来源凭证与访问边界，不要把 API Key、Session Cookie、私人行程或第三方平台凭证写入命令行历史、截图或提交到仓库。远程部署时使用 HTTPS / WSS，并为反向代理、Cookie 和访问控制配置独立的安全边界。

## 执行与安全边界

- Backend 由 Node.js 运行，负责认证、API、WebSocket、队列、调度、渠道连接、Provider、用量和 SQLite 持久化。
- Docker 只隔离 Agent 执行环境，不承载 Desktop UI，也不替代 Backend 的授权层。
- Electron BrowserWindow 使用 contextIsolation、关闭 nodeIntegration 和 sandbox。
- Renderer 不直接读取文件、数据库或凭据；需要本机能力时只通过受限 Preload IPC 调用。
- 外部链接由 Main Process 校验协议后打开；Renderer 导航限制在允许的 Backend / Renderer origin 内。
- Workspace ACL、owner、用户角色、系统权限和 Host 执行策略在服务端共同判定，不能因为拥有某一层权限就自动越过其他边界。
- 艺人信息来源、用户收藏、提醒和 Workspace 记忆继承用户、Agent、Workspace 与 Session 上下文。
- 对公开内容也要保留来源、更新时间和删除 / 更正路径；对私人或未授权信息默认拒绝采集和传播。

更多权限约束见 [docs/ACL-MATRIX.md](docs/ACL-MATRIX.md)，安全问题请参考 [SECURITY.md](SECURITY.md)。

## 项目状态

LumenHub 当前处于“完整 Agent 工程底座已整理、业务产品层持续改造”的开发阶段。仓库已经包含：

- OpenDot 根目录 Agent Runtime、Backend、Web Client 与 Electron Desktop Shell。
- Agent Profile、Workspace、Session、Memory、Skills、MCP、Plugins 和 Subagents。
- 多用户认证、ACL、owner 生命周期、调度任务、用量和渠道接入。
- Host / Docker 双执行边界，以及 Electron 打包配置。
- LumenHub 静态演示站、移动端页面、暖琥珀品牌、艺人活动与作品示例数据。
- 根目录 README、部署配置和演示 Worker 与源码层的清晰区分。

尚未完成或不应被演示误认为已完成的部分包括：真实艺人平台接入、实时动态抓取、数据源授权、来源去重、艺人身份消歧、可靠提醒投递和面向艺人团队的后台工作流。没有外部 Provider 时，可以先启动 UI、完成本地初始化，并在设置中稍后补齐配置。

## 路线图

### 近期

- 建立 Artist、Event、Work、Source、Watchlist、Reminder 等 LumenHub 业务模型。
- 接入可授权的公开数据源与人工录入入口，形成来源、更新时间和核验状态。
- 完成“关注艺人 → 查询动态 → 查看时间线 → 收藏 / 提醒”的源码闭环。
- 将静态演示中的艺人、活动、直播和作品卡片逐步替换为 Backend API 数据。
- 完善信息重复合并、艺人身份消歧、删除请求与错误恢复提示。

### 长期

- 支持艺人本人或经纪团队维护经授权的公开资料与活动信息。
- 支持跨来源时间线、个性化摘要、城市与时间筛选和多渠道提醒。
- 提供可审计的来源证据链、信息新鲜度、用户反馈和更正机制。
- 完善跨平台桌面构建、Agent / Plugin / Provider 扩展模型和成本分析。
- 建立面向贡献者的数据源适配、Skill 开发与隐私安全指南。

## 文档

- [docs/API.md](docs/API.md) — HTTP API、认证和主要资源接口
- [docs/ACL-MATRIX.md](docs/ACL-MATRIX.md) — 用户、Workspace、Channel、Host 与任务权限矩阵
- [docs/workspace-memory-v2.md](docs/workspace-memory-v2.md) — Workspace Memory 数据模型、版本与交互边界
- [docs/runtime-migration.md](docs/runtime-migration.md) — Runtime 迁移记录
- [docs/personal-agent/architecture.md](docs/personal-agent/architecture.md) — Personal Agent 架构现状与迁移边界
- [docs/personal-agent/evaluation.md](docs/personal-agent/evaluation.md) — 可复现的验证证据与未验证事项
- [docs/personal-agent/cloudflare-deployment.md](docs/personal-agent/cloudflare-deployment.md) — Cloudflare 路径与部署说明
- [docs/PROMPT-SKILL-RUNTIME-TEST-PLAN.md](docs/PROMPT-SKILL-RUNTIME-TEST-PLAN.md) — Prompt、Skill、Runtime 与 Agent Builder 验证计划
- [docs/opendot-brand-compatibility.md](docs/opendot-brand-compatibility.md) — 兼容标识和品牌边界说明
- [SECURITY.md](SECURITY.md) — 安全问题报告与处理策略

LumenHub 演示层的静态页面、Worker 与部署配置位于：

- [public/](public/) — 桌面 / 移动端静态页面与演示数据
- [lumenhub-demo-worker/worker.js](lumenhub-demo-worker/worker.js) — 静态演示 Worker 路由
- [lumenhub-demo-docs/](lumenhub-demo-docs/) — README 主视觉与演示资源

## 参与贡献

欢迎提交 Issue 与 Pull Request。提交前建议运行：

~~~bash
make typecheck
npm test -- --run
npm run build:all
npm run desktop:typecheck
npm run desktop:build
~~~

如果改动了 LumenHub 的艺人信息模型、数据源适配、提醒逻辑或 UI，请附上来源边界、隐私影响、测试结果和简短的视觉 QA 说明。新增桌面能力优先放在 Main / Preload，并保持 Renderer 不接触 SQLite、filesystem、credentials、Docker 和 shell / process。

## License

本项目保留 OpenDot 工程的 MIT License，详见 [LICENSE](LICENSE)。LumenHub 品牌、演示内容和文娱艺人信息产品方向由 **TreasuresYQ** 定制；使用或再分发根目录源码时，请同时遵守许可证、第三方依赖和来源数据平台的使用规则。

