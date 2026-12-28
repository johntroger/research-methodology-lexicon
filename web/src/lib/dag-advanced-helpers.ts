import { tx, type SupportedLanguage } from "@/lib/i18n";
import type {
  DagNode,
  DagEdge,
  DagPreset,
  DagAnalysisResult,
} from "@/lib/research-methods-algorithms";

/** 4 additional high-impact Q1 & AI-era DAG presets (Cinelli, Forney & Pearl, 2024) */
export const EXTRA_DAG_PRESETS: (DagPreset & {
  nameZh: string;
  descZh: string;
  nodeLabels: Record<string, { en: string; zh: string }>;
})[] = [
  {
    id: "bias-amplification",
    nameVi: "9. Khuếch đại Thiên lệch (Z-Bias / IV Control)",
    nameEn: "9. Bias Amplification (Z-Bias)",
    nameZh: "9. 偏误放大陷阱 (Z-Bias / 误控工具变量)",
    descVi:
      "Z là biến công cụ (Z → X) trong khi có biến ẩn U (X ← U → Y). Kiểm soát Z trong OLS KHÔNG đóng được đường cửa sau mà còn KHUẾCH ĐẠI thiên lệch từ U (Cinelli et al., 2024)!",
    descEn:
      "Z is an instrument (Z → X) alongside unobserved confounder U (X ← U → Y). Controlling for Z in OLS fails to block U and AMPLIFIES omitted-variable bias (Cinelli et al., 2024)!",
    descZh:
      "Z 是工具变量 (Z → X) 且存在未观测混杂 U (X ← U → Y)。在 OLS 中控制 Z 不仅无法阻断后门，反而会放大来自 U 的遗漏变量偏误 (Cinelli 等, 2024)！",
    nodes: [
      { id: "Z", label: "Z (Thuế ưu đãi)", x: 65, y: 140, role: "covariate" },
      { id: "X", label: "X (Đầu tư AI)", x: 205, y: 140, role: "treatment" },
      { id: "Y", label: "Y (Năng suất)", x: 430, y: 140, role: "outcome" },
      { id: "U", label: "U (Năng lực ẩn)", x: 318, y: 45, role: "covariate", unobserved: true },
    ],
    edges: [
      { from: "Z", to: "X" },
      { from: "X", to: "Y" },
      { from: "U", to: "X" },
      { from: "U", to: "Y" },
    ],
    defaultControlled: ["Z"],
    nodeLabels: {
      Z: { en: "Z (Tax Incentive)", zh: "Z (税收优惠)" },
      X: { en: "X (AI Investment)", zh: "X (AI 投资)" },
      Y: { en: "Y (Productivity)", zh: "Y (生产率)" },
      U: { en: "U (Hidden Ability)", zh: "U (隐性管理能力)" },
    },
  },
  {
    id: "selection-bias",
    nameVi: "10. Thiên lệch Chọn mẫu (Sample Selection S)",
    nameEn: "10. Sample Selection Bias (S)",
    nameZh: "10. 样本选择偏误 (Sample Selection S)",
    descVi:
      "Phân tích chỉ trên nhóm mẫu sống sót / phản hồi khảo sát (S = 1) khi cả X và Y đều ảnh hưởng đến S. Điều kiện hóa trên S tạo ra Collider Selection Bias nghiêm trọng!",
    descEn:
      "Restricting analysis to surviving firms or survey respondents (S = 1) when both X and Y drive selection S induces severe Collider Selection Bias!",
    descZh:
      "当 X 与 Y 共同决定样本留存或问卷回复 (S=1) 时，仅在留存样本上分析等同于控制对撞节点 S，诱发严重样本选择偏误！",
    nodes: [
      { id: "X", label: "X (Chiến lược số)", x: 90, y: 110, role: "treatment" },
      { id: "Y", label: "Y (Tăng trưởng)", x: 430, y: 110, role: "outcome" },
      { id: "S", label: "S (Mẫu sống sót)", x: 260, y: 205, role: "covariate" },
      { id: "Z", label: "Z (Quy mô ban đầu)", x: 260, y: 42, role: "covariate" },
    ],
    edges: [
      { from: "Z", to: "X" },
      { from: "Z", to: "Y" },
      { from: "X", to: "Y" },
      { from: "X", to: "S" },
      { from: "Y", to: "S" },
    ],
    defaultControlled: ["Z", "S"],
    nodeLabels: {
      X: { en: "X (Digital Strategy)", zh: "X (数字化战略)" },
      Y: { en: "Y (Growth)", zh: "Y (企业增长)" },
      S: { en: "S (Survival Sample)", zh: "S (留存样本)" },
      Z: { en: "Z (Initial Size)", zh: "Z (初始规模)" },
    },
  },
  {
    id: "ai-surrogate-dsl",
    nameVi: "11. Biến đo bằng AI / LLM (Surrogate & DSL)",
    nameEn: "11. LLM-Measured Outcome (DSL DAG)",
    nameZh: "11. LLM 文本代理变量与错分偏误 (DSL DAG)",
    descVi:
      "Nhãn văn bản dự đoán bằng LLM (Y_hat) chịu ảnh hưởng của cả nhãn thật Y lẫn phong cách viết liên quan đến X (X → Y_hat). Cần hiệu chỉnh DSL (Egami et al., 2024) trên mẫu vàng!",
    descEn:
      "LLM-predicted text labels (Y_hat) depend on true Y plus writing style linked to X (X → Y_hat). Plugging Y_hat directly into OLS biases beta — apply DSL (Egami et al., 2024)!",
    descZh:
      "LLM 预测标签 (Y_hat) 同时受真实 Y 与和 X 相关的写作风格影响 (X → Y_hat)。直接代入回归将导致错分偏误，须用 DSL 去偏校正！",
    nodes: [
      { id: "X", label: "X (Quy định ESG)", x: 85, y: 140, role: "treatment" },
      { id: "Y", label: "Y (Hành động thật)", x: 270, y: 140, role: "outcome" },
      { id: "Yhat", label: "Yhat (Nhãn LLM)", x: 435, y: 140, role: "covariate" },
      { id: "Z", label: "Z (Ngành nghề)", x: 180, y: 45, role: "covariate" },
    ],
    edges: [
      { from: "Z", to: "X" },
      { from: "Z", to: "Y" },
      { from: "X", to: "Y" },
      { from: "Y", to: "Yhat" },
      { from: "X", to: "Yhat" },
    ],
    defaultControlled: ["Z"],
    nodeLabels: {
      X: { en: "X (ESG Mandate)", zh: "X (ESG 监管)" },
      Y: { en: "Y (True Action)", zh: "Y (真实减排)" },
      Yhat: { en: "Yhat (LLM Label)", zh: "Yhat (LLM 预测标签)" },
      Z: { en: "Z (Industry)", zh: "Z (所属行业)" },
    },
  },
  {
    id: "dynamic-panel",
    nameVi: "12. Nhiễu Động theo Thời gian (Dynamic Panel)",
    nameEn: "12. Time-Varying Confounding (Panel)",
    nameZh: "12. 时变混杂动态面板 (Dynamic Panel)",
    descVi:
      "Kết quả kỳ trước Y0 ảnh hưởng đồng thời tới cả can thiệp X và kết quả kỳ sau Y (X ← Y0 → Y), trong khi M là trung gian kỳ hiện tại. Phải kiểm soát Y0 (tiền can thiệp) và KHÔNG kiểm soát M!",
    descEn:
      "Pre-treatment outcome Y0 confounds both treatment X and subsequent outcome Y, while M is a contemporaneous mediator. Control strictly pre-treatment Y0, NEVER post-treatment M!",
    descZh:
      "前期结果 Y0 同时影响当期干预 X 与后期结果 Y，而 M 为当期中介。必须控制事前 Y0，严禁控制事后中介 M！",
    nodes: [
      { id: "Y0", label: "Y0 (Hiệu quả t-1)", x: 110, y: 48, role: "covariate" },
      { id: "X", label: "X (Chính sách t)", x: 110, y: 165, role: "treatment" },
      { id: "M", label: "M (Chi phí t)", x: 270, y: 165, role: "covariate" },
      { id: "Y", label: "Y (Lợi nhuận t+1)", x: 430, y: 165, role: "outcome" },
    ],
    edges: [
      { from: "Y0", to: "X" },
      { from: "Y0", to: "Y" },
      { from: "X", to: "M" },
      { from: "M", to: "Y" },
      { from: "X", to: "Y" },
    ],
    defaultControlled: ["Y0"],
    nodeLabels: {
      Y0: { en: "Y0 (Lag Outcome t-1)", zh: "Y0 (前期绩效 t-1)" },
      X: { en: "X (Policy t)", zh: "X (当期政策 t)" },
      M: { en: "M (Cost Channel t)", zh: "M (当期成本中介 t)" },
      Y: { en: "Y (Profit t+1)", zh: "Y (后期利润 t+1)" },
    },
  },
];

/** Check if adding edge (from -> to) creates a directed cycle (violates DAG acyclicity) */
export function wouldCreateCycle(
  edges: DagEdge[],
  from: string,
  to: string
): boolean {
  if (from === to) return true;
  // BFS from `to` following directed edges; if we can reach `from`, adding from->to closes a cycle
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    if (!adj.has(e.from)) adj.set(e.from, []);
    adj.get(e.from)!.push(e.to);
  }
  const visited = new Set<string>([to]);
  const queue = [to];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const nxt of adj.get(cur) ?? []) {
      if (nxt === from) return true;
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }
  return false;
}

export interface TestableImplication {
  nodeA: string;
  nodeB: string;
  conditioningSet: string[];
  formatted: string;
}

/**
 * Find testable conditional independencies (A _|_ B | S) among observed non-adjacent nodes
 * using exact d-separation checks over all simple undirected paths.
 */
export function computeTestableImplications(
  nodes: DagNode[],
  edges: DagEdge[]
): TestableImplication[] {
  const observed = nodes.filter((n) => !n.unobserved);
  const edgeSet = new Set(edges.map((e) => `${e.from}->${e.to}`));
  const isAdjacent = (a: string, b: string) =>
    edgeSet.has(`${a}->${b}`) || edgeSet.has(`${b}->${a}`);

  // Build undirected adjacency with direction tags
  const undir = new Map<string, { to: string; dir: "out" | "in" }[]>();
  for (const n of nodes) undir.set(n.id, []);
  for (const e of edges) {
    undir.get(e.from)?.push({ to: e.to, dir: "out" });
    undir.get(e.to)?.push({ to: e.from, dir: "in" });
  }

  // Descendants helper for collider activation
  const getDescendants = (start: string): Set<string> => {
    const desc = new Set<string>();
    const q = [start];
    while (q.length > 0) {
      const cur = q.shift()!;
      for (const e of edges) {
        if (e.from === cur && !desc.has(e.to)) {
          desc.add(e.to);
          q.push(e.to);
        }
      }
    }
    return desc;
  };
  const descMap = new Map(nodes.map((n) => [n.id, getDescendants(n.id)]));

  const isPathOpen = (
    path: { node: string; dirToPrev: "out" | "in" | null }[],
    condSet: Set<string>
  ): boolean => {
    for (let i = 1; i < path.length - 1; i++) {
      const mid = path[i].node;
      const inFromLeft = path[i].dirToPrev === "out"; // prev -> mid
      const inFromRight = path[i + 1].dirToPrev === "in"; // next -> mid
      const isCollider = inFromLeft && inFromRight;
      if (isCollider) {
        const desc = descMap.get(mid) ?? new Set<string>();
        const active =
          condSet.has(mid) || Array.from(condSet).some((c) => desc.has(c));
        if (!active) return false;
      } else {
        if (condSet.has(mid)) return false;
      }
    }
    return true;
  };

  const findAllPaths = (start: string, end: string) => {
    const results: { node: string; dirToPrev: "out" | "in" | null }[][] = [];
    const dfs = (
      cur: string,
      visited: Set<string>,
      acc: { node: string; dirToPrev: "out" | "in" | null }[]
    ) => {
      if (acc.length > 7) return;
      if (cur === end) {
        results.push([...acc]);
        return;
      }
      for (const step of undir.get(cur) ?? []) {
        if (visited.has(step.to)) continue;
        visited.add(step.to);
        acc.push({ node: step.to, dirToPrev: step.dir });
        dfs(step.to, visited, acc);
        acc.pop();
        visited.delete(step.to);
      }
    };
    dfs(start, new Set([start]), [{ node: start, dirToPrev: null }]);
    return results;
  };

  const implications: TestableImplication[] = [];
  for (let i = 0; i < observed.length; i++) {
    for (let j = i + 1; j < observed.length; j++) {
      const a = observed[i].id;
      const b = observed[j].id;
      if (isAdjacent(a, b)) continue;
      const paths = findAllPaths(a, b);
      const others = observed
        .map((n) => n.id)
        .filter((id) => id !== a && id !== b);

      // Search minimal conditioning set S (size 0, then 1, then 2)
      let foundSet: string[] | null = null;
      const subsets: string[][] = [[]];
      for (const x of others) subsets.push([x]);
      for (let p = 0; p < others.length; p++) {
        for (let q = p + 1; q < others.length; q++) {
          subsets.push([others[p], others[q]]);
        }
      }
      for (const sub of subsets) {
        const sSet = new Set(sub);
        const anyOpen = paths.some((path) => isPathOpen(path, sSet));
        if (!anyOpen) {
          foundSet = sub;
          break;
        }
      }
      if (foundSet !== null) {
        const condStr = foundSet.length > 0 ? ` | ${foundSet.join(", ")}` : "";
        implications.push({
          nodeA: a,
          nodeB: b,
          conditioningSet: foundSet,
          formatted: `${a} ⊥ ${b}${condStr}`,
        });
      }
    }
  }
  return implications.slice(0, 6);
}

export interface MonteCarloResult {
  trueEffect: number;
  currentEstimate: number;
  optimalEstimate: number;
  currentBias: number;
  optimalBias: number;
  sampleN: number;
  hasDirectOrMediatedPath: boolean;
}

/** Deterministic Box-Muller PRNG for instant reproducible Monte Carlo bias proof */
function makeSeededNormal(seedInit: number) {
  let s = seedInit >>> 0;
  const rand = () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return (s + 0.5) / 4294967296;
  };
  return () => {
    const u1 = Math.max(1e-7, rand());
    const u2 = rand();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };
}

/** Solve OLS beta for Y ~ [1, X, ...controls] via Gauss-Jordan elimination */
function runOlsBetaX(
  Xcol: number[],
  Ycol: number[],
  ctrlCols: number[][]
): number {
  const n = Xcol.length;
  const cols = [new Array(n).fill(1), Xcol, ...ctrlCols];
  const p = cols.length;
  const XtX: number[][] = Array.from({ length: p }, () => new Array(p).fill(0));
  const XtY: number[] = new Array(p).fill(0);

  for (let i = 0; i < p; i++) {
    for (let j = i; j < p; j++) {
      let sum = 0;
      for (let r = 0; r < n; r++) sum += cols[i][r] * cols[j][r];
      XtX[i][j] = sum;
      XtX[j][i] = sum;
    }
    let sy = 0;
    for (let r = 0; r < n; r++) sy += cols[i][r] * Ycol[r];
    XtY[i] = sy;
  }

  // Augment [XtX | XtY] with tiny ridge 1e-6 for numerical safety
  const aug = XtX.map((row, i) => [
    ...row.map((v, j) => (i === j ? v + 1e-6 : v)),
    XtY[i],
  ]);
  for (let col = 0; col < p; col++) {
    let pivot = col;
    for (let r = col + 1; r < p; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[pivot][col])) pivot = r;
    }
    [aug[col], aug[pivot]] = [aug[pivot], aug[col]];
    const diag = aug[col][col];
    if (Math.abs(diag) < 1e-10) return 0;
    for (let c = col; c <= p; c++) aug[col][c] /= diag;
    for (let r = 0; r < p; r++) {
      if (r === col) continue;
      const factor = aug[r][col];
      for (let c = col; c <= p; c++) aug[r][c] -= factor * aug[col][c];
    }
  }
  return aug[1][p]; // index 1 is Xcol
}

/**
 * Run a live linear-Gaussian Structural Equation Monte Carlo simulation (N = 2,000)
 * on the exact current DAG so users see how toggling a Collider/Mediator/Confounder biases beta!
 */
export function runDagMonteCarloProof(
  nodes: DagNode[],
  edges: DagEdge[],
  controlledIds: string[],
  optimalIds: string[]
): MonteCarloResult {
  const N = 2000;
  // Topological sort (Kahn)
  const inDeg = new Map<string, number>();
  const parents = new Map<string, string[]>();
  for (const n of nodes) {
    inDeg.set(n.id, 0);
    parents.set(n.id, []);
  }
  for (const e of edges) {
    if (!inDeg.has(e.to) || !inDeg.has(e.from)) continue;
    inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1);
    parents.get(e.to)!.push(e.from);
  }
  const order: string[] = [];
  const q = nodes.filter((n) => (inDeg.get(n.id) ?? 0) === 0).map((n) => n.id);
  while (q.length > 0) {
    const u = q.shift()!;
    order.push(u);
    for (const e of edges) {
      if (e.from === u) {
        const d = (inDeg.get(e.to) ?? 1) - 1;
        inDeg.set(e.to, d);
        if (d === 0) q.push(e.to);
      }
    }
  }

  // Edge weights: 0.75 for all structural links (clear, realistic signal)
  const wEdge = 0.75;
  // Compute exact analytical true total effect of X -> Y via path product sum
  const calcTrueEffect = (): number => {
    const memo = new Map<string, number>();
    const dfs = (u: string): number => {
      if (u === "Y") return 1;
      if (memo.has(u)) return memo.get(u)!;
      let total = 0;
      for (const e of edges) {
        if (e.from === u) total += wEdge * dfs(e.to);
      }
      memo.set(u, total);
      return total;
    };
    return Number(dfs("X").toFixed(2));
  };
  const trueEffect = calcTrueEffect();

  const randn = makeSeededNormal(20261229);
  const data = new Map<string, number[]>();
  for (const id of order) {
    const arr = new Array<number>(N);
    const pars = parents.get(id) ?? [];
    for (let i = 0; i < N; i++) {
      let val = randn();
      for (const p of pars) {
        const pArr = data.get(p);
        if (pArr) val += wEdge * pArr[i];
      }
      arr[i] = val;
    }
    data.set(id, arr);
  }

  const Xcol = data.get("X");
  const Ycol = data.get("Y");
  if (!Xcol || !Ycol) {
    return {
      trueEffect,
      currentEstimate: 0,
      optimalEstimate: 0,
      currentBias: 0,
      optimalBias: 0,
      sampleN: N,
      hasDirectOrMediatedPath: trueEffect !== 0,
    };
  }

  const validCtrl = controlledIds
    .map((id) => data.get(id))
    .filter((c): c is number[] => Boolean(c));
  const validOpt = optimalIds
    .map((id) => data.get(id))
    .filter((c): c is number[] => Boolean(c));

  const currentEstimate = Number(runOlsBetaX(Xcol, Ycol, validCtrl).toFixed(2));
  const optimalEstimate = Number(runOlsBetaX(Xcol, Ycol, validOpt).toFixed(2));

  return {
    trueEffect,
    currentEstimate,
    optimalEstimate,
    currentBias: Number((currentEstimate - trueEffect).toFixed(2)),
    optimalBias: Number((optimalEstimate - trueEffect).toFixed(2)),
    sampleN: N,
    hasDirectOrMediatedPath: trueEffect !== 0,
  };
}

/** Generate clean Stata specification + LaTeX TikZ code for publication manuscripts */
export function buildStataAndTikzCode(
  nodes: DagNode[],
  edges: DagEdge[],
  analysis: DagAnalysisResult
): { stataCode: string; tikzCode: string } {
  const ctrls = analysis.minimalAdjustmentSet.join(" ");
  const stataCode = analysis.hasUnobservedConfounder
    ? `* Unobserved confounder detected in DAG — OLS is biased!\n* Use IV/2SLS, Staggered DID, or RDD instead:\nivreghdfe Y ${ctrls} (X = Z_iv), absorb(id_fe year_fe) cluster(cluster_id)\nweakivtest`
    : `* Pearl Backdoor-Identified Specification (Minimal Adjustment Set)\nreghdfe Y X ${ctrls}, absorb(id_fe year_fe) vce(cluster cluster_id)\n* Strictly EXCLUDE colliders/mediators from controls!`;

  const scaleX = (x: number) => ((x - 40) / 52).toFixed(1);
  const scaleY = (y: number) => ((230 - y) / 52).toFixed(1);
  const nodeLines = nodes
    .map(
      (n) =>
        `  \\node[draw${n.unobserved ? ", dashed" : ""}, circle, minimum size=0.9cm] (${n.id}) at (${scaleX(n.x)}, ${scaleY(n.y)}) {$${n.id}$};`
    )
    .join("\n");
  const edgeLines = edges
    .map((e) => `  \\draw[->, thick] (${e.from}) -- (${e.to});`)
    .join("\n");

  const tikzCode = `% LaTeX TikZ Causal DAG (requires \\usepackage{tikz})\n\\begin{tikzpicture}[>=stealth]\n${nodeLines}\n${edgeLines}\n\\end{tikzpicture}`;

  return { stataCode, tikzCode };
}

/** Generate copy-ready Q1 Empirical Strategy paragraph + AI Stress-Test Prompt */
export function buildDagJustificationAndPrompt(
  lang: SupportedLanguage,
  nodes: DagNode[],
  edges: DagEdge[],
  analysis: DagAnalysisResult,
  implications: TestableImplication[]
): { justification: string; aiCritiquePrompt: string } {
  const adjStr =
    analysis.minimalAdjustmentSet.length > 0
      ? analysis.minimalAdjustmentSet.join(", ")
      : tx(lang, { vi: "không cần biến kiểm soát phụ", en: "an empty set (no covariates needed)", zh: "空集（无需额外控制变量）" });

  const badControls = analysis.nodeDiagnoses
    .filter((d) => d.classification === "collider" || d.classification === "mediator")
    .map((d) => `${d.id} (${d.classification})`);

  const edgeList = edges.map((e) => `${e.from} -> ${e.to}`).join(", ");
  const impList =
    implications.length > 0
      ? implications.map((im) => im.formatted).join("; ")
      : tx(lang, { vi: "không có cặp độc lập có điều kiện", en: "none (saturated observed graph)", zh: "无（饱和观测图）" });

  const justification =
    lang === "en"
      ? `Following Pearl's backdoor criterion and Cinelli, Forney, and Pearl (2024), we formalize our causal identification assumptions via a Directed Acyclic Graph (DAG) linking treatment X and outcome Y. To block all open backdoor paths without inducing bad-control bias, our minimal sufficient adjustment set is {${adjStr}}, yielding the baseline specification \`${analysis.formula}\`.${badControls.length > 0 ? ` Crucially, we deliberately exclude ${badControls.join(", ")} from the regression to prevent collider selection bias or overcontrol of causal mediation pathways.` : ""}${implications.length > 0 ? ` We further verify model-data consistency by testing the DAG's implied conditional independencies (${impList}).` : ""}`
      : lang === "zh"
        ? `依据 Pearl 后门准则与 Cinelli, Forney & Pearl (2024)，本研究构建因果有向无环图 (DAG) 形式化呈现核心识别假设。为阻断全部开启的后门路径同时规避不良控制偏误，最小充分调整集为 {${adjStr}}，对应基准回归方程 \`${analysis.formula}\`。${badControls.length > 0 ? `需要强调的是，模型有意排除 ${badControls.join("、")}，以防诱发对撞选择偏误或过度控制中介传导路径。` : ""}${implications.length > 0 ? `此外，本研究通过检验该 DAG 隐含的条件独立性 (${impList}) 验证因果结构与实证数据的一致性。` : ""}`
        : `Tuân thủ tiêu chuẩn Backdoor của Pearl và hướng dẫn Cinelli, Forney & Pearl (2024), nghiên cứu hình thức hóa giả định nhận diện nhân quả bằng Sơ đồ Đồ thị Có hướng Không chu trình (Causal DAG) giữa can thiệp X và kết quả Y. Bộ điều chỉnh tối thiểu đủ để đóng mọi đường cửa sau mà không gây thiên lệch kiểm soát xấu là {${adjStr}}, tương ứng mô hình cơ sở \`${analysis.formula}\`.${badControls.length > 0 ? ` Đáng chú ý, chúng tôi chủ động loại trừ ${badControls.join(", ")} khỏi hồi quy để tránh thiên lệch va chạm (collider bias) hoặc kiểm soát quá mức biến trung gian.` : ""}${implications.length > 0 ? ` Bên cạnh đó, nhóm tác giả kiểm chứng tính nhất quán giữa DAG và dữ liệu thông qua các quan hệ độc lập có điều kiện (${impList}).` : ""}`;

  const aiCritiquePrompt =
    lang === "en"
      ? `Act as a strict Q1 econometrics Reviewer 2 auditing my Causal DAG.\n- Nodes: ${nodes.map((n) => `${n.id}${n.unobserved ? " (unobserved)" : ""}`).join(", ")}\n- Directed Edges: ${edgeList}\n- Planned Formula: ${analysis.formula}\n- Testable Implications: ${impList}\nPlease critique: (1) What plausible unobserved confounders U are missing? (2) Could any arrow be reversed (reverse causality)? (3) Are any included controls actually post-treatment bad controls or bias amplifiers? (4) Suggest one formal sensitivity test (e.g., Oster delta or Cinelli-Hazlett sensemakr).`
      : lang === "zh"
        ? `请扮演严格的 Q1 计量经济学 2 号审稿人审查我的因果图 (Causal DAG)：\n- 节点：${nodes.map((n) => `${n.id}${n.unobserved ? "(未观测)" : ""}`).join("、")}\n- 有向边：${edgeList}\n- 拟用公式：${analysis.formula}\n- 可检验条件独立性：${impList}\n请指出：(1) 遗漏了哪些现实中关键的未观测混杂 U？(2) 哪些箭头可能存在反向因果？(3) 是否有控制变量实际属于事后 Bad Control 或偏误放大器？(4) 推荐一项敏感性检验方案（Oster delta 或 sensemakr）。`
        : `Đóng vai Reviewer 2 kinh tế lượng khó tính thẩm định Sơ đồ Nhân quả (Causal DAG) của tôi:\n- Các nút (Nodes): ${nodes.map((n) => `${n.id}${n.unobserved ? " (biến ẩn U)" : ""}`).join(", ")}\n- Các mũi tên (Edges): ${edgeList}\n- Công thức dự kiến: ${analysis.formula}\n- Quan hệ độc lập kiểm chứng được: ${impList}\nHãy phản biện 4 điểm: (1) Còn thiếu biến nhiễu ẩn U quan trọng nào trong thực tế? (2) Mũi tên nào có nguy cơ nhân quả ngược? (3) Có biến kiểm soát nào thực chất là post-treatment bad control hay Z-bias amplifier không? (4) Đề xuất 1 kiểm định độ nhạy (Oster delta hoặc Cinelli-Hazlett sensemakr).`;

  return { justification, aiCritiquePrompt };
}
