import { useLanguage } from "@/lib/i18n";

// CK22 uses twenty independent rows with a common standard error of two.
const effects = [-2, -1, 0, 1, 2, 4, 5, 6, 7, 8];
const x = (points: number) => 48 + (points + 6) * 16;

export function ReadingForestPlot() {
  const { tx } = useLanguage();
  const caption = tx({
    vi: "Hình 1. Chênh lệch điểm đọc sau 12 tuần. Mô phỏng của ban biên tập.",
    en: "Figure 1. Reading score differences after 12 weeks. Editorial simulation.",
    zh: "图1. 十二周后的阅读分差。编辑模拟。",
  });
  const description = tx({
    vi: "20 thanh là khoảng tin cậy 95% của từng nghiên cứu. Đường liền ở 0, đường đứt ở mục tiêu 2 điểm. Hình thoi là trung bình 3 điểm và khoảng tin cậy 95% từ 1,51 đến 4,49. Thanh cuối là khoảng dự báo 95% cho nơi tương tự, từ −3 đến 9.",
    en: "20 bars show individual 95% confidence intervals. Solid line at 0, dashed target at 2 points. The diamond shows a mean of 3 with 95% confidence interval 1.51 to 4.49. The bottom bar predicts a similar site's true effect at 95%, from −3 to 9.",
    zh: "20条横线为各研究95%置信区间。实线为0，虚线为目标2分。菱形为均值3及95%置信区间1.51至4.49。末行为相似地点真实效应的95%预测区间，约−3至9。",
  });
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-3 text-slate-800">
      <svg role="img" aria-label={caption} viewBox="0 0 360 478" className="mx-auto w-full max-w-md text-[12px]">
        <desc>{description}</desc>
        {[-6, -4, -2, 0, 2, 4, 6, 8, 10, 12].map(tick => (
          <g key={tick}>
            <line x1={x(tick)} x2={x(tick)} y1="20" y2="455"
              stroke={tick === 0 ? "#334155" : tick === 2 ? "#b45309" : "#e2e8f0"}
              strokeDasharray={tick === 2 ? "4 3" : undefined} />
            <text x={x(tick)} y="14" textAnchor="middle">{tick}</text>
            <text x={x(tick)} y="471" textAnchor="middle">{tick}</text>
          </g>
        ))}
        {[...effects, ...effects].map((d, i) => (
          <g key={i} transform={`translate(0 ${32 + 18 * i})`}>
            <text x="5" y="4">{String(i + 1).padStart(2, "0")}</text>
            <line x1={x(d - 3.92)} x2={x(d + 3.92)} stroke="#0369a1" strokeWidth="2" />
            <rect x={x(d) - 4} y="-4" width="8" height="8" fill="#0c4a6e" />
          </g>
        ))}
        <text x="5" y="403">{tx({ vi: "TB", en: "Mean", zh: "均值" })}</text>
        <polygon points={`${x(1.51)},399 ${x(3)},390 ${x(4.49)},399 ${x(3)},408`} fill="#047857" />
        <text x="5" y="438">{tx({ vi: "Dự báo", en: "Prediction", zh: "预测" })}</text>
        <path d={`M${x(-3)} 434H${x(9)} M${x(-3)} 427v14 M${x(9)} 427v14`} stroke="#9f1239" strokeWidth="3" />
      </svg>
      <figcaption className="mt-2 text-sm"><strong>{caption}</strong> {description}</figcaption>
    </figure>
  );
}
