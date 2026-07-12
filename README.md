# 彼源 AI 文档

[![Deploy to GitHub Pages](https://github.com/realerikk0/biyuan-docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/realerikk0/biyuan-docs/actions/workflows/deploy.yml)

[彼源 AI](https://biyuan.ai) 的官方文档站——API 网关与 AI 工作台的接入指南、API 参考和常见问题。

**在线阅读：[doc.biyuan.ai](https://doc.biyuan.ai)**

## 文档内容

- **快速开始** — 控制台登录、令牌创建、第一条 API 请求
- **模型能力** — 聊天、补全、嵌入、图像生成与编辑、视频生成（Kling）、音频与实时
- **客户端接入** — [Cursor 配置](docs/integrations/cursor.mdx)、[Cursor 模型覆盖](docs/integrations/cursor-model-coverage.mdx)、[TRAE IDE 配置](docs/integrations/trae.mdx)、[TRAE IDE 模型覆盖](docs/integrations/trae-model-coverage.mdx)，以及 Claude Code、OpenAI Codex、Cherry Studio、Lobe Chat、NextChat、Open WebUI、OpenCode
- **平台管理** — 模型分组、令牌管理、定价与额度、错误与重试
- **API 参考** — 鉴权方式与 OpenAI 兼容性说明

## 本地开发

需要 Node.js 20 或以上。

```bash
npm ci        # 安装依赖
npm start     # 启动开发服务器（热更新）
```

```bash
npm run build   # 构建静态站点到 build/
npm run serve   # 本地预览构建产物
npm run typecheck
```

## 目录结构

```
docs/               文档正文（MDX）
├── getting-started/    快速开始
├── models/             模型能力
├── integrations/       客户端接入指南
├── platform/           平台管理
├── api-reference/      API 参考
└── faq/                常见问题
snippets/           跨页面共享的内容片段
src/                首页与自定义样式
static/             静态资源（图片、CNAME、OpenAPI 规范）
sidebars.ts         侧边栏结构
docusaurus.config.ts  站点配置
```

## 部署

基于 [Docusaurus 3](https://docusaurus.io/) 构建。推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages（自定义域名 `doc.biyuan.ai`）；Pull Request 会触发构建验证但不部署。

## 贡献

欢迎提交 Issue 和 Pull Request。每个文档页面底部都有「编辑此页」链接，可直接跳转到对应源文件。
