/* Bilingual research references verified on 2026-11-27. */
(() => {
  "use strict";
  const rows = [
  [
    "rt-2611-34698",
    "Failure-Driven Data Flywheel",
    "2611.34698",
    "2026-11-25",
    [
      "1a-4",
      "1b-2",
      "2e-3",
      "4d-2"
    ],
    [
      "driving",
      "robotics"
    ],
    "同几何有／无事件配对区分正确避险与普遍制动；按失败率更新补数配额。",
    "ReCogDrive 同预算仿真消融；无事件对照进度揭示退化，封闭纵向实车每版本仅五个目标试次。",
    "Pairs matched scenes with and without the focal event, and reallocates new data using a failure map.",
    "Same-budget simulation ablation; control progress exposes indiscriminate braking. Five target trials per checkpoint in longitudinal field testing."
  ],
  [
    "rt-2611-34739",
    "Navigation World Model Action Interface Audit",
    "2611.34739",
    "2026-11-25",
    [
      "1e-2",
      "3d-1",
      "4d-1"
    ],
    [
      "driving",
      "robotics"
    ],
    "核对训练与执行的动作约定，再检验模型是否对真实动作有响应。",
    "NWM 三处输入修复使 RECON DreamSim 误差降低 42%；未由此证明控制收益。",
    "Audits training and rollout action conventions, then checks the model's response to alternative actions.",
    "Three NWM interface fixes reduced RECON DreamSim error by 42%; no corresponding control gain was established."
  ],
  [
    "rt-2611-33794",
    "SealedLoop",
    "2611.33794",
    "2026-11-25",
    [
      "4d-2",
      "4e-2"
    ],
    [
      "driving",
      "robotics"
    ],
    "环外评审和按日志分组分别处理分布迁移与帧相关，不可互换。",
    "公开了评测记录与部分核验代码；跨代复用评审池与初始检查点选取限制独立性。",
    "Separates transfer to an out-of-loop judge from dependence among frames of a single log.",
    "Evaluation records and checking code are public; reuse of a judge pool and initial checkpoint selection limit independence."
  ],
  [
    "rt-2611-32529",
    "ContinualDrive",
    "2611.32529",
    "2026-11-24",
    [
      "2e-3",
      "4b-1",
      "4e-1",
      "4e-2"
    ],
    [
      "driving"
    ],
    "对现役规划器做部署后闭环评估，分任务群与更新顺序记录能力退化。",
    "两个 nuPlan 规划器；高速度子组有完成率不变而组合得分下降的例子。",
    "Anchors continual planner updates to the incumbent and reports closed-loop retention by scenario and update order.",
    "Two nuPlan planners; an unchanged completion count can coexist with a lower composite score on the high-speed subset."
  ]
];
  for (const lang of ["zh", "en"]) {
    const data = window.ATLAS_I18N?.[lang];
    if (!data) continue;
    const cats = data.stages.flatMap(stage => stage.categories);
    const leaves = new Map(cats.flatMap(c => c.leaves.map(n => [n.id, {n, c}])));
    if (rows.some(row => row[4].some(id => !leaves.has(id)))) continue;
    const zh = lang === "zh";
    const append = (array, id) => { if (!array.includes(id)) array.unshift(id); };
    for (const [id, name, arxiv, date, nodes, domains, zhSummary, zhEvidence, enSummary, enEvidence] of rows) {
      if (!data.references.some(ref => ref.id === id)) data.references.unshift({
        id, name, url: "https://arxiv.org/html/" + arxiv + "v1", year: 2026,
        verified: "2026-11-27", date, dateType: "arxiv_first_submission",
        dateLabel: zh ? "arXiv 首次提交" : "First arXiv submission",
        evidence: zh ? zhEvidence : enEvidence, nodes, domains,
        kind: zh ? "arXiv 预印本" : "arXiv preprint", summary: zh ? zhSummary : enSummary
      });
      for (const leaf of nodes) {
        const {n, c} = leaves.get(leaf);
        append(n.latest, id);
        append(c.latest, id);
      }
    }
  }
})();
