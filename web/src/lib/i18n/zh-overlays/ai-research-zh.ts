import type { StageId, ToolCategory, AiHubTab } from "@/lib/ai-research-data";

export const AI_HUB_TABS_ZH: Record<
  AiHubTab,
  { label: string; desc: string }
> = {
  workflow: {
    label: "AI 科研规划",
    desc: "6 阶段红黄绿灯工作流与选题建议",
  },
  tools: {
    label: "工具推荐",
    desc: "AI 组合匹配与 16 款核验工具",
  },
  prompts: {
    label: "Prompt 工坊",
    desc: "自动填充与测试 10 套 Q1 模板",
  },
  disclosure: {
    label: "合规与披露",
    desc: "风险核查与 APA 格式 AI 披露生成",
  },
  guides: {
    label: "核查与指南",
    desc: "AI 套话与 DOI 审计及 4 本深度指南",
  },
};

export const AI_STAGE_ZH: Record<
  StageId,
  { title: string; shortTitle: string; summary: string }
> = {
  ideation: {
    title: "选题构思与研究缺口识别",
    shortTitle: "选题构思",
    summary:
      "使用 AI 梳理研究问题、头脑风暴潜在变量关系与检验研究框架，但研究缺口必须由真实文献支撑。",
  },
  literature: {
    title: "文献检索、筛选与综述合成",
    shortTitle: "文献综述",
    summary:
      "借助可溯源 DOI 的检索工具快速定位核心论文与引文网络，严禁直接采信无来源的 LLM 生成引用。",
  },
  methods: {
    title: "研究设计、代码辅助与数据分析",
    shortTitle: "方法与分析",
    summary:
      "辅助编写 R / Stata / Python 分析脚本、检查假设条件与排查代码报错，所有统计结论须由研究者独立复现核验。",
  },
  writing: {
    title: "学术写作、润色与逻辑结构",
    shortTitle: "写作润色",
    summary:
      "提升英文语法规范性、清晰度与段落衔接，保留研究者原有学术观点与数据论证，并如实披露 AI 使用情况。",
  },
  review: {
    title: "模拟同行评审与返修回复",
    shortTitle: "模拟审稿",
    summary:
      "在投稿前从审稿人视角排查方法漏洞、识别过度推断与逻辑断层，辅助起草 Response Letter。",
  },
  ethics: {
    title: "学术伦理、数据隐私与 AI 披露",
    shortTitle: "伦理合规",
    summary:
      "遵循 Elsevier、Springer、Wiley、APA 等出版商最新政策，保护未发表稿件与受访者隐私并生成规范披露声明。",
  },
};

export const AI_TOOL_CAT_ZH: Record<ToolCategory, string> = {
  literature: "文献检索与发现",
  "citation-map": "引文图谱分析",
  screening: "系统综述筛选",
  "reading-pdf": "PDF 精读与问答",
  writing: "学术写作与润色",
  "coding-data": "编程与数据分析",
};
