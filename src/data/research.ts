/**
 * Single source of truth for all research content.
 * Every number and status traces to the paper’s own current source file or the
 * application dossier (see CLAUDE.md, PATHS); the source is named above each
 * paper. Status words follow a strict vocabulary and are never upgraded.
 * Statuses and the list of six papers follow the CV of 2026-12-15
 * (masters\CV_FINAL_2026-12-15\SOURCES.md), which is newer than TRUTH.md.
 */

export type Theme =
  | "evaluation"
  | "healthcare"
  | "fairness"
  | "nlp-llm"
  | "causal"
  | "deployment"
  | "finance"
  | "security";

export type StatusKind = "published" | "submitted" | "review" | "preprint" | "preparation";

export interface KeyResult {
  value: string;
  label: string;
}

export interface FlowStep {
  label: string;
  note: string;
}

export interface FigureBar {
  label: string;
  value: number; // bar length (abs), zero-based scale
  display: string; // printed verbatim
  accent?: boolean; // ultramarine emphasis; others render neutral gray
}

export interface Figure {
  title: string;
  max: number; // scale maximum (bars are value/max wide, zero-based)
  note?: string;
  bars: FigureBar[];
}

/** A real figure from the paper’s repo (src/assets/figures/<slug>/<file>). */
export interface PaperFigure {
  file: string;
  caption: string;
}

export interface Publication {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  /** Search result title when the short title drops the words people search for. */
  seoTitle?: string;
  /** Last substantive change to this paper's page (YYYY-MM-DD): the sitemap lastmod. */
  updated: string;
  /** First public date (YYYY-MM-DD), published work and preprints only. */
  datePublished?: string;
  authors: string;
  status: string;
  statusKind: StatusKind;
  year: string;
  themes: Theme[];
  oneLiner: string;
  plain: string; // jargon-free explanation for readers new to the field
  flow: FlowStep[]; // method flowchart steps
  figures: Figure[]; // data figures from verified numbers only
  paperFigures?: PaperFigure[]; // actual publication figures from the repo
  problem: string;
  approach: string;
  findings: string;
  matters: string;
  results: KeyResult[];
  links: { label: string; href: string }[];
  caveat?: string;
  absent?: string; // what is not public yet, and why
  citation?: string; // formal reference, published work only
}

export const THEME_LABELS: Record<Theme, string> = {
  evaluation: "Benchmark Evaluation",
  healthcare: "Healthcare AI",
  fairness: "Fairness",
  "nlp-llm": "NLP · LLMs",
  causal: "Causal Inference",
  deployment: "Deployment Shift",
  finance: "Financial ML",
  security: "Network Security",
};

export const STATUS_LABELS: Record<StatusKind, string> = {
  published: "Published",
  submitted: "Submitted",
  review: "Under review",
  preprint: "Preprints",
  preparation: "In preparation",
};

export const STATUS_CITATION_NOTE: Record<StatusKind, string> = {
  published: "Published work. Use the citation above.",
  submitted: "Submitted manuscript. The citation will be posted on acceptance.",
  review: "Manuscript under review. The citation will be posted on acceptance.",
  preprint: "Preprint. The public version is linked above.",
  preparation: "Manuscript in preparation.",
};

/** The discovery each paper's one-figure summary states (see HeroFigure). No entry, no figure. */
export const DISCOVERY: Partial<Record<string, string>> = {
  "diabetes-external-validation":
    "Most of the drop we first reported came from how two surveys code the same answers, not from the model.",
  "confidently-wrong":
    "Many cross-network detectors do not fall to chance. They pass through it and rank attacks below benign traffic.",
  "shift-alarm-safety-certificate":
    "The monitor estimates 0.999 accuracy for a detector that catches no attacks at all.",
  "scorer-partial-identification":
    "No model changed an answer. Only the grader changed, and 17.8% of the model pairs swapped places.",
  "mortgage-disparities": "The disparity is concentrated inside institutions, and widens at their boundaries.",
};

export const publications: Publication[] = [
  // Source: arXiv 2604.19298v3 abstract (arXiv API, 2026-11-09) and IndiaFinBench/paper/arxiv tex (2026-10-27). arXiv preprint, retitled in v3.
  {
    slug: "indiafinbench",
    order: 6,
    title: "Scoring-Rule Sensitivity in LLM Evaluation: Evidence from Indian Financial Regulatory Text",
    shortTitle: "IndiaFinBench",
    seoTitle: "IndiaFinBench: Scoring-Rule Sensitivity in LLM Evaluation",
    updated: "2026-11-09",
    datePublished: "2026-04-21",
    authors: "Rajveer Singh Pall",
    status: "arXiv preprint 2604.19298",
    statusKind: "preprint",
    year: "2026",
    themes: ["evaluation", "nlp-llm", "finance"],
    oneLiner:
      "Scored two ways over the same predictions, twelve LLMs on a 406-item Indian regulatory benchmark show no positive rank correspondence.",
    plain:
      "A leaderboard number comes from a model and a scoring rule together. IndiaFinBench, 406 expert-annotated questions on regulation issued by SEBI and RBI, holds every model answer fixed and changes only the rule that marks it. Between string matching and a cross-model judge, the ordering of the twelve LLMs shows no positive correspondence, and the model ranked last under strict scoring ties for first under a composite rule.",
    flow: [
      { label: "Build the benchmark", note: "406 items from 34 of 192 collected SEBI and RBI documents" },
      { label: "Four task types", note: "interpretation 174 · numerical 92 · contradiction 62 · temporal 78" },
      { label: "Validate the labels", note: "90.7% model-based agreement on 150 items, 86.1% human agreement on 180" },
      { label: "Score twelve models three ways", note: "strict matching, a cross-model judge and a composite, over the same predictions" },
    ],
    figures: [
      {
        title: "Accuracy spread across twelve models, in points",
        max: 16,
        note: "The same predictions under three scoring rules.",
        bars: [
          { label: "Strict string matching", value: 14.5, display: "14.5", accent: true },
          { label: "Cross-model judge only", value: 7.6, display: "7.6" },
          { label: "Operational composite", value: 3.9, display: "3.9" },
        ],
      },
    ],
    problem: "What changes in an LLM evaluation when only the scoring rule changes and every prediction stays the same?",
    approach:
      "406 expert-annotated items from 34 of 192 collected SEBI and RBI documents span regulatory interpretation (174), numerical reasoning (92), contradiction detection (62) and temporal reasoning (78). Twelve LLMs are scored zero-shot under strict four-stage string matching and under the verdicts of a cross-model judge that shares no model family with any evaluated system, plus one operational composite regime.",
    findings:
      "The two primary regimes show no positive rank correspondence (Spearman ρ = −0.273, p = 0.39, not significant), and no model holds its rank across all three. Strict accuracy spans 75.12% to 89.66%, judge-only 87.19% to 94.83%, and the composite compresses the field to 94.1% to 98.0%, where DeepSeek-R1-Distill-Llama-70B ties for first despite ranking last under strict scoring. 148 of the 406 items are answered identically by all twelve models and separate no pair of systems.",
    matters:
      "A benchmark score depends on the rule that marked it, and nominal size is not discriminative coverage. Regulatory text outside Western corpora now has a public test set with released judge verdicts and predictions, so all three regimes can be reproduced.",
    results: [
      { value: "ρ = −0.273", label: "strict against judge-only rank correlation (p = 0.39)" },
      { value: "406", label: "expert-annotated regulatory questions" },
      { value: "148 / 406", label: "items that separate no pair of systems" },
    ],
    links: [
      { label: "arXiv 2604.19298", href: "https://arxiv.org/abs/2604.19298" },
      { label: "Dataset", href: "https://huggingface.co/datasets/Rajveer-code/IndiaFinBench" },
      { label: "Live demo", href: "https://huggingface.co/spaces/Rajveer-code/IndiaFinBench" },
      { label: "Code", href: "https://github.com/Rajveer-code/IndiaFinBench" },
      { label: "Zenodo DOI", href: "https://doi.org/10.5281/zenodo.21739533" },
    ],
    caveat:
      "With twelve models the rank tests have little power, so the paper does not claim the rankings are negatively related. The human reference is one non-specialist evaluator on 60 items (80.0%), and paired bootstrap tests find no significant difference against any model after multiplicity correction.",
  },

  // Source: IEEE Xplore page (date added 21 May 2026); corrected external AUC from CIPHER_recheck_2026-11-09/NOTE.md
  // (0.7702) and the CV of 2026-12-15. The printed subgroup and calibration figures share the coding error, so none is shown.
  {
    slug: "diabetes-external-validation",
    order: 5,
    title:
      "Comprehensive Evaluation of Machine Learning for Type 2 Diabetes Risk Prediction: Large-Scale External Validation and Fairness Analysis",
    shortTitle: "Diabetes External Validation",
    seoTitle: "Type 2 Diabetes ML: External Validation and Fairness",
    updated: "2026-12-24",
    datePublished: "2026-05-21",
    authors: "Rajveer Singh Pall, Sameer Yadav, Siddharth Bhalerao, Sourabh Sahu, Ritu Ahluwalia, Bhaskar Awadhiya",
    status: "Published · IEEE Xplore (CIPHER-2026)",
    statusKind: "published",
    year: "2026",
    themes: ["healthcare", "fairness", "deployment"],
    oneLiner:
      "On 1.28M external records a diabetes risk model reaches AUC 0.770, against 0.794 internally, once a coding error in the paper is fixed.",
    plain:
      "A disease-risk model that shines on its home dataset can still mislead in the real world. We trained a diabetes risk model on one national health survey and tested it on 1.28 million people from another. The published paper reports a drop of almost ten percent. I later found that the two surveys write down the same answers with different codes, and that this had made the drop look much larger than it is. With the codes matched, the model loses about three percent.",
    flow: [
      { label: "Develop carefully", note: "NHANES cohort (15,685) · nested cross-validation · Bayesian tuning" },
      { label: "Explain", note: "SHAP attribution over eight non-laboratory predictors" },
      { label: "Externally validate", note: "BRFSS, 1,285,783 records: different survey, different population" },
      { label: "Audit subgroups", note: "age, sex, BMI, with DeLong confidence intervals" },
      { label: "Re-check the coding", note: "match each survey’s answer codes, then test again" },
      { label: "Report to standard", note: "TRIPOD-AI checklist" },
    ],
    figures: [
      {
        title: "AUC before and after the coding correction",
        max: 1,
        note: "Same model and the same 1,285,783 records. Only the answer codes passed to the model change.",
        bars: [
          { label: "Internal (NHANES)", value: 0.794, display: "0.794" },
          { label: "External, corrected", value: 0.77, display: "0.770", accent: true },
          { label: "External, as printed", value: 0.717, display: "0.717" },
        ],
      },
    ],
    problem:
      "Clinical risk models are usually reported with internal validation only. Do the numbers survive a different population, survey instrument, and label definition?",
    approach:
      "XGBoost and baselines developed on NHANES (n = 15,685) under strict nested cross-validation, then externally validated on BRFSS (n = 1,285,783) with DeLong CIs, calibration analysis, SHAP interpretability, and a subgroup fairness audit. TRIPOD-AI reporting.",
    findings:
      "Internal AUC is 0.794 (95% CI 0.788 to 0.800). The paper prints an external AUC of 0.717. NHANES and BRFSS code sex, race, smoking and the yes-or-no answers differently, and the published pipeline passed the raw codes to the model. With the codes matched, external AUC is 0.770 on the same records.",
    matters:
      "An external test can fail because the population differs or because the data were written down differently. The two look the same in a single AUC, so the coding has to be checked before the drop is read as a finding.",
    results: [
      { value: "0.794 → 0.770", label: "internal → external AUC, corrected" },
      { value: "0.717", label: "external AUC as printed, before the correction" },
      { value: "1,285,783", label: "external validation records" },
    ],
    links: [
      { label: "IEEE Xplore", href: "https://doi.org/10.1109/CIPHER70417.2026.11523789" },
      { label: "arXiv 2607.16253", href: "https://arxiv.org/abs/2607.16253" },
    ],
    caveat:
      "A correction has been sent to the proceedings; the IEEE and arXiv versions still show 0.717. The subgroup and calibration figures printed there come from the same miscoded data, so they are not repeated here. Diabetes is defined from laboratory measures, self-report and medication in NHANES, but from self-reported diagnosis in BRFSS.",
    citation:
      "Pall, R. S., Yadav, S., Bhalerao, S., Sahu, S., Ahluwalia, R., & Awadhiya, B. (2026). Comprehensive evaluation of machine learning for type 2 diabetes risk prediction: Large-scale external validation and fairness analysis. CIPHER-2026. IEEE. https://doi.org/10.1109/CIPHER70417.2026.11523789",
  },

  // Source: 4_P11_ConfidentlyWrong_CrossNetworkDoS_FINAL_2026-10-28.pdf. In preparation; sole author (TRUTH.md 2026-10-19). Repository public since the CV of 2026-11-05.
  {
    slug: "confidently-wrong",
    order: 3,
    title: "Confidently Wrong: Ranking Inversion in Cross-Network Denial-of-Service Detection",
    shortTitle: "Confidently Wrong",
    seoTitle: "Confidently Wrong: Cross-Network DoS Detection",
    updated: "2026-11-09",
    authors: "Rajveer Singh Pall",
    status: "In preparation",
    statusKind: "preparation",
    year: "2026",
    themes: ["security", "deployment"],
    oneLiner:
      "On a new network, DoS detectors do not decay toward chance: many pass through it and score attacks below benign traffic.",
    plain:
      "Flow-based denial-of-service detectors report accuracy above 99%, then lose most of that skill on a different network. This paper looks at the character of that loss. Where the ordering of scores survives the move, choosing a new threshold repairs it. Where the ordering has inverted, no threshold can, and the scoring function itself has to change.",
    flow: [
      { label: "Four testbeds", note: "independently captured, one published common feature set" },
      { label: "Four model families", note: "trained on each testbed" },
      { label: "Every ordered pair", note: "12 cross-network transfers, five seeds, 240 evaluations" },
      { label: "Diagnose the failure", note: "ranking loss versus threshold loss, then test remedies" },
    ],
    figures: [],
    paperFigures: [
      {
        file: "fig3_failure_decomposition.png",
        caption:
          "Ranking loss against threshold loss for each testbed pair, with ranking loss measured as the drop in ROC-AUC. Only one of twelve pairs lies above the diagonal. Measured in macro-F1 instead, nine of twelve are ranking-dominated.",
      },
    ],
    problem:
      "When a DoS detector moves to a new network, does it fail at the threshold or at the ranking, and which remedies can work?",
    approach:
      "Four model families are trained on four independently captured testbeds under a published common feature set, and every ordered pair of testbeds is evaluated over five seeds.",
    findings:
      "Transfer does not decay toward chance; it passes through chance. 108 of 240 run-level evaluations score below ROC-AUC 0.5, three of the twelve ordered pairs do so in all four model families, and the worst pair for the primary model reaches 0.0697, where negating the score would give 0.9303. Nine to eleven of twelve pairs fail at the ranking rather than the threshold, depending on how the two losses are compared. Ten balanced labelled target flows lift median macro-F1 from 0.3919 to 0.7253 when added to the source data, and a classifier trained on those ten flows alone reaches 0.7852: the labels do the repair, not the source model.",
    matters:
      "Cross-network evaluation has to separate ranking failure from threshold failure, because the two admit different fixes.",
    results: [
      { value: "108 / 240", label: "evaluations below ROC-AUC 0.5" },
      { value: "0.0697", label: "worst ROC-AUC (0.9303 if negated)" },
      { value: "9 to 11 / 12", label: "testbed pairs fail at the ranking, by how the losses are compared" },
    ],
    links: [{ label: "Manuscript and code", href: "https://github.com/Rajveer-code/ddos-xdomain-paper" }],
  },

  // Source: p1_arxiv.pdf (ddos_xdomain_paper/research-opportunities/p1, identical to the shortlist copy). In preparation: not on arXiv and no submission on record; CV lists it as a manuscript.
  {
    slug: "shift-alarm-safety-certificate",
    order: 4,
    title: "A Shift Alarm Is Not a Safety Certificate: Recall Certification for Cross-Testbed Intrusion Detectors",
    shortTitle: "A Shift Alarm Is Not a Certificate",
    seoTitle: "A Shift Alarm Is Not a Safety Certificate",
    updated: "2026-11-09",
    authors: "Rajveer Singh Pall",
    status: "In preparation",
    statusKind: "preparation",
    year: "2026",
    themes: ["security", "deployment", "evaluation"],
    oneLiner:
      "Moved to a new network, detectors call 68% of real attack flows benign with high confidence, and label-free monitors can stay silent.",
    plain:
      "An intrusion detector moved to a different network has no attack labels there, so operators watch it with label-free monitors. This paper asks whether those monitors can vouch for it. Most of the damage is done before any attacker arrives, a constrained attacker widens the gap only where the detector still has room to fail, and the one check that reliably told the dangerous cases apart was a small labelled audit.",
    flow: [
      { label: "Transfer the detectors", note: "twelve ordered pairs, four models, five seeds, 240 configurations" },
      { label: "Measure the latent miss rate", note: "real attack flows called benign at high confidence, no attacker" },
      { label: "Attack within constraints", note: "query-only, up to 200 queries per flow, traffic-plausible changes" },
      { label: "Test monitors and a defence", note: "ATC, confidence drift, conformal abstention, responder-side features" },
      { label: "Price a labelled audit", note: "one-sided Clopper-Pearson bound on recall" },
    ],
    figures: [
      {
        title: "High-confidence miss rate with no attacker, by model",
        max: 1,
        note: "Mean over the whole matrix: 0.679.",
        bars: [
          { label: "Logistic regression", value: 0.8, display: "0.800", accent: true },
          { label: "LightGBM", value: 0.707, display: "0.707" },
          { label: "XGBoost", value: 0.685, display: "0.685" },
          { label: "Random forest", value: 0.524, display: "0.524" },
        ],
      },
      {
        title: "How often an unsafe detector is accepted, in percent",
        max: 16,
        note: "Unsafe means true recall below 0.5. The monitor gate is counted over configurations and the audit over simulated audits. 0.03% is an empirical frequency on this benchmark, not a guarantee.",
        bars: [
          { label: "Gate that trusts the confidence monitors", value: 15, display: "15.0%", accent: true },
          { label: "10-flow attack-reference audit", value: 0.03, display: "0.03%" },
        ],
      },
    ],
    paperFigures: [
      {
        file: "fig1_hcmr_decomposition.png",
        caption:
          "High-confidence miss rate on two transfers and four models: latent (no attack), projected into the feasible box (no search), and searched (full attack). Latent exposure dominates, and the search adds only where there is headroom.",
      },
      {
        file: "fig6_silent_by_model.png",
        caption:
          "Fraction of the 240 configurations in which both confidence monitors stay silent, by model, without and with the attacker. Random forest is never silent.",
      },
    ],
    problem:
      "When a detector moves to a network with no attack labels, can label-free monitors tell whether it still catches attacks, and can a constrained attacker exploit what they miss?",
    approach:
      "Four NetFlow v2 datasets give twelve ordered transfers; four model families over five seeds give 240 configurations, which the paper reads as correlated rather than independent. The latent miss rate is measured on real flows. A query-only attacker limited to traffic-plausible feature changes then searches for high-confidence misses, and its effect is measured against the projected real flow rather than a filtered baseline.",
    findings:
      "With no attacker, the transferred detector labels a mean 68% of real attack flows benign at high confidence. The attacker pushes that rate above one half in 145 configurations, and in 74 of them both confidence monitors stay silent. It adds nothing where the detector is already saturated, and a random forest largely resists it. Watching responder-side features fails its pre-registered bar, and an approximate conformal drift alarm did not separate the cases, alarming on 0.92 of safe and 0.84 of unsafe configurations. A gate that trusts the monitors accepts an unsafe detector in 15.0% of configurations; a 10-flow attack-reference recall audit does so in 0.03% of simulated audits.",
    matters:
      "A shift alarm and a safety certificate are different things. Evidence that a transferred detector still works has to include labelled attacks, and the paper measures what that costs: cheap to flag a broken detector, expensive to clear a working one.",
    results: [
      { value: "68%", label: "of real attack flows called benign at high confidence, no attacker" },
      { value: "74 / 145", label: "configurations past a 50% miss rate with both monitors silent" },
      { value: "0.03%", label: "of simulated 10-flow audits accept an unsafe detector, against 15.0% of configurations for the monitor gate" },
    ],
    links: [
      {
        label: "Manuscript and code",
        href: "https://github.com/Rajveer-code/ddos-xdomain-paper/tree/main/research-opportunities/p1",
      },
    ],
    caveat:
      "The paper claims no new theorem and no new monitor: the monitoring blindness and its formal statement are from Ahmed et al. (2026), and the audit is standard finite-sample statistics. Attacks are in feature space only, with no wire-level claim. The audit assumes known attacks can be replayed and certifies recall against that reference set only.",
  },

  // Source: leaderboard-orderings/manuscript/rebuild (macros.tex, abstract, README; commit 6419a97, 2026-12-19). In preparation:
  // not posted and not under review. It replaces the October version, whose numbers no longer apply. The slug stays so old links work.
  {
    slug: "scorer-partial-identification",
    order: 1,
    title: "Which Leaderboard Orderings Survive a Change of Grader?",
    shortTitle: "Which Orderings Survive?",
    seoTitle: "Which Leaderboard Orderings Survive a Change of Grader?",
    updated: "2026-12-24",
    authors: "Rajveer Singh Pall",
    status: "In preparation",
    statusKind: "preparation",
    year: "2026",
    themes: ["evaluation", "nlp-llm"],
    oneLiner:
      "Swapping the grader reverses 17.8% of untied model pairs on a public maths leaderboard, although no model’s answers changed.",
    plain:
      "A leaderboard score comes from two things: the model, and a grader, the program that decides whether each answer is right. Graders disagree. This paper keeps every answer fixed, changes only the grader, and asks which rankings still hold. It then gives each ordering a tipping point: how unevenly a grader would have to treat two models before their order could flip.",
    flow: [
      { label: "Hold every answer fixed", note: "five public boards, 397 models on MATH-Hard" },
      { label: "Swap the grader", note: "answer extractors, a symbolic checker, a small verifier model" },
      { label: "Find each tipping point", note: "Γ*: the ratio of grader error odds an ordering withstands, no labels needed" },
      { label: "Calibrate on human labels", note: "certify an ordering only above the measured spread of grader error" },
    ],
    figures: [
      {
        title: "Model pairs reversed by a change of grader, in percent",
        max: 20,
        note: "Share of untied pairs, same answers throughout. MATH-Hard replaces the original extractor with Math-Verify (95% CI 14.4 to 21.3).",
        bars: [
          { label: "MATH-Hard, Open LLM Leaderboard", value: 17.8, display: "17.8%", accent: true },
          { label: "GSM8K, Open LLM Leaderboard", value: 3.2, display: "3.2%" },
          { label: "IFEval, Open LLM Leaderboard", value: 2.5, display: "2.5%" },
          { label: "GSM8K, HELM Lite", value: 0.6, display: "0.6%" },
        ],
      },
      {
        title: "MATH-Hard orderings the certificate keeps, in percent",
        max: 100,
        note: "The same verdicts from the xVerify grader. Only the human labels that calibrate it differ.",
        bars: [
          { label: "Calibrated on one label set", value: 38.4, display: "38.4%", accent: true },
          { label: "Calibrated on two label sets", value: 14.7, display: "14.7%" },
        ],
      },
    ],
    problem:
      "Leaderboards for free-text benchmarks rank models by a grader’s verdicts, and graders disagree. Which pairwise orderings survive a change of grader, and what evidence decides it?",
    approach:
      "Stored responses from five public boards are graded again by answer extractors, a symbolic checker and a small verifier model. Each ordering gets a tipping point Γ*, the largest ratio of grader error odds between its two models that it withstands. Human labels then measure how far grader error really differs between models, and an ordering is certified only when its Γ* exceeds that spread.",
    findings:
      "Replacing the original MATH-Hard grader with Math-Verify reverses 17.8% of untied model pairs. On every board at least half of the orderings have a Γ* of 4.42 or less, and none in any top 10 exceeds 2.90. On three current leaderboards none of the 1,461 pairs with Γ* above 2 reversed under a second judge or grader, but on MATH-Hard 10.9% of such pairs did. On nine models whose answers were all labelled by people, under 11 graders, a significance test ordered 321 of 396 combinations, 29 of them against the human order; the certificate ordered 36, none against it.",
    matters:
      "What decides which orderings survive is how unevenly a grader’s errors fall across models, not how many errors it makes. A leaderboard should store each grader’s verdicts with the grader’s version and report how much unevenness each ordering withstands.",
    results: [
      { value: "17.8%", label: "of untied MATH-Hard pairs reversed by a change of grader" },
      { value: "0 / 1,461", label: "pairs with Γ* above 2 reversed on three current leaderboards" },
      { value: "0 / 351", label: "pairs ordered by a 400-response human audit alone" },
    ],
    links: [
      { label: "Code", href: "https://github.com/Rajveer-code/leaderboard-orderings" },
      { label: "Grader verdicts", href: "https://huggingface.co/datasets/Rajveer-code/grader-swap-verdicts" },
    ],
    caveat:
      "A large Γ* is not a guarantee, and it finds reversals no better than the plain score gap; what it adds is a scale that can be compared with measured grader error. The certified shares assume that the spread of grader error seen on other models carries over, and the two label sets disagree about that spread. Several analyses were added after related results were known, and the paper marks them.",
    absent: "The manuscript has not been posted yet; the code and the grader verdicts are public.",
  },

  // Source: application dossier §3 P2. Status as on the CV of 2026-12-15, which names the SSRN working paper and no journal.
  {
    slug: "mortgage-disparities",
    order: 7,
    title: "Persistent Racial Disparities in U.S. Mortgage Approval: Evidence from 42 Million Applications, 2020-2024",
    shortTitle: "Mortgage Disparities",
    seoTitle: "Racial Disparities in U.S. Mortgage Approval, 2020-2024",
    updated: "2026-12-24",
    authors: "Rajveer Singh Pall",
    status: "SSRN working paper 6334459",
    statusKind: "preprint",
    year: "2026",
    themes: ["fairness", "causal"],
    oneLiner:
      "The public-data Black-White mortgage approval gap at national scale: how large, where it lives, and how it responds to institutional boundaries.",
    plain:
      "Every U.S. mortgage application leaves a public record. Reading all 42 million of them from 2020 to 2024, Black applicants are approved about 15 percentage points less often than White applicants. This paper measures that gap carefully: most of it (68%) cannot be explained by anything visible in the public data, and three quarters of it lives inside individual lenders rather than between them. Two natural experiments, an insurance-driven threshold at 80% loan-to-value and the Federal Reserve’s 2022 tightening, each widen the gap further. The paper never claims to prove intent; it maps the scale and the structure.",
    flow: [
      { label: "Assemble", note: "42,323,519 applications, 2020-2024" },
      { label: "Reweight", note: "DiNardo-Fortin-Lemieux: compare statistically similar applicants" },
      { label: "Look within lenders", note: "fixed effects: between institutions, or inside them?" },
      { label: "Natural experiments", note: "RDD at the 80% LTV boundary · DiD around the 2022 tightening" },
      { label: "Bound the unknown", note: "partial identification calibrated to consumer-finance data" },
    ],
    figures: [
      {
        title: "Black-White approval gap in percentage points",
        max: 17,
        note: "74.6% of the national gap sits within individual lenders; scale is about 126,000 fewer approvals a year.",
        bars: [
          { label: "National raw gap", value: 14.95, display: "14.95 pp", accent: true },
          { label: "Midwest regional mean", value: 16.1, display: "16.1 pp" },
          { label: "West regional mean", value: 9.3, display: "9.3 pp" },
        ],
      },
    ],
    problem:
      "How large is the observable racial approval gap in U.S. mortgage lending, how much sits within lenders, and what do quasi-experimental boundaries reveal about its structure?",
    approach:
      "42,323,519 HMDA applications, 2020-2024. DFL reweighting, within-lender fixed effects, regression discontinuity at the 80% LTV / PMI boundary, difference-in-differences around the 2022 tightening with HonestDiD sensitivity, Manski partial-identification bounds, and permutation tests.",
    findings:
      "Raw gap 14.95 pp; 68% unexplained by public observables; 74.6% of the gap is within-lender, rising from 66.8% in 2020 to 78.3% in 2024. The approval differential rises by about 2.0 pp above the 80% LTV threshold in purchase loans and widens by about 1.5 pp within lenders after the 2022 tightening. Bounds keep at least 44% to 55% unexplained under conservative assumptions; scale is about 126,000 fewer approvals for Black applicants annually.",
    matters:
      "It documents scale and institutional structure without overclaiming intent, and positions public-data estimates explicitly against the confidential-data literature.",
    results: [
      { value: "14.95 pp", label: "raw Black-White approval gap" },
      { value: "74.6%", label: "of the gap within lenders" },
      { value: "≈126,000", label: "fewer annual approvals at scale" },
    ],
    links: [
      { label: "SSRN 6334459", href: "https://ssrn.com/abstract=6334459" },
      { label: "Replication code", href: "https://github.com/Rajveer-code/hmda-racial-disparities" },
    ],
    caveat:
      "HMDA lacks credit scores, assets and reserves, so public-data estimates sit above the 1 to 2 point residual gaps found with confidential data (Bhutta, Hizmo and Ringo, 2025).",
  },
];

export const timeline = [
  {
    period: "2025",
    question: "Does a model that passes internal validation survive a new population?",
    title: "Clinical ML meets external validation",
    theme: "Healthcare AI",
    text: "A diabetes risk model built on NHANES is tested on 1.28M BRFSS records; published in IEEE Xplore in May 2026. A later re-check found that the surveys code answers differently: the corrected external AUC is 0.770, not the printed 0.717.",
    slug: "diabetes-external-validation",
  },
  {
    period: "2025-2026",
    question: "How large is a lending disparity at national scale, and where does it live?",
    title: "Inside the institution: a 42M-application gap",
    theme: "Fairness",
    text: "Across 42 million U.S. mortgage applications the Black-White approval gap is 14.95 points, and 74.6% of it sits inside individual lenders rather than between them.",
    slug: "mortgage-disparities",
  },
  {
    period: "Apr 2026",
    question: "Do LLM benchmarks cover the regulation they would be deployed under?",
    title: "IndiaFinBench",
    theme: "Benchmark Evaluation",
    text: "406 expert-annotated questions on SEBI and RBI regulation, released with code and model outputs. Revised in October: under two scoring rules over the same predictions, twelve LLMs show no positive rank correspondence.",
    slug: "indiafinbench",
  },
  {
    period: "Aug 2026",
    question: "When a detector fails on a new network, is the threshold or the ranking broken?",
    title: "Confidently wrong detectors",
    theme: "Network Security",
    text: "108 of 240 cross-network evaluations score below chance. Nine to eleven of twelve testbed pairs fail at the ranking, where recalibration cannot help.",
    slug: "confidently-wrong",
  },
  {
    period: "Oct 2026",
    question: "Can a label-free monitor vouch for a detector on a new network?",
    title: "A shift alarm is not a certificate",
    theme: "Network Security",
    text: "Detectors moved to a new network call 68% of real attack flows benign at high confidence, and confidence monitors can stay silent. A small labelled audit is what separated the dangerous cases.",
    slug: "shift-alarm-safety-certificate",
  },
  {
    period: "Dec 2026",
    question: "Which leaderboard orderings survive when only the grader changes?",
    title: "Which orderings survive?",
    theme: "Benchmark Evaluation",
    text: "On MATH-Hard, a change of grader reverses 17.8% of untied model pairs. Each ordering gets a tipping point: how uneven grader error must be before the order could flip.",
    slug: "scorer-partial-identification",
  },
  {
    period: "Next",
    question: "Can evaluation report its own uncertainty by default?",
    title: "Evaluation as infrastructure",
    theme: "Future",
    text: "Grader versions, tipping points and audit budgets that ship with the number, so a reported result carries the range the evidence supports.",
    slug: null,
  },
];

export const openScience: {
  name: string;
  kind: string;
  text: string;
  identifier?: string;
  wide?: boolean; // spans two columns on wide screens so every row stays full
  links: { label: string; href: string }[];
}[] = [
  {
    name: "leaderboard-orderings",
    kind: "Code · Verdicts · Command-line tool",
    wide: true,
    text: "Code, human-audit data and grader verdicts for testing which leaderboard orderings survive a change of grader, with a command that gives every pair on your own board its tipping point.",
    links: [
      { label: "GitHub", href: "https://github.com/Rajveer-code/leaderboard-orderings" },
      { label: "Verdicts", href: "https://huggingface.co/datasets/Rajveer-code/grader-swap-verdicts" },
    ],
  },
  {
    name: "ddos-xdomain-paper",
    kind: "Manuscripts · Code · Results",
    text: "Both network-security papers: the cross-network transfer study and the recall-certification audit, with committed result files and a number checker.",
    links: [{ label: "GitHub", href: "https://github.com/Rajveer-code/ddos-xdomain-paper" }],
  },
  {
    name: "trustshift",
    kind: "Benchmark · Reproduction",
    identifier: "doi:10.5281/zenodo.21739501",
    text: "Four real deployment shifts with committed prediction files, so every reported number regenerates without the raw third-party data.",
    links: [
      { label: "GitHub", href: "https://github.com/Rajveer-code/trustshift" },
      { label: "Dataset", href: "https://huggingface.co/datasets/Rajveer-code/trustshift" },
    ],
  },
  {
    name: "IndiaFinBench",
    kind: "Dataset · Live demo",
    identifier: "doi:10.5281/zenodo.21739533",
    text: "406 expert-annotated regulatory questions, per-item judge verdicts, model predictions, and a deployed retrieval demo.",
    links: [
      { label: "Dataset", href: "https://huggingface.co/datasets/Rajveer-code/IndiaFinBench" },
      { label: "Demo", href: "https://huggingface.co/spaces/Rajveer-code/IndiaFinBench" },
      { label: "GitHub", href: "https://github.com/Rajveer-code/IndiaFinBench" },
    ],
  },
  {
    name: "fairscope",
    kind: "Python library · PyPI",
    identifier: "pip install fairscope",
    text: "Subgroup-stratified, calibration-aware fairness auditing: DeLong CIs per subgroup, subgroup ECE/MCE, gap significance testing, recalibration, with healthcare, NLP, federated and lending modules.",
    links: [
      { label: "PyPI", href: "https://pypi.org/project/fairscope/" },
      { label: "GitHub", href: "https://github.com/Rajveer-code/fairscope" },
    ],
  },
  {
    name: "aria-audit",
    kind: "Runtime audit",
    text: "Five-axis runtime audit for locally deployed LLMs: calibration, faithfulness, consistency, equity, attribution, wrapping any model on consumer hardware.",
    links: [{ label: "GitHub", href: "https://github.com/Rajveer-code/aria-audit" }],
  },
  {
    name: "hmda-racial-disparities",
    kind: "Replication code · Lending",
    text: "The pipeline that regenerates the mortgage-disparity results from their result files.",
    links: [{ label: "GitHub", href: "https://github.com/Rajveer-code/hmda-racial-disparities" }],
  },
];

export const impact = [
  { value: "6", label: "papers: 1 published, 2 preprints, 3 in preparation" },
  { value: "397", label: "models graded again on one public leaderboard" },
  { value: "42M", label: "mortgage applications analysed" },
  { value: "1.28M", label: "records in external clinical validation" },
  { value: "406", label: "expert-annotated benchmark questions" },
  { value: "240", label: "cross-network tests of intrusion detectors" },
];

export const identity = {
  name: "Rajveer Singh Pall",
  role: "AI Researcher · Trustworthy Machine Learning",
  degree: "B.Tech, Computer Science and Business Systems",
  institution: "Gyan Ganga Institute of Technology and Sciences, Jabalpur, India",
  expected: "Expected 2027",
  goal: "Applying to MS programs in Computer Science and Machine Learning for Fall 2027",
  email: "rajveerpall04@gmail.com",
  portfolio: "https://rajveer-code.github.io/",
  links: [
    { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=47CvVCcAAAAJ" },
    { label: "GitHub", href: "https://github.com/Rajveer-code" },
    { label: "Hugging Face", href: "https://huggingface.co/Rajveer-code" },
    { label: "ORCID", href: "https://orcid.org/0009-0001-6762-6134" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rajveer-singh-pall/" },
  ],
};

export const service = [
  { role: "Program committee reviewer", venue: "FinNLP 2026" },
  { role: "Reviewer", venue: "W-NUT 2026, the EMNLP 2026 workshop on noisy user-generated text" },
];

// Dated, verifiable events only. Month precision where the exact day is not on record.
export const news: { date: string; text: string; href?: string }[] = [
  {
    date: "Dec 2026",
    text: "Rebuilt the leaderboard paper as “Which Leaderboard Orderings Survive a Change of Grader?” and released the grader verdicts.",
    href: "https://huggingface.co/datasets/Rajveer-code/grader-swap-verdicts",
  },
  {
    date: "Dec 2026",
    text: "Corrected the diabetes paper: external AUC is 0.770, not the printed 0.717. A correction has been sent to the proceedings.",
    href: "/research/diabetes-external-validation/",
  },
  {
    date: "Oct 2026",
    text: "Posted a substantially revised IndiaFinBench on arXiv, retitled “Scoring-Rule Sensitivity in LLM Evaluation.”",
    href: "https://arxiv.org/abs/2604.19298",
  },
  {
    date: "Oct 2026",
    text: "Released the manuscript and code for “A Shift Alarm Is Not a Safety Certificate.”",
    href: "https://github.com/Rajveer-code/ddos-xdomain-paper/tree/main/research-opportunities/p1",
  },
  {
    date: "Sep 2026",
    text: "Released the flipbudget results dataset and leaderboard on Hugging Face.",
    href: "https://huggingface.co/spaces/Rajveer-code/flipbudget-leaderboard",
  },
  { date: "Aug 2026", text: "Reviewed for W-NUT 2026, the EMNLP 2026 workshop on noisy user-generated text." },
  {
    date: "Jul 2026",
    text: "Released the TrustShift benchmark and code on GitHub and Hugging Face.",
    href: "https://github.com/Rajveer-code/trustshift",
  },
  { date: "Jun 2026", text: "Released fairscope 0.3.0 on PyPI.", href: "https://pypi.org/project/fairscope/" },
  {
    date: "May 2026",
    text: "Diabetes external-validation paper published in IEEE Xplore.",
    href: "https://doi.org/10.1109/CIPHER70417.2026.11523789",
  },
  {
    date: "Apr 2026",
    text: "Posted IndiaFinBench on arXiv and released the dataset.",
    href: "https://arxiv.org/abs/2604.19298",
  },
  { date: "Feb 2026", text: "Presented the diabetes external-validation paper at CIPHER-2026, NIT Jalandhar." },
];

export const flagship = publications.find((p) => p.slug === "scorer-partial-identification")!;

/** Papers that ask the flagship's question in other settings, in reading order. */
export const flagshipStrand = [
  "confidently-wrong",
  "diabetes-external-validation",
  "indiafinbench",
].map((slug) => publications.find((p) => p.slug === slug)!);
