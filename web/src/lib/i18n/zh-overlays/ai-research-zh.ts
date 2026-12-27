import type { StageId, ToolCategory, AiHubTab, PromptCategory } from "@/lib/ai-research-data";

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

export interface StageZhEntry {
  title: string;
  shortTitle: string;
  summary: string;
  greenTasks: string[];
  amberTasks: string[];
  redTasks: string[];
  ecosystemLinks: string[];
}

export const AI_STAGE_ZH: Record<StageId, StageZhEntry> = {
  ideation: {
    title: "选题构思与研究缺口界定",
    shortTitle: "选题与缺口",
    summary:
      "将 AI 作为批判性对话伙伴（sparring partner），在锁定开题报告前拓宽研究视角、拆解 PCC/PICO 框架并对研究问题进行压力测试。",
    greenTasks: [
      "按 PICO、PCC 或 TCCM 框架拆解主题，以明确研究边界与核心范围。",
      "头脑风暴多个竞争性理论视角（Theoretical Lens），用于对比与整合。",
      "生成同义词、跨学科术语与相近构念，检查概念重叠（construct overlap）。",
    ],
    amberTasks: [
      "请 AI 建议研究缺口（Research Gap）——必须回到 Scopus/Web of Science 进行实证核验。",
      "起草初步概念模型与研究假设——须由研究者亲自验证因果机制。",
    ],
    redTasks: [
      "仅凭 LLM 的回复就断言“此前尚无相关研究”。",
      "在未阅读原始奠基论文的情况下，直接照搬 AI 生成的理论框架。",
    ],
    ecosystemLinks: [
      "实操 PCC 框架（营销实验室）",
      "在词典中查阅 Research Gap",
    ],
  },
  literature: {
    title: "文献发现与系统筛选",
    shortTitle: "文献与筛选",
    summary:
      "结合带真实 DOI 的学术检索引擎、引文图谱与主动学习筛选工具（ASReview），在提升综述效率的同时保持 PRISMA 2020 的可复现性。",
    greenTasks: [
      "为 Scopus（TITLE-ABS-KEY）和 WoS（TS）起草并调试 Boolean 检索式（括号与邻近算符）。",
      "从 3–5 篇已核验的种子论文（seed papers）出发，进行前向与后向引文滚雪球追踪。",
      "使用 NotebookLM 或 Zotero 直接基于自己下载并核验过的 PDF 文献库进行问答。",
      "按 PRISMA-S 规范透明记录 AI 辅助检索与筛选日志。",
    ],
    amberTasks: [
      "从 PDF 中提取综合矩阵表（Synthesis Matrix）——必须人工核对样本量、p 值与核心发现。",
      "在标题/摘要筛选阶段使用 AI 辅助优先级排序（需配合人工双盲复核）。",
    ],
    redTasks: [
      "直接复制通用 LLM 生成的参考文献列表而不核查 DOI/ISSN。",
      "用聊天机器人总结完全替代 Scopus/WoS 等学术数据库的系统检索。",
    ],
    ecosystemLinks: [
      "实操 Boolean 检索式（营销实验室）",
      "学习 9 个元数据字段（数据库实验室）",
    ],
  },
  methods: {
    title: "研究方法设计与数据分析",
    shortTitle: "方法与数据",
    summary:
      "AI 在编写、重构与调试统计代码（R、Python、Stata、Mplus）方面表现突出，但每一项分析决策与统计解释仍须由作者本人负责。",
    greenTasks: [
      "编写、重构与调试 R、Python、Stata、SPSS syntax 或 Mplus 脚本，用于数据清洗与可视化。",
      "解释统计报错信息、稳健性检验（robustness checks）语法及表格排版规范。",
      "完善代码注释与复现脚本，用于期刊提交的复制包（replication package）。",
    ],
    amberTasks: [
      "辅助质性数据的初步编码（1st-order codes）——仅限脱敏文本且须人工复核。",
      "核查假设检验清单（内生性、异方差、多重共线性、HTMT 等）。",
    ],
    redTasks: [
      "伪造问卷数据或用合成数据替代真实实证采集而未如实声明。",
      "在未获 IRB 伦理批准的情况下，将可识别受访者隐私的访谈稿或机密数据上传至公开 AI 工具。",
      "未亲自运行代码并核对原始统计输出，便直接照抄 AI 撰写的统计解释。",
    ],
    ecosystemLinks: [
      "浏览开放研究数据集（/data）",
      "核查 Endogeneity 与 HTMT 阈值",
    ],
  },
  writing: {
    title: "学术写作与语言润色",
    shortTitle: "写作与润色",
    summary:
      "借助 AI 提升作者本人初稿的表达清晰度、连贯性与英文学术语法规范——绝不可将原创学术论证外包给 AI。",
    greenTasks: [
      "对作者自写初稿进行语法、拼写、简洁度与学术语气校对。",
      "检查全文各章节及双语摘要中的专业术语一致性。",
      "优化段落衔接，并按 APA 7th 规范排版表格与图注。",
    ],
    amberTasks: [
      "将初稿翻译为学术英文——须逐项核查每个专业构念术语，避免语义偏差。",
      "压缩讨论部分或起草摘要初稿——须逐字核对每一个实证数值。",
    ],
    redTasks: [
      "直接让 AI 生成整段讨论（Discussion）、理论贡献或结论章节。",
      "使用所谓“降 AI 率/拟人化改写”工具规避检测，这会破坏学术准确性与引用完整性。",
    ],
    ecosystemLinks: [
      "在词典中规范专业术语",
    ],
  },
  review: {
    title: "模拟同行评审与投稿准备",
    shortTitle: "审稿与投稿",
    summary:
      "正式投稿前，让 AI 扮演严苛的“Reviewer 2”排查逻辑漏洞，并组织礼貌、逐条对应的审稿回复表（Response to Reviewers）。",
    greenTasks: [
      "检查研究问题、研究假设、研究方法、结果与结论之间的内在一致性（Golden Thread）。",
      "起草结构清晰、逐条对应的 Response to Reviewers 回复表框架。",
      "执行投稿前清单核查（Cover Letter、Highlights、图表编号与期刊格式）。",
    ],
    amberTasks: [
      "运行模拟同行评审（mock review）——结合自身专业判断筛选有价值的批评意见。",
      "征集候选期刊推荐——务必在期刊核验门户复查是否为剔除（Discontinued）或劫持期刊（Hijacked）。",
    ],
    redTasks: [
      "将他人正在接受保密同行评审的稿件上传至任何公开生成式 AI 工具。",
      "将 AI 生成的审稿意见直接冒充个人学术评估提交给期刊编辑。",
    ],
    ecosystemLinks: [
      "核验与筛选目标期刊（/tap-chi）",
    ],
  },
  ethics: {
    title: "透明披露与出版伦理",
    shortTitle: "伦理与披露",
    summary:
      "全球主流 Q1 期刊与出版伦理组织（COPE、ICMJE、Elsevier、Springer Nature、Wiley）一致禁止将 AI 列为作者，并要求透明披露其使用情况。",
    greenTasks: [
      "按出版商指定章节与语气规范撰写准确的 AI Disclosure 披露声明。",
      "在正文引用 AI 工具作为研究对象或软件时，遵循 APA 7th 引用格式。",
      "保留简洁的 Prompt 与工具版本记录（audit trail），以便编辑部核查。",
    ],
    amberTasks: [
      "核查具体期刊的作者指南（部分期刊执行比所属出版商更严格的 AI 规则）。",
      "确认所在高校对学位论文使用 AI 的专门披露规定。",
    ],
    redTasks: [
      "将 ChatGPT、Claude、Gemini 或任何 AI 工具列为共同作者（co-author）。",
      "在期刊明确要求披露时，隐瞒使用生成式 AI 辅助写作、分析或制图的事实。",
    ],
    ecosystemLinks: [
      "打开 AI 披露声明生成器",
      "阅读引文核验指南",
    ],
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

export const PROMPT_CATEGORY_ZH: Record<PromptCategory, string> = {
  "gap-question": "研究缺口与问题",
  "search-boolean": "Boolean 检索式",
  synthesis: "文献综合矩阵",
  "methods-code": "方法与统计代码",
  qualitative: "质性研究编码",
  "writing-edit": "学术写作润色",
  "peer-review": "模拟审稿与返修",
};

export interface AiToolZhEntry {
  summary: string;
  bestFor: string;
  dataPrivacy: string;
  strengths: string[];
  caveats: string[];
}

export const AI_TOOL_ZH: Record<string, AiToolZhEntry> = {
  elicit: {
    summary: "面向学术论文的 AI 检索与结构化信息提取助手，可快速生成文献对比矩阵。",
    bestFor: "系统综述初筛、从真实论文中批量提取样本量/方法/结论字段。",
    dataPrivacy: "公开文献检索无需上传隐私数据；上传未发表稿件前请查阅隐私政策。",
    strengths: ["基于真实学术库（Semantic Scholar）并附 DOI", "支持导出表格用于文献矩阵整理"],
    caveats: ["提取的 p 值与样本量仍需回到 PDF 原文人工核对", "高级批量功能需订阅"],
  },
  consensus: {
    summary: "基于同行评审论文的学术搜索引擎，支持一键汇总研究共识（Consensus Meter）。",
    bestFor: "选题初期快速了解学界对某一因果关系是否存在一致结论。",
    dataPrivacy: "适合公开主题检索，请勿在查询中输入未发表的敏感数据。",
    strengths: ["每条结论均链接真实论文来源", "提供研究设计类型过滤"],
    caveats: ["无法替代 Scopus/WoS 的全量系统检索", "摘要结论需结合样本情境判断"],
  },
  scite: {
    summary: "智能引文（Smart Citations）平台，可区分某篇文献是被后续研究支持、提及还是反驳。",
    bestFor: "核验参考文献真实性、排查被撤稿文献与评估引文语境。",
    dataPrivacy: "支持上传草稿检查引用，上传涉密稿件前建议先脱敏。",
    strengths: ["自动标记撤稿与勘误文献", "直观展示支持/反驳引用片段"],
    caveats: ["部分全文引用语境依赖出版商开放授权", "完整功能需付费或机构权限"],
  },
  "semantic-scholar": {
    summary: "由 Allen AI 打造的免费开放学术图谱与文献检索引擎，覆盖 2 亿+ 篇论文。",
    bestFor: "免费查找核心种子论文、获取 TLDR 摘要与开放 API 检索。",
    dataPrivacy: "完全公开免费检索，无需上传私人文档。",
    strengths: ["免费开放、无强制付费墙", "提供有影响力引文（Influential Citations）标记"],
    caveats: ["社科与越南/中文期刊覆盖率略低于 Scopus", "需结合其他数据库查漏"],
  },
  "connected-papers": {
    summary: "可视化文献关联图谱工具，只需 1 篇种子论文即可绘制同领域相似研究网络。",
    bestFor: "快速定位研究领域内的奠基论文（Prior Works）与前沿进展（Derivative Works）。",
    dataPrivacy: "仅基于公开论文元数据构建图谱。",
    strengths: ["直观识别子研究流派与核心节点", "操作极简，适合新手上手"],
    caveats: ["免费账户每月建图次数有限", "图谱基于共被引相似度而非严格因果"],
  },
  "research-rabbit": {
    summary: "被称为“学术界 Spotify”的免费引文追踪与文献合集管理平台，支持与 Zotero 双向同步。",
    bestFor: "持续追踪某一专题的新发表论文与作者合作网络。",
    dataPrivacy: "支持与本地 Zotero 库关联同步，适合文献元数据管理。",
    strengths: ["核心功能长期免费", "与 Zotero 集成流畅"],
    caveats: ["对非英文文献覆盖相对有限", "推荐结果仍需人工制定纳排标准"],
  },
  litmaps: {
    summary: "按时间轴与被引次数可视化呈现研究演进脉络，并支持新文献自动邮件提醒。",
    bestFor: "梳理理论演变史、跟踪开题后新出现的高度相关论文。",
    dataPrivacy: "仅处理公开书目元数据。",
    strengths: ["时间-影响力二维散点图清晰直观", "支持 BibTeX / RIS 导入导出"],
    caveats: ["高级监控与多图谱合并需订阅", "不能代替系统综述检索式"],
  },
  asreview: {
    summary: "开源主动学习（Active Learning）系统综述筛选工具，可本地运行并显著减少人工筛选工作量。",
    bestFor: "PRISMA 2020 系统综述与范围综述的大规模标题/摘要筛选。",
    dataPrivacy: "支持 100% 本地离线安装运行，数据不出本机，隐私安全极高。",
    strengths: ["完全开源免费、算法透明可复现", "显著优先呈现高相关文献"],
    caveats: ["仍需明确停止规则并建议配合人工复核", "首次使用需配置 Python 环境"],
  },
  notebooklm: {
    summary: "Google 推出的基于私有来源文档的 AI 问答与笔记工具，回答强制附带原文引用角标。",
    bestFor: "对已下载核验的 10–50 篇核心 PDF 开展跨文献对比与精读。",
    dataPrivacy: "上传至云端笔记本，涉密未脱敏访谈数据仍需谨慎。",
    strengths: ["幻觉率显著低于通用聊天机器人", "支持一键定位原文段落出处"],
    caveats: ["仅基于上传资料作答，不会自动检索全网漏掉的论文", "复杂统计数值仍需人眼核对"],
  },
  zotero: {
    summary: "开源权威文献管理软件，配合 AI 插件可实现 PDF 管理、批注提取与 APA/BibTeX 一键引用。",
    bestFor: "全周期管理参考文献、构建复现数据库与规范论文引文格式。",
    dataPrivacy: "文献库与 PDF 默认本地存储，安全可控。",
    strengths: ["完全开源免费、生态插件丰富", "无缝支持 Word、Google Docs 与 LaTeX"],
    caveats: ["第三方 AI 插件需自行配置并注意 API 隐私政策", "需定期检查导入的元数据完整性"],
  },
  writefull: {
    summary: "专为科研论文打造的英文学术润色与语法检查工具，基于千万级真实学术语料训练。",
    bestFor: "投稿前的英文语言校对、标题生成与摘要润色（符合学术风格）。",
    dataPrivacy: "面向学术用户设计，文本加密传输；仍建议留意机构合规要求。",
    strengths: ["熟悉学术高频搭配与正式表达", "支持 Word 与 Overleaf（LaTeX）集成"],
    caveats: ["无法替代实质性逻辑重构", "部分高级功能需付费或机构账号"],
  },
  paperpal: {
    summary: "面向 Q1 期刊投稿的 AI 学术写作与投稿前预检助手，内置格式与语言合规检查。",
    bestFor: "非英语母语学者的英文手稿润色、一致性检查与投稿预审。",
    dataPrivacy: "承诺不将用户手稿用于公开模型训练，适合常规润色。",
    strengths: ["同时提供语言润色与投稿前完整性检查", "支持 Word 与 Web 编辑器"],
    caveats: ["免费版每日编辑字数有限", "专业术语改动需由作者逐句确认"],
  },
  claude: {
    summary: "擅长长文本深度推理、严谨逻辑批评与 R/Python/Stata 代码编写的通用大语言模型。",
    bestFor: "模拟 Reviewer 2 审稿、梳理理论框架、编写与调试计量/统计脚本。",
    dataPrivacy: "严禁在免费/公开版本上传未脱敏受访者隐私或涉密审稿稿件。",
    strengths: ["长上下文理解力强、写作自然克制", "统计代码生成与排错质量高"],
    caveats: ["通用 LLM 仍可能虚构文献 DOI，绝不可直接引用其生成的书目", "需人工复现统计输出"],
  },
  chatgpt: {
    summary: "生态成熟的通用生成式 AI，适合头脑风暴、代码解释、数据可视化辅助与结构优化。",
    bestFor: "框架拆解（PICO/PCC）、Python/R 报错排查与英文润色。",
    dataPrivacy: "建议关闭模型训练选项；禁止上传涉密或未获 IRB 许可的原始数据。",
    strengths: ["支持代码执行沙盒与多模态图表解析", "覆盖研究全流程辅助场景"],
    caveats: ["存在引文幻觉风险，所有参考文献须经 DOI/Scopus 验证", "易产生 AI 套话（cliches）"],
  },
  gemini: {
    summary: "Google 推出的多模态长上下文大语言模型，擅长处理超长文档、代码与跨资料综合。",
    bestFor: "长篇论文结构审校、多表信息核对与 Python/R 统计脚本辅助。",
    dataPrivacy: "避免上传机密审稿文件或未经脱敏的个人隐私访谈。",
    strengths: ["超大上下文窗口适合整篇论文检查", "与 Google 学术生态协同便捷"],
    caveats: ["须独立核验所有事实陈述与引用来源", "禁止作为共同作者或替代原创论证"],
  },
  perplexity: {
    summary: "联网检索增强型 AI 问答引擎，回复附带网页与学术来源链接。",
    bestFor: "快速了解政策背景、行业统计动态与初步查找公开数据源。",
    dataPrivacy: "适合公开背景信息检索，请勿输入未发表的核心研究数据。",
    strengths: ["实时联网检索并附来源 URL", "支持切换学术（Academic）聚焦模式"],
    caveats: ["可能引用低质量网页或非同行评审博客", "无法替代 Scopus/WoS 系统检索"],
  },
};

export const AI_PROMPT_ZH: Record<string, { title: string; goal: string }> = {
  "pcc-framing": {
    title: "基于 JBI PCC / PICO 框架界定研究问题",
    goal: "将模糊主题拆解为研究对象（Population）、核心概念（Concept）与研究情境（Context）。",
  },
  "boolean-scopus-wos": {
    title: "构建与调试 Scopus / WoS Boolean 检索式",
    goal: "生成语法严谨、括号闭合且兼顾查全率与查准率的系统检索式。",
  },
  "synthesis-matrix": {
    title: "从给定文本中提取文献综合矩阵（Synthesis Matrix）",
    goal: "严格依据提供的原文提取研究设计、样本、核心变量、发现与局限性。",
  },
  "gap-stress-test": {
    title: "研究缺口压力测试（'So What?' 审计）",
    goal: "以 Q1 期刊副主编视角质疑所提研究缺口是否具有实质理论与实践贡献。",
  },
  "stats-code-debug": {
    title: "编写与调试统计分析代码（R / Python / Stata）",
    goal: "辅助构建可复现的数据清洗、稳健性检验与回归可视化脚本。",
  },
  "qualitative-coding": {
    title: "辅助质性数据初步编码（Gioia 一阶概念）",
    goal: "在脱敏访谈文本上提炼贴近受访者原话的一阶概念标签（须人工复核）。",
  },
  "academic-editing": {
    title: "学术英文润色（保留原意与术语准确）",
    goal: "提升句式流畅度、简洁度与学术正式感，不改动原研究发现与数字。",
  },
  "reviewer-2-sim": {
    title: "模拟 'Reviewer 2' 桌面拒稿审计",
    goal: "投稿前识别内生性、样本偏差、理论脱节等高频拒稿隐患。",
  },
  "response-to-reviewers": {
    title: "起草结构化审稿回复表（Response to Reviewers）",
    goal: "按“审稿意见 → 修改说明 → 稿件对应位置”生成专业礼貌的逐条回复表。",
  },
  "alignment-check": {
    title: "全篇逻辑主线一致性审计（Golden Thread）",
    goal: "检查研究问题、假设、方法、实证结果与结论是否首尾呼应。",
  },
};

export const PUBLISHER_POLICY_ZH: Record<string, { summary: string }> = {
  elsevier: {
    summary: "允许在作者全程监督下用于提升可读性与语言润色；严禁列为作者，须在文末单独披露。",
  },
  "springer-nature": {
    summary: "禁止 LLM 作为作者；常规拼写校对无需披露，实质性生成辅助须在 Methods 或 Acknowledgements 中说明。",
  },
  wiley: {
    summary: "AI 工具不能承担作者责任；使用生成式 AI 辅助撰写、制图或分析均须透明披露工具名称与用途。",
  },
  "taylor-francis": {
    summary: "要求作者对全部内容真实性负全责，并在投稿时透明声明 AI 工具的版本与具体使用范围。",
  },
  sage: {
    summary: "区分辅助润色与实质性内容生成；禁止将未发表稿件上传至公开 AI 进行同行评审。",
  },
  ieee: {
    summary: "要求在致谢（Acknowledgments）中披露 AI 生成的文本、图表或代码片段，严禁未核验引用。",
  },
  apa: {
    summary: "遵循 APA 7th 标准：在 Methods/正文说明提示语与用途，并将 AI 工具列入参考文献。",
  },
  "cope-icmje": {
    summary: "全球出版伦理联合准则：AI 无资格署名作者，人类作者对原创性、准确性与学术诚信承担全部责任。",
  },
};

export const AI_GUIDE_ZH: Record<string, { title: string; summary: string }> = {
  "verify-citations": {
    title: "AI 幻觉引文排查与 DOI 核验清单",
    summary: "四步交叉核验法：通过 Crossref、Scopus、OpenAlex 与出版社官网杜绝虚假参考文献。",
  },
  "avoid-ai-slop": {
    title: "消除 AI 套话（Cliches）与保留学者声音",
    summary: "识别并替换 delve、tapestry、pivotal、underscore 等高频机械化表达，提升论文专业质感。",
  },
  "privacy-irb": {
    title: "研究数据隐私保护与 IRB 伦理合规",
    summary: "上传 AI 前的脱敏标准、涉密审稿稿件红线以及本地离线工具替代方案。",
  },
  "disclosure-writing": {
    title: "如何撰写高质量的 AI 披露声明（附中英文示例）",
    summary: "覆盖 Elsevier、Springer Nature、Wiley、APA 7th 与高校学位论文的规范声明模板。",
  },
};

export const SAMPLE_PROJECT_ZH: Record<string, { label: string; topic: string }> = {
  "green-marketing": {
    label: "漂绿行为与品牌信任（PLS-SEM）",
    topic: "漂绿行为（Greenwashing）对 Z 世代绿色品牌信任与复购意愿的影响",
  },
  "ai-banking-qual": {
    label: "银行员工采用 GenAI（Gioia）",
    topic: "银行员工在部署 GenAI 过程中的适应体验与职业焦虑研究",
  },
  "slr-ecommerce": {
    label: "系统综述：直播电商（SLR）",
    topic: "直播电商冲动消费驱动因素的系统文献综述（2020–2026）",
  },
  "esg-firm-value": {
    label: "ESG 与企业价值（交错 DID）",
    topic: "ESG 信息披露对东盟上市公司财务绩效的因果影响",
  },
};

export function getPrivacyAlertZh(privacyLevel: "public" | "deidentified" | "sensitive"): string {
  if (privacyLevel === "sensitive") {
    return "高风险预警：涉密或未脱敏数据严禁上传至公开 AI 聊天机器人。请优先使用本地离线工具（ASReview、Zotero、R/Python），且仅共享变量结构（schema）。";
  }
  if (privacyLevel === "deidentified") {
    return "谨慎级别：已脱敏片段仅建议在关闭模型训练（opt-out）的账号中使用，并须确认符合 IRB / 知情同意书披露要求。";
  }
  return "公开级别：可安全结合带真实 DOI 的学术工具高效检索，但仍须人工核验每条引用与统计数值。";
}

export function getActionChecklistZh(
  researchType: "quantitative" | "qualitative" | "mixed" | "slr",
  outputGoal: "q1" | "thesis" | "conference" | "domestic",
): string[] {
  const list: string[] = [];
  if (researchType === "slr") {
    list.push("在 Scopus/WoS 锁定最终 Boolean 检索式，并按 PRISMA-S 记录准确检索日期。");
  } else if (researchType === "qualitative") {
    list.push("在接触任何 AI 工具前，对所有受访者姓名与机构进行 100% 脱敏处理。");
  } else {
    list.push("通过可复现代码核查测量构念与因果识别检验（内生性、HTMT、VIF）。");
  }
  list.push("引用任何种子论文前，直接打开 https://doi.org/ 核验真实 DOI 链接。");
  if (outputGoal === "q1") {
    list.push("运行 'So What?' 研究缺口压力测试与模拟 Reviewer 2 审稿，预防桌面拒稿。");
  } else {
    list.push("对照目标高校或期刊指南，提前起草规范的 AI 使用披露声明。");
  }
  list.push("全程开启文档版本历史（Version History），保留独立学术创作的完整轨迹。");
  return list;
}

export const STACK_WORKFLOW_STEPS_ZH: string[] = [
  "先使用第 1 款主工具快速定位核心文献或构建初版分析框架。",
  "用第 2 款工具交叉核验 DOI 真实性、引文语境或统计代码输出。",
  "最后结合第 3 款工具完成结构化归档、语言润色并记录 AI 披露清单。",
];
