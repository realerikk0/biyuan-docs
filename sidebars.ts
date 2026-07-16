import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: '产品介绍',
    },
    {
      type: 'category',
      label: '快速开始',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'getting-started/quickstart', label: '快速开始'},
        {type: 'doc', id: 'getting-started/api-quickstart', label: 'API 快速开始'},
        {type: 'doc', id: 'getting-started/core-concepts', label: '核心概念'},
        {type: 'doc', id: 'getting-started/one-million-tokens', label: '1M Token 是多少'},
      ],
    },
    {
      type: 'category',
      label: '在网页里直接使用',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'getting-started/playground', label: '操练场'},
        {type: 'doc', id: 'getting-started/how-to-chat', label: '一键打开聊天应用'},
      ],
    },
    {
      type: 'category',
      label: '接入开发工具',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'integrations/claude-code', label: 'Claude Code'},
        {type: 'doc', id: 'integrations/cursor', label: 'Cursor'},
        {type: 'doc', id: 'integrations/trae', label: 'TRAE IDE'},
        {type: 'doc', id: 'integrations/openai-codex', label: 'OpenAI Codex'},
        {type: 'doc', id: 'integrations/opencode', label: 'OpenCode'},
        {type: 'doc', id: 'integrations/cherry-studio', label: 'Cherry Studio'},
        {type: 'doc', id: 'integrations/lobe-chat', label: 'Lobe Chat'},
        {type: 'doc', id: 'integrations/open-webui', label: 'Open WebUI'},
        {type: 'doc', id: 'integrations/nextchat', label: 'NextChat'},
      ],
    },
    {
      type: 'category',
      label: '模型能力',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'models/chat', label: '聊天与文本'},
        {type: 'doc', id: 'models/completions', label: 'Completions（旧版补全）'},
        {type: 'doc', id: 'models/images', label: '图片模型'},
        {type: 'doc', id: 'models/image-generation', label: '文生图'},
        {type: 'doc', id: 'models/image-editing', label: '图片编辑'},
        {type: 'doc', id: 'models/video-generation', label: '视频生成'},
        {type: 'doc', id: 'models/embeddings', label: '嵌入向量'},
        {type: 'doc', id: 'models/audio-and-realtime', label: '音频与实时'},
      ],
    },
    {
      type: 'category',
      label: '令牌、计费与排错',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'platform/token-management', label: '令牌管理'},
        {type: 'doc', id: 'platform/quotas-and-billing', label: '额度与计费'},
        {type: 'doc', id: 'platform/model-groups', label: '模型分组'},
        {type: 'doc', id: 'platform/errors-and-retries', label: '错误与状态码'},
      ],
    },
    {
      type: 'category',
      label: 'API 参考',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'api-reference/overview', label: 'API 概览'},
        {type: 'doc', id: 'api-reference/authentication', label: '鉴权方式'},
        {type: 'doc', id: 'api-reference/openai-compatibility', label: 'OpenAI 兼容说明'},
      ],
    },
    {
      type: 'category',
      label: '常见问题',
      collapsible: true,
      collapsed: false,
      items: [
        {type: 'doc', id: 'faq/general', label: '通用问题'},
        {type: 'doc', id: 'faq/security-and-privacy', label: '安全与隐私'},
      ],
    },
  ],
};

export default sidebars;
