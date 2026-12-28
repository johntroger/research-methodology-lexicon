/**
 * CRediT 14-Role Authorship & Publisher-Specific AI Policy Auditor
 * + Reversible IRB Pseudonymization Restorer for /ai-nghien-cuu/khai-bao.
 */

import type { SupportedLanguage } from "@/lib/i18n";
import type { PiiMappingEntry } from "@/lib/ai-research-algorithms";

export type PublisherProfileId =
  | "elsevier"
  | "springer-nature"
  | "nature"
  | "wiley"
  | "sage"
  | "apa"
  | "hdgsnn";

export type CreditAiUsage = "human" | "ai-assist" | "ai-heavy";

export interface CreditRoleDef {
  id: string;
  nameEn: string;
  nameVi: string;
  nameZh: string;
  aiPolicyRisk: "low" | "moderate" | "strict";
}

export const CREDIT_14_ROLES: CreditRoleDef[] = [
  { id: "conceptualization", nameEn: "Conceptualization", nameVi: "Ý tưởng & Khung lý thuyết", nameZh: "研究构思", aiPolicyRisk: "moderate" },
  { id: "methodology", nameEn: "Methodology", nameVi: "Thiết kế phương pháp", nameZh: "方法论设计", aiPolicyRisk: "moderate" },
  { id: "software", nameEn: "Software", nameVi: "Lập trình & Mã thống kê (R/Python)", nameZh: "软件与统计脚本", aiPolicyRisk: "low" },
  { id: "validation", nameEn: "Validation", nameVi: "Kiểm định & Tái lập kết quả", nameZh: "结果验证与复现", aiPolicyRisk: "strict" },
  { id: "formal-analysis", nameEn: "Formal Analysis", nameVi: "Phân tích thống kê chính thức", nameZh: "正式数据分析", aiPolicyRisk: "moderate" },
  { id: "investigation", nameEn: "Investigation", nameVi: "Thu thập dữ liệu / Thí nghiệm", nameZh: "数据采集与实验", aiPolicyRisk: "strict" },
  { id: "resources", nameEn: "Resources", nameVi: "Nguồn lực & Bộ dữ liệu", nameZh: "研究资源", aiPolicyRisk: "strict" },
  { id: "data-curation", nameEn: "Data Curation", nameVi: "Làm sạch & Quản trị dữ liệu", nameZh: "数据整理与清洗", aiPolicyRisk: "moderate" },
  { id: "writing-original", nameEn: "Writing – Original Draft", nameVi: "Viết bản thảo gốc", nameZh: "初稿撰写", aiPolicyRisk: "moderate" },
  { id: "writing-review", nameEn: "Writing – Review & Editing", nameVi: "Biên tập & Hiệu đính ngôn ngữ", nameZh: "审阅与语言润色", aiPolicyRisk: "low" },
  { id: "visualization", nameEn: "Visualization", nameVi: "Biểu đồ & Hình ảnh nghiên cứu", nameZh: "图表与可视化", aiPolicyRisk: "strict" },
  { id: "supervision", nameEn: "Supervision", nameVi: "Hướng dẫn & Giám sát khoa học", nameZh: "学术指导与监督", aiPolicyRisk: "strict" },
  { id: "project-admin", nameEn: "Project Administration", nameVi: "Quản trị dự án & Đạo đức IRB", nameZh: "项目管理与伦理", aiPolicyRisk: "strict" },
  { id: "funding", nameEn: "Funding Acquisition", nameVi: "Huy động tài trợ nghiên cứu", nameZh: "基金与经费获取", aiPolicyRisk: "strict" },
];

export const PUBLISHER_PROFILES: {
  id: PublisherProfileId;
  label: string;
  forbidsAiImages: boolean;
  requiresMethodsSectionIfAnalytical: boolean;
}[] = [
  { id: "elsevier", label: "Elsevier (Scopus Q1)", forbidsAiImages: true, requiresMethodsSectionIfAnalytical: true },
  { id: "springer-nature", label: "Springer Nature", forbidsAiImages: true, requiresMethodsSectionIfAnalytical: true },
  { id: "nature", label: "Nature Portfolio", forbidsAiImages: true, requiresMethodsSectionIfAnalytical: true },
  { id: "wiley", label: "Wiley", forbidsAiImages: false, requiresMethodsSectionIfAnalytical: true },
  { id: "sage", label: "Sage Publishing", forbidsAiImages: false, requiresMethodsSectionIfAnalytical: true },
  { id: "apa", label: "APA Journals (APA 7th)", forbidsAiImages: false, requiresMethodsSectionIfAnalytical: true },
  { id: "hdgsnn", label: "Tạp chí VN / HĐGSNN", forbidsAiImages: false, requiresMethodsSectionIfAnalytical: true },
];

export type CreditRoleMap = Record<string, CreditAiUsage>;

export const DEFAULT_CREDIT_MAP: CreditRoleMap = {
  conceptualization: "human",
  methodology: "human",
  software: "ai-assist",
  validation: "human",
  "formal-analysis": "human",
  investigation: "human",
  resources: "human",
  "data-curation": "human",
  "writing-original": "human",
  "writing-review": "ai-assist",
  visualization: "human",
  supervision: "human",
  "project-admin": "human",
  funding: "human",
};

export interface CreditAuditConflict {
  roleId: string;
  severity: "blocker" | "warning";
  msgVi: string;
  msgEn: string;
  msgZh: string;
}

export interface CreditAuditResult {
  complianceScore: number; // 0-100
  status: "ready" | "needs-disclosure" | "policy-conflict";
  conflicts: CreditAuditConflict[];
  aiAssistedRoles: CreditRoleDef[];
  aiHeavyRoles: CreditRoleDef[];
  placementVi: string;
  placementEn: string;
  placementZh: string;
  combinedStatement: Record<SupportedLanguage, string>;
}

export function auditCreditAgainstPublisher(
  roleMap: CreditRoleMap,
  publisherId: PublisherProfileId,
  toolName = "Claude / ChatGPT / Gemini"
): CreditAuditResult {
  const pub =
    PUBLISHER_PROFILES.find((p) => p.id === publisherId) ?? PUBLISHER_PROFILES[0];
  const conflicts: CreditAuditConflict[] = [];
  const aiAssistedRoles: CreditRoleDef[] = [];
  const aiHeavyRoles: CreditRoleDef[] = [];

  for (const role of CREDIT_14_ROLES) {
    const mode = roleMap[role.id] ?? "human";
    if (mode === "ai-assist") aiAssistedRoles.push(role);
    if (mode === "ai-heavy") aiHeavyRoles.push(role);

    if (role.id === "visualization" && mode !== "human" && pub.forbidsAiImages) {
      conflicts.push({
        roleId: role.id,
        severity: "blocker",
        msgVi: `${pub.label} CẤM hoặc hạn chế nghiêm ngặt việc dùng AI tạo sinh để tạo/chỉnh sửa hình ảnh và biểu đồ nghiên cứu (Visualization). Hãy vẽ biểu đồ bằng mã R/Python/Excel từ dữ liệu gốc.`,
        msgEn: `${pub.label} prohibits or strictly restricts generative AI for creating/altering research figures and images (Visualization). Generate figures deterministically via R/Python/Excel from raw data.`,
        msgZh: `${pub.label} 严禁或严格限制使用生成式 AI 制作或修改科研图表与图像（Visualization），请使用 R/Python/Excel 基于原始数据绘制。`,
      });
    }

    if (
      (role.id === "investigation" || role.id === "supervision" || role.id === "validation") &&
      mode === "ai-heavy"
    ) {
      conflicts.push({
        roleId: role.id,
        severity: "blocker",
        msgVi: `Vai trò "${role.nameVi}" không thể giao cho AI đảm nhiệm chính theo chuẩn COPE/ICMJE (nguy cơ dữ liệu tổng hợp giả hoặc thiếu trách nhiệm thẩm định khoa học).`,
        msgEn: `CRediT role "${role.nameEn}" cannot be heavily delegated to AI under COPE/ICMJE standards (risk of synthetic data fabrication or unverified scientific accountability).`,
        msgZh: `依据 COPE/ICMJE 准则，“${role.nameZh}”不可高度委托给 AI 执行（存在虚假数据或缺乏学术问责风险）。`,
      });
    }

    if (
      (role.id === "writing-original" || role.id === "formal-analysis") &&
      mode === "ai-heavy"
    ) {
      conflicts.push({
        roleId: role.id,
        severity: "warning",
        msgVi: `Dùng AI sâu ở mục "${role.nameVi}" yêu cầu giải trình chi tiết trong mục Methods (nêu rõ phiên bản mô hình, prompt, quy trình kiểm chứng chéo) và kiểm tra Statcheck / Burstiness.`,
        msgEn: `Heavy AI use in "${role.nameEn}" requires detailed Methods documentation (model version, prompts, verification gates) plus Statcheck and stylometric auditing.`,
        msgZh: `在“${role.nameZh}”深度使用 AI 须在 Methods 中详尽披露模型版本、Prompt 与人工核验流程，并执行 Statcheck 审计。`,
      });
    }
  }

  const blockers = conflicts.filter((c) => c.severity === "blocker").length;
  const warnings = conflicts.filter((c) => c.severity === "warning").length;
  const complianceScore = Math.max(15, 100 - blockers * 30 - warnings * 12);

  const status: CreditAuditResult["status"] =
    blockers > 0
      ? "policy-conflict"
      : aiAssistedRoles.length > 0 || aiHeavyRoles.length > 0
        ? "needs-disclosure"
        : "ready";

  const hasAnalyticalAi = ["software", "formal-analysis", "data-curation", "methodology"].some(
    (id) => roleMap[id] && roleMap[id] !== "human"
  );

  const placementVi = hasAnalyticalAi
    ? `Bắt buộc khai báo ở 2 vị trí đối với ${pub.label}: (1) Mô tả kỹ thuật trong mục Methods (mã hóa/phân tích), và (2) Mục riêng 'Declaration of Generative AI' trước Tài liệu tham khảo.`
    : `Đặt tại mục riêng 'Declaration of Generative AI and AI-assisted technologies' ngay trước phần Tài liệu tham khảo (${pub.label}).`;
  const placementEn = hasAnalyticalAi
    ? `Dual placement required for ${pub.label}: (1) methodological details inside the Methods section (coding/software/analysis), and (2) dedicated 'Declaration of Generative AI' section before References.`
    : `Place in a dedicated 'Declaration of Generative AI and AI-assisted technologies' section immediately before References (${pub.label}).`;
  const placementZh = hasAnalyticalAi
    ? `${pub.label} 要求双重披露：(1) 在 Methods 部分说明代码/分析环节的具体用法，(2) 在参考文献前单独设立“生成式 AI 使用声明”。`
    : `置于参考文献之前的独立“生成式 AI 与辅助技术声明”部分（${pub.label}）。`;

  const allAiRoles = [...aiAssistedRoles, ...aiHeavyRoles];
  const roleListEn =
    allAiRoles.length > 0
      ? allAiRoles.map((r) => r.nameEn).join(", ")
      : "none (100% human-executed across all 14 CRediT roles)";
  const roleListVi =
    allAiRoles.length > 0
      ? allAiRoles.map((r) => `${r.nameVi} (${r.nameEn})`).join(", ")
      : "không có (100% do tác giả con người thực hiện trên cả 14 vai trò CRediT)";
  const roleListZh =
    allAiRoles.length > 0
      ? allAiRoles.map((r) => `${r.nameZh}（${r.nameEn}）`).join("、")
      : "无（全部 14 项 CRediT 角色均由人类作者独立完成）";

  const combinedStatement: Record<SupportedLanguage, string> = {
    vi: `Tuyên bố Phân định Vai trò CRediT & Sử dụng AI (${pub.label}): Toàn bộ 14 vai trò tác giả theo chuẩn CRediT thuộc hoàn toàn về các tác giả con người; không có công cụ AI nào đứng tên đồng tác giả. Trong quá trình chuẩn bị bản thảo, nhóm tác giả có sử dụng ${toolName} với mức độ hỗ trợ có kiểm soát con người (HITL) ở các hạng mục: ${roleListVi}. Nhóm tác giả đã trực tiếp kiểm chứng toàn bộ trích dẫn (Crossref/OpenAlex), chạy lại mã phân tích độc lập và chịu hoàn toàn trách nhiệm học thuật về nội dung công bố.`,
    en: `CRediT Authorship & Generative AI Disclosure (${pub.label}): All 14 CRediT contributor roles are held exclusively by the human authors; no AI system is listed as an author. During the preparation of this work, the authors used ${toolName} under human-in-the-loop (HITL) oversight solely to assist with: ${roleListEn}. After using these tools, the authors independently verified all citations, executed all analytical code, reviewed and edited the content as needed, and take full responsibility for the publication.`,
    zh: `CRediT 作者贡献与生成式 AI 透明披露（${pub.label}）：全部 14 项 CRediT 贡献角色均由人类作者承担，任何 AI 工具均未作为共同作者署名。在论文准备期间，作者在人在回路（HITL）监督下使用 ${toolName} 辅助以下环节：${roleListZh}。作者已对全部引文与分析脚本进行独立核验与人工修订，并对论文全部内容承担最终学术责任。`,
  };

  return {
    complianceScore,
    status,
    conflicts,
    aiAssistedRoles,
    aiHeavyRoles,
    placementVi,
    placementEn,
    placementZh,
    combinedStatement,
  };
}

/**
 * Reversibly restores pseudonymized tokens ([PARTICIPANT_01], [ORG_01]...)
 * back to original entities 100% locally in the browser using the mapping key.
 */
export function restorePseudonymizedText(
  pseudonymizedText: string,
  mappings: PiiMappingEntry[]
): { restoredText: string; restoredCount: number } {
  if (!pseudonymizedText.trim() || mappings.length === 0) {
    return { restoredText: pseudonymizedText, restoredCount: 0 };
  }
  let text = pseudonymizedText;
  let restoredCount = 0;
  for (const m of mappings) {
    const escaped = m.token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(escaped, "g");
    text = text.replace(re, () => {
      restoredCount += 1;
      return m.original;
    });
  }
  return { restoredText: text, restoredCount };
}
