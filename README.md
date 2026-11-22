# LumenHub · 个人艺人信息助手

<p align="center">
  <img src="lumenhub-demo-docs/lumenhub-readme-hero.svg" alt="LumenHub 个人艺人信息助手" width="100%" />
</p>

<p align="center">
  <strong>把喜欢的艺人，变成一条随时可追踪的个人信息流。</strong><br />
  基于 OpenDot Agent Runtime 打造的个人兴趣型 Personal Agent。
</p>

<p align="center">
  <a href="https://lumenhub.treasuresyq.top">在线演示</a> ·
  <a href="https://lumenhub.treasuresyq.top/mobile">移动端演示</a> ·
  <a href="https://github.com/treasuresyq/open-design">OpenDesign</a> ·
  <a href="LICENSE">许可证</a>
</p>

<p align="center">
  <img alt="status" src="https://img.shields.io/badge/status-in%20development-c2410c?style=flat-square" />
  <img alt="runtime" src="https://img.shields.io/badge/runtime-OpenDot%20%2B%20Pi%20Agent-7c2d12?style=flat-square" />
  <img alt="frontend" src="https://img.shields.io/badge/demo-static%20HTML%20%2B%20CSS%20%2B%20JS-f97316?style=flat-square" />
</p>

## 这是什么

LumenHub 是一个为个人兴趣场景设计的艺人信息助手。它不面向演艺企业的商务管理，而是帮助用户持续了解自己喜欢的艺人：最近有什么动态、参加了什么活动、什么时候直播、有哪些新作品，以及哪些信息值得稍后回看。

这个仓库现在由两部分组成：

| 部分 | 作用 |
| --- | --- |
| **OpenDot 根目录工程** | 真实的 Agent、Web、Runtime、Workspace、记忆、权限、渠道和部署源码；原 opendot-source 内容已提升到根目录。 |
| **LumenHub 演示层** | public/ 中的轻量静态产品演示，以及 lumenhub-demo-worker/、lumenhub-demo-docs/ 中与演示部署有关的独立文件。 |

这样既保留 OpenDot 的完整工程能力，又保留可以直接打开的 LumenHub 产品展示。后续业务能力会在根目录源码上继续实现，而不是只停留在静态页面换皮。

## 产品方向

LumenHub 的核心问题很简单：

> 我关注的艺人最近有什么值得我知道的事情？

它计划围绕“关注—聚合—理解—提醒”建立个人信息闭环：

- **关注艺人**：维护个人关注列表、标签和偏好。
- **动态聚合**：整理演出、直播、综艺、影视、音乐、采访和公开社交动态。
- **对话检索**：用自然语言询问某位艺人的近期活动、作品或新闻。
- **时间线摘要**：按时间、艺人和内容类型生成易读摘要。
- **提醒与收藏**：保存重要活动、直播时间和想要回看的内容。
- **来源与时间**：标注信息来源和更新时间，区分已确认事实与待核验内容。

## 演示中的体验

当前 public/ 是一套可以直接访问的静态交互演示，用于表达 LumenHub 的产品方向和视觉语言。示例数据围绕艺人动态、活动、直播与新作品组织，不代表已经接入真实平台或实时数据。

~~~text
你：帮我看看林夏最近有什么值得关注的动态？

Lumen：最近有 3 条值得关注：
      · 11 月 28 日 19:00｜上海｜直播活动｜信息已确认
      · 新单曲《潮汐之后》已发布｜音乐平台｜昨天更新
      · 12 月初将参与一档访谈节目｜节目组预告｜待正式播出确认
      我可以继续帮你设置直播提醒，或整理成一份本周追踪清单。
~~~

## 架构

~~~text
┌──────────────────────────────────────────────────────────┐
│ LumenHub Demo                                             │
│ public/ · 对话展示 · 动态卡片 · 移动端页面                │
└──────────────────────────────┬───────────────────────────┘
                               │ 静态部署
                               ▼
                  lumenhub-demo-worker/

┌──────────────────────────────────────────────────────────┐
│ OpenDot Runtime                                            │
│ Agent · Workspace · Memory · Tools · Channels · Web/PWA   │
│ 根目录 src/、web/、apps/、container/、shared/、tests/      │
└──────────────────────────────┬───────────────────────────┘
                               │ 后续业务实现
                               ▼
                 艺人信息聚合与个人提醒能力
~~~

根目录源码保留了 OpenDot 原有的工程边界和测试结构。LumenHub 的业务改造会优先落在产品层、Agent 能力层和数据接入层，避免破坏 Runtime、权限、Workspace 与执行安全边界。

## 目录结构

~~~text
.
├─ src/                  # OpenDot 后端与 Agent Runtime
├─ web/                  # OpenDot Web / PWA 前端
├─ apps/                 # Agent 应用与 Worker
├─ container/            # Agent Runner 与隔离执行环境
├─ shared/               # 共享协议与类型
├─ electron/             # Desktop Shell
├─ tests/                # 单元、集成与验收测试
├─ docs/                 # OpenDot 工程设计、API、安全与验收文档
├─ public/               # LumenHub 静态演示站
├─ lumenhub-demo-worker/ # 静态演示 Worker 入口，避免与 OpenDot src/ 重名
├─ lumenhub-demo-docs/   # 静态演示站的视觉资源与说明
├─ README-demo.md        # 原静态演示 README 备份
├─ package.json          # OpenDot 根工程脚本
└─ wrangler.jsonc        # LumenHub 静态演示部署配置
~~~

## 本地运行演示

只预览 LumenHub 静态页面：

~~~bash
python3 -m http.server 8788 --directory public
~~~

然后访问：

- <http://localhost:8788/>
- <http://localhost:8788/mobile.html>

运行 OpenDot 工程需要 Node.js >=22.19.0，具体开发、构建和测试命令见 package.json、DEMO.md 以及 docs/。

## 部署演示站

演示站继续使用仓库根目录的 public/，部署配置中的 Worker 入口位于 lumenhub-demo-worker/worker.js，不会与 OpenDot 根目录 src/ 混淆。

~~~bash
npm install
npx wrangler deploy
~~~

Vercel 配置仍可用于静态站：

~~~bash
npx vercel --prod
~~~

## 真实性边界

- 当前 public/ 是产品交互演示，使用演示数据。
- 根目录的 OpenDot 工程是后续实现 LumenHub Personal Agent 的技术底座。
- 尚未接入的平台数据、实时爬取、账号授权和提醒服务不会被 README 或演示页面暗示为已经完成。
- 真实上线前需要补齐数据来源授权、去重与更新策略、隐私保护、错误处理和端到端验收。

## 许可证与来源

本仓库根目录工程文件保留自 OpenDot 源码快照，并继续保留其原有许可证与工程文档。LumenHub 的品牌、演示内容和个人产品方向由 TreasuresYQ 定制。使用或再分发根目录源码前，请同时阅读 LICENSE 与 SECURITY.md。

---

由 **TreasuresYQ** 维护。

