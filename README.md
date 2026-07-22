# 彼源 AI 文档

[![Deploy to GitHub Pages](https://github.com/realerikk0/biyuan-docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/realerikk0/biyuan-docs/actions/workflows/deploy.yml)

[彼源 AI](https://biyuan.ai) 的官方文档站——OpenAI 兼容 AI 网关的接入指南、API 参考和常见问题。

**在线阅读：[doc.biyuan.ai](https://doc.biyuan.ai)**

## 文档内容

- **快速开始** — 注册、创建令牌、选模型、跑通第一次调用
- **在网页里直接使用** — 操练场(在线测试)、一键打开常用聊天应用
- **接入开发工具** — Cursor、Claude Code、TRAE IDE、OpenAI Codex、OpenCode、Cherry Studio、Lobe Chat、Open WebUI、NextChat
- **模型能力** — 聊天与文本、图片生成与编辑、视频生成、嵌入向量、音频与实时
- **令牌、计费与排错** — 令牌管理、额度与计费、模型分组、错误与状态码
- **API 参考** — API 概览、鉴权方式、OpenAI 兼容说明
- **常见问题** — 通用问题、安全与隐私

> 模型和价格是动态数据，以 [biyuan.ai/models](https://biyuan.ai/models) 为准；文档只给示例，不复制会过期的清单。

## 本地开发

需要 Node.js 20 或以上。

```bash
npm ci        # 安装依赖
npm start     # 启动开发服务器(热更新)
```

```bash
npm run build      # 构建静态站点到 build/
npm run serve      # 本地预览构建产物
npm run typecheck  # 类型检查
```

## 目录结构

```
docs/               文档正文(MDX)
├── getting-started/    快速开始、操练场、一键聊天、核心概念
├── integrations/       客户端接入指南
├── models/             模型能力
├── platform/           令牌、计费、分组、错误
├── api-reference/      API 参考
└── faq/                常见问题
src/                首页重定向与自定义样式
static/             静态资源(图片、CNAME、OpenAPI 规范)
sidebars.ts         侧边栏结构
docusaurus.config.ts  站点配置
```

## 部署

基于 [Docusaurus 3](https://docusaurus.io/) 构建。推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages(自定义域名 `doc.biyuan.ai`)；Pull Request 会触发构建验证但不部署。

## 贡献

欢迎提交 Issue 和 Pull Request。每个文档页面底部都有「编辑此页」链接，可直接跳转到对应源文件。写作请面向**终端用户**：先给结果、用短句、按「去哪里 / 点什么 / 填什么 / 看到什么」组织操作，避免内部实现和测试记录口吻。

### 中文排版注意

加粗**不要以括号、句号等标点结尾再紧跟中文**，否则星号会原样显示在页面上。CommonMark 规定：结尾的 `**` 若前面是标点、后面又紧跟中文，就不构成合法的闭合标记。

- ❌ `只改**服务地址（Base URL）**和**密钥（API Key）**就能接上` — 页面会出现字面的 `**`
- ✅ `只改**服务地址**（Base URL）和**密钥**（API Key）就能接上`

把括号移到加粗外面，让加粗以中文字收尾即可。
