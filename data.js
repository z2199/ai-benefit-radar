/* ============================================================
 * AI 福利雷达 · 站点数据
 * 所有条目均为公开信息聚合，链接指向官方页面。
 * 福利状态以官方页面为准，本站每日核验更新。
 * ============================================================ */

const TODAY = "2026-11-27";

/* ---------- 快讯 ---------- */
const FLASH = [
  {
    badges: ["hot", "time"],
    title: "Google AI Pro 黑五 5 折年付：日区 JP¥14,500/年",
    desc: "免学生认证直订，官方活动页面核验。活动随时可能结束，先到先得。",
    link: "https://one.google.com/"
  },
  {
    badges: ["free"],
    title: "千问办公免费领 1 个月会员",
    desc: "复制链接下载电脑端，说一句话即可到账。官方活动口径，附操作截图。",
    link: "https://www.aliyun.com/"
  },
  {
    badges: ["hot", "time"],
    title: "GPT 5 折 3 个月订阅玩法：资格号 + 自办国际卡",
    desc: "适合已有资格号且愿意自办卡的用户，注意渠道质保边界。",
    link: "https://chatgpt.com/"
  }
];

/* ---------- 今日更新 ---------- */
const UPDATES = {
  new: [
    { title: "K-EXAONE 2.5（750B）托管 API 免费调用", meta: "按每日速率限制 · 免绑卡", link: "https://openrouter.ai/" },
    { title: "Pro 年付订阅省 20%，另送首月 1,000 credits", meta: "官方活动页 · 限时", link: "https://www.cursor.com/" },
    { title: "fal Seedance 2.5：新账号免费领 5 条视频", meta: "新用户专享 · 有效期 30 天", link: "https://fal.ai/" }
  ],
  updated: [
    { title: "OpenCode 免费模型由 11 款增至 12 款", meta: "已核验官方模型列表", link: "https://opencode.ai/" },
    { title: "阿里云 conditions 条款更新", meta: "改为当日页面实际可见口径", link: "https://www.aliyun.com/" },
    { title: "LibTV 截止口径更新", meta: "以官方最新公告为准", link: "https://www.aliyun.com/" }
  ],
  ended: [
    { title: "千问办公：新注册 2,000 积分", meta: "活动已于今日结束", link: "https://www.aliyun.com/" },
    { title: "教育计划：大学生教师免费会员", meta: "仅阿里云列表口径，夸克细则未核", link: "https://www.aliyun.com/" },
    { title: "Intl 支持 DeepSeek-V4.1-Flash-1017", meta: "截至 10-31，已下架", link: "https://platform.deepseek.com/" }
  ]
};

/* ---------- 排行榜 ---------- */
const RANKINGS = [
  {
    id: "free-api", name: "免费 API 榜", icon: "API", count: 99, blurb: "免绑卡直连",
    color: "#e6f7f0", ink: "#12805c",
    items: ["OpenRouter 免费档", "Google AI Studio", "Cloudflare Workers AI", "智谱 GLM Flash"],
    lead: "OpenRouter 免费模型"
  },
  {
    id: "tools", name: "工具客户端榜", icon: "TOOL", count: 30, blurb: "编程与桌面端",
    color: "#eef0ff", ink: "#4f46e5",
    items: ["OpenCode", "Cursor 免费层", "Claude 网页版", "通义灵码"],
    lead: "OpenCode"
  },
  {
    id: "paid-sub", name: "付费订阅榜", icon: "SUB", count: 17, blurb: "主力省钱方案",
    color: "#fff3e2", ink: "#b45309",
    items: ["ChatGPT Plus", "Notion 会员", "Grok Plus", "Gemini AI Pro"],
    lead: "ChatGPT Plus"
  },
  {
    id: "paid-api", name: "付费 API 榜", icon: "USD", count: 15, blurb: "高倍杠杆额度",
    color: "#f3edff", ink: "#7c3aed",
    items: ["DeepSeek API", "硅基流动", "OpenRouter 付费档", "fal.ai"],
    lead: "DeepSeek API"
  },
  {
    id: "identity", name: "身份专享榜", icon: "ID", count: 16, blurb: "学生与开发者",
    color: "#e6f7f0", ink: "#12805c",
    items: ["GitHub Student Pack", "JetBrains 教育版", "Google academic 名额", "AWS Educate"],
    lead: "GitHub Student Pack"
  },
  {
    id: "media", name: "多媒体生成榜", icon: "AI", count: 19, blurb: "生图·视频·音频",
    color: "#fdeceb", ink: "#b42318",
    items: ["fal.ai 免费额度", "可灵 AI", "Suno", "ElevenLabs"],
    lead: "fal.ai 免费额度"
  }
];

/* ---------- 低价订阅 ---------- */
const DEALS = [
  { name: "ChatGPT Plus", price: "¥36", unit: "起", desc: "主流主力方案，适合长期高频使用。", note: "渠道价随时波动，购前核对质保" },
  { name: "日区 Gemini 学生价", price: "约 33 元", unit: "/月", desc: "用 4 年含 5TB，风控严重暂时暂停。", note: "风控暂停，谨慎", warn: true },
  { name: "Notion 会员", price: "¥11.25", unit: "/3月", desc: "笔记与协作工具，低价档稳定。", note: "官方原文可查" },
  { name: "Meta Muse", price: "¥3.8", unit: "起", desc: "轻量尝鲜方案，适合短期体验。", note: "新渠道，注意时效" },
  { name: "Grok Plus", price: "¥39.88", unit: "起", desc: "X 生态整合，适合实时信息场景。", note: "价格波动较大" },
  { name: "Claude Pro", price: "询价", unit: "", desc: "有渠道，但封号严重，不建议主力。", note: "封号严重，谨慎", warn: true },
  { name: "Midjourney", price: "¥29", unit: "起", desc: "生图主力，基础套餐够用。", note: "以官方订阅页为准" },
  { name: "Perplexity Pro", price: "¥19", unit: "起", desc: "搜索型 AI，适合研究与资料整理。", note: "年付更划算" }
];

/* ---------- 实操攻略 ---------- */
const GUIDES = [
  { title: "国际虚拟卡自办", desc: "从注册到绑卡全流程", icon: "卡" },
  { title: "GPT 免费团队车位", desc: "合规共享与席位说明", icon: "GPT" },
  { title: "Muse 注册攻略", desc: "新用户开通步骤", icon: "M" },
  { title: "千问办公免费会员", desc: "一句话领 1 个月", icon: "问" },
  { title: "Magpie 网关接入", desc: "模型路由配置", icon: "网" },
  { title: "Hark 云端 Agent", desc: "部署与调用", icon: "H" },
  { title: "Today 注册福利", desc: "新账号权益领取", icon: "T" },
  { title: "AWS Quick 桌面版", desc: "云端桌面搭建", icon: "AWS" },
  { title: "谷歌账号使用入口", desc: "注册与风控注意", icon: "G" },
  { title: "ChatGPT 邮件换绑", desc: "账号安全操作", icon: "邮" },
  { title: "OpenRouter 免费模型", desc: "免绑卡直连配置", icon: "OR" },
  { title: "GitHub 学生包申请", desc: "开发者权益验证", icon: "GH" }
];

/* ---------- 福利库 ---------- */
const BENEFITS = [
  { title: "OpenRouter 免费模型与免费档限速", desc: "聚合多家免费模型，免绑卡直连，按速率限制调用。", category: "免费 API", region: "海外", type: "免费", tags: ["免绑卡", "多模型"], link: "https://openrouter.ai/" },
  { title: "智谱 Flash 系列免费模型与 Batch 折扣", desc: "GLM Flash 系列免费调用，批量任务另有折扣。", category: "免费 API", region: "国内", type: "免费", tags: ["免绑卡", "中文强"], link: "https://open.bigmodel.cn/" },
  { title: "腾讯混元生文首次开通免费 100 万 tokens", desc: "首次开通赠 100 万 tokens，有效期 1 年。", category: "免费 API", region: "国内", type: "额度", tags: ["100万 tokens", "1年有效"], link: "https://hunyuan.tencent.com/" },
  { title: "微信小程序成长计划 AI 资源包", desc: "开发者成长计划内含 AI 资源额度，需实名认证。", category: "免费 API", region: "国内", type: "额度", tags: ["开发者", "需认证"], link: "https://developers.weixin.qq.com/" },
  { title: "GitHub Student Developer Pack", desc: "学生免费获得数十款开发工具与云额度。", category: "身份专享", region: "海外", type: "会员", tags: ["学生", "需验证"], link: "https://education.github.com/pack" },
  { title: "Base44 for Startups 创始人免费年度许可", desc: "符合条件的初创团队可申请免费年度许可。", category: "身份专享", region: "海外", type: "会员", tags: ["初创", "年度免费"], link: "https://base44.com/" },
  { title: "Affinity 免费专业设计工具", desc: "专业设计套件现可免费使用，功能完整。", category: "工具客户端", region: "全球", type: "免费", tags: ["设计", "永久免费"], link: "https://affinity.serif.com/" },
  { title: "ChatGPT for Academic Researchers：5 万个免费 Plus 名额", desc: "面向学术研究者开放免费 Plus 名额，需申请。", category: "身份专享", region: "海外", type: "会员", tags: ["学术", "限量"], link: "https://openai.com/" },
  { title: "Google AI Studio 免费额度", desc: "Gemini 模型免费试用额度，支持 API 调用。", category: "免费 API", region: "海外", type: "免费", tags: ["免绑卡", "Gemini"], link: "https://aistudio.google.com/" },
  { title: "Cloudflare Workers AI 免费额度", desc: "每月免费神经元额度，边缘节点低延迟推理。", category: "免费 API", region: "全球", type: "额度", tags: ["边缘", "免绑卡"], link: "https://dash.cloudflare.com/" },
  { title: "Groq 免费推理 API", desc: "高速推理，免费层级按速率限制。", category: "免费 API", region: "海外", type: "免费", tags: ["高速", "限速率"], link: "https://groq.com/" },
  { title: "Hugging Face Inference 免费额度", desc: "开源模型推理免费额度，适合测试与原型。", category: "免费 API", region: "海外", type: "额度", tags: ["开源模型", "原型"], link: "https://huggingface.co/" },
  { title: "DeepSeek API 低价额度", desc: "按量计费，性价比高，新用户有体验额度。", category: "付费 API", region: "国内", type: "折扣", tags: ["低价", "按量"], link: "https://platform.deepseek.com/" },
  { title: "硅基流动新用户免费额度", desc: "国内模型聚合平台，注册赠体验额度。", category: "付费 API", region: "国内", type: "额度", tags: ["新用户", "模型聚合"], link: "https://siliconflow.cn/" },
  { title: "OpenCode 免费模型 12 款", desc: "编程助手客户端，内置 12 款免费模型可用。", category: "工具客户端", region: "全球", type: "免费", tags: ["编程", "12款模型"], link: "https://opencode.ai/" },
  { title: "Cursor 免费层", desc: "AI 编辑器免费额度，适合轻量编程辅助。", category: "工具客户端", region: "海外", type: "免费", tags: ["编程", "免费层"], link: "https://www.cursor.com/" },
  { title: "通义灵码免费使用", desc: "阿里云 AI 编程助手，个人版免费。", category: "工具客户端", region: "国内", type: "免费", tags: ["编程", "国内"], link: "https://lingma.aliyun.com/" },
  { title: "Kaggle 免费 GPU", desc: "每周免费 GPU 时长，适合模型训练与竞赛。", category: "身份专享", region: "海外", type: "免费", tags: ["GPU", "每周"], link: "https://www.kaggle.com/" },
  { title: "Google Colab 免费 GPU", desc: "云端 Notebook，提供免费 GPU/TPU 运行时。", category: "工具客户端", region: "海外", type: "免费", tags: ["GPU", "Notebook"], link: "https://colab.research.google.com/" },
  { title: "fal.ai 新用户免费额度", desc: "生图、视频与音频生成平台，新账号赠额度。", category: "多媒体生成", region: "海外", type: "额度", tags: ["生图", "视频"], link: "https://fal.ai/" },
  { title: "Seedance 免费 5 条视频", desc: "新账号可免费生成 5 条视频，有效期 30 天。", category: "多媒体生成", region: "海外", type: "额度", tags: ["视频", "限时"], link: "https://fal.ai/" },
  { title: "可灵 AI 免费额度", desc: "国产视频生成工具，注册赠免费点数。", category: "多媒体生成", region: "国内", type: "额度", tags: ["视频", "国内"], link: "https://klingai.com/" },
  { title: "Suno 免费额度", desc: "AI 音乐生成，每日免费创作次数。", category: "多媒体生成", region: "海外", type: "免费", tags: ["音频", "每日"], link: "https://suno.com/" },
  { title: "ElevenLabs 免费额度", desc: "语音合成与克隆，免费层每月有额度。", category: "多媒体生成", region: "海外", type: "额度", tags: ["音频", "语音"], link: "https://elevenlabs.io/" },
  { title: "JetBrains 教育版免费许可", desc: "学生与教师可免费使用全系列 IDE。", category: "身份专享", region: "全球", type: "会员", tags: ["学生", "IDE"], link: "https://www.jetbrains.com/community/education/" },
  { title: "Notion 学生免费升级", desc: "用学校邮箱验证可免费升级 Plus 方案。", category: "身份专享", region: "海外", type: "会员", tags: ["学生", "需验证"], link: "https://www.notion.so/" },
  { title: "Canva Pro 教育版免费", desc: "符合条件的教育机构师生可免费使用 Pro。", category: "身份专享", region: "全球", type: "会员", tags: ["教育", "设计"], link: "https://www.canva.com/" },
  { title: "AWS Educate 免费额度", desc: "学生与教育者获得云资源抵扣与学习路径。", category: "身份专享", region: "海外", type: "额度", tags: ["学生", "云服务"], link: "https://aws.amazon.com/education/awseducate/" },
  { title: "阿里云学生计划", desc: "学生认证后享云服务器与 AI 产品优惠。", category: "身份专享", region: "国内", type: "折扣", tags: ["学生", "云服务器"], link: "https://www.aliyun.com/" },
  { title: "豆包免费使用", desc: "字节旗下 AI 助手，网页与客户端免费。", category: "工具客户端", region: "国内", type: "免费", tags: ["国内", "免费"], link: "https://www.doubao.com/" },
  { title: "Kimi 免费使用", desc: "长文本处理与资料整理，基础功能免费。", category: "工具客户端", region: "国内", type: "免费", tags: ["长文本", "国内"], link: "https://kimi.moonshot.cn/" },
  { title: "Perplexity 免费搜索", desc: "AI 搜索与引用溯源，免费层每日有次数。", category: "工具客户端", region: "海外", type: "免费", tags: ["搜索", "引用"], link: "https://www.perplexity.ai/" },
  { title: "Claude 网页版免费层", desc: "Anthropic 官方网页版，基础模型免费使用。", category: "工具客户端", region: "海外", type: "免费", tags: ["对话", "免费层"], link: "https://claude.ai/" },
  { title: "ChatGPT 免费层", desc: "官方网页版基础功能免费，无需付费。", category: "工具客户端", region: "全球", type: "免费", tags: ["对话", "免费层"], link: "https://chatgpt.com/" },
  { title: "ChatGPT Plus 低价订阅", desc: "主力方案，价格透明，注意渠道质保边界。", category: "付费订阅", region: "全球", type: "折扣", tags: ["主力", "需甄别"], link: "https://chatgpt.com/" },
  { title: "Notion 会员低价方案", desc: "笔记协作工具，季付低价渠道稳定。", category: "付费订阅", region: "海外", type: "折扣", tags: ["协作", "季付"], link: "https://www.notion.so/" },
  { title: "Grok Plus 订阅", desc: "X 生态整合，实时信息场景适用。", category: "付费订阅", region: "海外", type: "折扣", tags: ["实时", "X生态"], link: "https://grok.com/" },
  { title: "Google AI Pro 黑五 5 折", desc: "日区年付 5 折，免学生认证直订，限时活动。", category: "付费订阅", region: "海外", type: "折扣", tags: ["黑五", "限时"], link: "https://one.google.com/" },
  { title: "Midjourney 基础订阅", desc: "生图主力工具，基础套餐满足日常需求。", category: "付费订阅", region: "海外", type: "折扣", tags: ["生图", "基础套餐"], link: "https://www.midjourney.com/" },
  { title: "Replicate 按量付费", desc: "模型运行平台，按秒计费，新用户有体验金。", category: "付费 API", region: "海外", type: "额度", tags: ["按量", "模型运行"], link: "https://replicate.com/" },
  { title: "Altare AI Platform Token Plans", desc: "开放模型统一 OpenAI 兼容 API，含 Token 额度。", category: "付费 API", region: "全球", type: "额度", tags: ["OpenAI兼容", "开发者"], link: "https://altare.gg/en/products/inference" }
];

/* 暴露到全局，app.js 使用 */
window.SITE_DATA = { TODAY, FLASH, UPDATES, RANKINGS, DEALS, GUIDES, BENEFITS };
