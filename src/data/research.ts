/**
 * Single source of truth for all research content.
 * Every number and status traces to the paper’s own current source file or the
 * application dossier (see CLAUDE.md, PATHS); the source is named above each
 * paper. Status words follow a strict vocabulary and are never upgraded.
 * Statuses follow D:\grad_school_applications\TRUTH.md (2026-10-19 block); the
 * site lists only the papers on the application keep list.
 */

export type Theme =
  | "evaluation"
  | "healthcare"
  | "fairness"
  | "nlp-llm"
  | "causal"
  | "deployment"
  | "privacy"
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
  privacy: "Privacy · Federated",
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
  "subgroup-fairness-reversal":
    "The fairness audit improves while the screening decision it is meant to justify gets worse for Black respondents.",
  "diabetes-external-validation":
    "Deployment reveals a hidden, age-shaped failure that internal validation cannot see.",
  "confidently-wrong":
    "Many cross-network detectors do not fall to chance. They pass through it and rank attacks below benign traffic.",
  "scorer-partial-identification":
    "Let the leaderboard change its verifier and 15.9% of the model pairs it orders strictly reverse.",
  "mortgage-disparities": "The disparity is concentrated inside institutions, and widens at their boundaries.",
};

export const publications: Publication[] = [
  // Source: P06b main.tex abstract (submitted 2026-09-09) + Federated-Diabetes README. Submitted, ML4H 2026 Findings (TRUTH.md 2026-10-19).
  {
    slug: "subgroup-fairness-reversal",
    order: 2,
    title:
      "Higher AUC, Fewer Cases Flagged: Subgroup Fairness Metrics Can Reverse at the Decision Threshold in Federated Diabetes Screening",
    shortTitle: "Higher AUC, Fewer Cases Flagged",
    authors: "Rajveer Singh Pall",
    status: "Submitted · ML4H 2026 Findings",
    statusKind: "submitted",
    year: "2026",
    themes: ["fairness", "healthcare", "privacy", "deployment"],
    oneLiner:
      "Federated training narrows the White-Black AUC gap while a race-blind screening policy flags fewer Black respondents.",
    plain:
      "Fairness in clinical prediction is usually checked by comparing AUC across groups. A screening programme, though, ranks patients and flags as many as it has capacity for. On more than a million external records, federated training makes the subgroup AUC audit look better while the screening decision it is supposed to justify gets worse for Black respondents. The paper shows exactly why the two readings disagree.",
    flow: [
      { label: "Train five federated strategies", note: "against a composition-matched centralised control, ten seeds" },
      { label: "Validate externally", note: "BRFSS, 1,282,897 respondents, 819,294 with race recorded" },
      { label: "Audit two ways", note: "within-group AUC, and who is flagged at a fixed screening capacity" },
      { label: "Decompose pooled AUC", note: "within-group terms versus the cross-group terms a threshold acts on" },
    ],
    figures: [
      {
        title: "White-Black gap, centralised control to FedAvg",
        max: 0.04,
        note: "The AUC gap shrinks while the sensitivity gap at fixed capacity widens: the same model, judged two ways.",
        bars: [
          { label: "AUC gap, centralised", value: 0.0075, display: "0.0075" },
          { label: "AUC gap, FedAvg", value: 0.0005, display: "0.0005" },
          { label: "Sensitivity gap, centralised", value: 0.009, display: "0.009" },
          { label: "Sensitivity gap, FedAvg", value: 0.034, display: "0.034", accent: true },
        ],
      },
    ],
    paperFigures: [
      {
        file: "fig_auc_vs_tpr.png",
        caption:
          "The same federated model judged two ways against the composition-matched centralised control, over ten seeds: within-group AUC rises for Black, Hispanic and Asian respondents while sensitivity at 20% screening capacity falls.",
      },
    ],
    problem:
      "Does a subgroup AUC audit tell you what happens when a model is used at a fixed screening capacity?",
    approach:
      "Five federated strategies for diabetes risk prediction are compared with a composition-matched centralised control over ten seeds, with external validation on BRFSS (n = 1,282,897; 819,294 with race recorded). An exact decomposition of pooled AUC separates within-group ranking terms from the cross-group terms a shared threshold acts on.",
    findings:
      "FedAvg narrows the White-Black AUC gap from 0.0075 to 0.0005, yet under a race-blind top-q screening policy the White-Black sensitivity gap widens from 0.009 to 0.034, which is 542 fewer reference-positive Black respondents flagged per 100,000. The reversal holds at every capacity from 1% to 50%, for all five strategies.",
    matters:
      "A subgroup audit reads the within-group terms while a shared threshold depends on the cross-group terms, and here the two move in opposite directions. Subgroup AUC alone can report an equity improvement while missing the allocation effect on the group it is meant to protect.",
    results: [
      { value: "0.0075 → 0.0005", label: "White-Black AUC gap narrows" },
      { value: "0.009 → 0.034", label: "White-Black sensitivity gap widens at fixed capacity" },
      { value: "542", label: "fewer Black respondents flagged per 100,000" },
    ],
    links: [{ label: "Code and corrected results", href: "https://github.com/Rajveer-code/Federated-Diabetes" }],
    caveat:
      "The AUC gains are small in magnitude. An earlier version of this pipeline had implementation defects; the repository documents them and the findings they retired.",
  },

  // Source: arXiv 2604.19298 abstract (arXiv API, 2026-10-19). arXiv preprint (TRUTH.md 2026-10-19 block).
  {
    slug: "indiafinbench",
    order: 5,
    title: "IndiaFinBench: An Evaluation Benchmark for Large Language Model Performance on Indian Financial Regulatory Text",
    shortTitle: "IndiaFinBench",
    authors: "Rajveer Singh Pall",
    status: "arXiv preprint 2604.19298",
    statusKind: "preprint",
    year: "2026",
    themes: ["evaluation", "nlp-llm", "finance"],
    oneLiner:
      "A public benchmark of 406 expert-annotated questions on Indian financial regulation, with twelve LLMs evaluated zero-shot.",
    plain:
      "Financial NLP benchmarks are built almost entirely from Western sources such as SEC filings and US earnings reports. IndiaFinBench is written from regulation issued by SEBI and RBI, text those benchmarks do not cover, and it tests twelve LLMs on four kinds of question: interpreting a rule, doing the arithmetic it implies, spotting a contradiction, and placing a rule in time.",
    flow: [
      { label: "Build the benchmark", note: "406 question-answer pairs from 192 SEBI and RBI documents" },
      { label: "Four task types", note: "interpretation 174 · numerical 92 · contradiction 62 · temporal 78" },
      { label: "Validate the labels", note: "a model-based second pass and a 180-item human agreement study" },
      { label: "Evaluate twelve models", note: "zero-shot, with 10,000-resample bootstrap significance tests" },
    ],
    figures: [],
    problem: "How well do current LLMs handle Indian financial regulatory text, which existing financial benchmarks do not cover?",
    approach:
      "406 expert-annotated question-answer pairs drawn from 192 SEBI and RBI documents span regulatory interpretation (174), numerical reasoning (92), contradiction detection (62) and temporal reasoning (78). Annotation quality is checked by a model-based secondary pass and a 180-item human inter-annotator study over three rounds. Twelve models are evaluated zero-shot.",
    findings:
      "Accuracy ranges from 70.4% (Gemma 4 E4B) to 89.7% (Gemini 2.5 Flash), and every model beats a non-specialist human baseline of 69.0%. Numerical reasoning separates the models most, with a 35.9-point spread. Bootstrap testing with 10,000 resamples finds three statistically distinct performance tiers.",
    matters:
      "Regulatory text outside Western corpora is where a financial assistant would actually be deployed in India, and it now has a public test set with released model outputs.",
    results: [
      { value: "406", label: "expert-annotated regulatory questions" },
      { value: "70.4% to 89.7%", label: "zero-shot accuracy across twelve models" },
      { value: "35.9 pts", label: "spread on numerical reasoning, the most discriminative task" },
    ],
    links: [
      { label: "arXiv 2604.19298", href: "https://arxiv.org/abs/2604.19298" },
      { label: "Dataset", href: "https://huggingface.co/datasets/Rajveer-code/IndiaFinBench" },
      { label: "Live demo", href: "https://huggingface.co/spaces/Rajveer-code/IndiaFinBench" },
      { label: "Code", href: "https://github.com/Rajveer-code/IndiaFinBench" },
      { label: "Zenodo DOI", href: "https://doi.org/10.5281/zenodo.21739533" },
    ],
    caveat:
      "Human inter-annotator agreement is lower than the model-based check (kappa 0.645 against 0.918 on contradiction detection), and the human baseline is a single non-specialist reference point.",
  },

  // Source: application dossier §3 P9; IEEE Xplore page (date added 21 May 2026). Published.
  {
    slug: "diabetes-external-validation",
    order: 4,
    title:
      "Comprehensive Evaluation of Machine Learning for Type 2 Diabetes Risk Prediction: Large-Scale External Validation and Fairness Analysis",
    shortTitle: "Diabetes External Validation",
    authors: "Rajveer Singh Pall, Sameer Yadav, Siddharth Bhalerao, Sourabh Sahu, Ritu Ahluwalia, Bhaskar Awadhiya",
    status: "Published · IEEE Xplore (CIPHER-2026)",
    statusKind: "published",
    year: "2026",
    themes: ["healthcare", "fairness", "deployment"],
    oneLiner:
      "Internally validated diabetes models lose discrimination on 1.28M external records, and adults over 60 lose the most.",
    plain:
      "A disease-risk model that shines on its home dataset can still mislead in the real world. We trained a standard diabetes risk model the careful way, with strict cross-validation and tuned hyperparameters, and then did what most papers skip: tested it on 1.28 million people from a completely different national survey. Overall accuracy dropped about ten percent, and the drop was not shared equally. For people over 60 the model degrades far more than for the young, a fairness failure that the single headline number hides.",
    flow: [
      { label: "Develop carefully", note: "NHANES cohort (15,685) · nested cross-validation · Bayesian tuning" },
      { label: "Explain", note: "SHAP attribution over eight non-laboratory predictors" },
      { label: "Externally validate", note: "BRFSS, 1,285,783 records: different survey, different population" },
      { label: "Audit subgroups", note: "age, sex, BMI, with DeLong confidence intervals" },
      { label: "Report to standard", note: "TRIPOD-AI checklist" },
    ],
    figures: [
      {
        title: "AUC: where the model quietly fails",
        max: 1,
        note: "External validation costs about 10% overall; adults over 60 lose far more (gap 0.135, p < 0.001).",
        bars: [
          { label: "Internal (NHANES)", value: 0.794, display: "0.794" },
          { label: "External (BRFSS)", value: 0.717, display: "0.717" },
          { label: "External, age 18-39", value: 0.742, display: "0.742" },
          { label: "External, age 60+", value: 0.607, display: "0.607", accent: true },
        ],
      },
    ],
    problem:
      "Clinical risk models are usually reported with internal validation only. Do the numbers survive a different population, survey instrument, and label definition?",
    approach:
      "XGBoost and baselines developed on NHANES (n = 15,685) under strict nested cross-validation, then externally validated on BRFSS (n = 1,285,783) with DeLong CIs, calibration analysis, SHAP interpretability, and a subgroup fairness audit. TRIPOD-AI reporting.",
    findings:
      "External AUC drops from 0.794 (95% CI 0.788 to 0.800) to 0.717, a 9.7% relative decline. The elderly subgroup degrades far more than the young (AUC 0.607 vs 0.742, gap 0.135): aggregate accuracy hides an age-fairness failure. The Brier score is 0.123, with risk overestimated at high thresholds.",
    matters:
      "The foundation result of the research program: benchmark performance is not deployment performance, and the failure is structured, not random.",
    results: [
      { value: "0.794 → 0.717", label: "internal → external AUC (−9.7%)" },
      { value: "0.135", label: "age-group AUC gap (18-39 vs 60+)" },
      { value: "1,285,783", label: "external validation records" },
    ],
    links: [
      { label: "IEEE Xplore", href: "https://doi.org/10.1109/CIPHER70417.2026.11523789" },
      { label: "arXiv 2607.16253", href: "https://arxiv.org/abs/2607.16253" },
    ],
    caveat:
      "The model uses eight non-laboratory predictors. Diabetes is defined from laboratory measures, self-report and medication in NHANES, but from self-reported diagnosis in BRFSS.",
    citation:
      "Pall, R. S., Yadav, S., Bhalerao, S., Sahu, S., Ahluwalia, R., & Awadhiya, B. (2026). Comprehensive evaluation of machine learning for type 2 diabetes risk prediction: Large-scale external validation and fairness analysis. CIPHER-2026. IEEE. https://doi.org/10.1109/CIPHER70417.2026.11523789",
  },

  // Source: ddos_xdomain_paper/paper/manuscript.tex abstract (2026-08-22). In preparation; sole author (TRUTH.md 2026-10-19).
  {
    slug: "confidently-wrong",
    order: 3,
    title: "Confidently Wrong: Ranking Inversion in Cross-Network Denial-of-Service Detection",
    shortTitle: "Confidently Wrong",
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
          "How each testbed pair fails. Only one of twelve pairs sits in the threshold-limited region where recalibration can help; the rest lose their ranking.",
      },
    ],
    problem:
      "When a DoS detector moves to a new network, does it fail at the threshold or at the ranking, and which remedies can work?",
    approach:
      "Four model families are trained on four independently captured testbeds under a published common feature set, and every ordered pair of testbeds is evaluated over five seeds.",
    findings:
      "Transfer does not decay toward chance; it passes through chance. 108 of 240 run-level evaluations score below ROC-AUC 0.5, and the worst reaches 0.0697, where negating the score would give 0.9303. Eleven of twelve testbed pairs fail at the ranking rather than the threshold. Retraining on ten balanced labelled target flows reaches median macro-F1 0.7253, against 0.3919 without adaptation.",
    matters:
      "Cross-network evaluation has to separate ranking failure from threshold failure, because the two admit different fixes.",
    results: [
      { value: "108 / 240", label: "evaluations below ROC-AUC 0.5" },
      { value: "0.0697", label: "worst ROC-AUC (0.9303 if negated)" },
      { value: "11 / 12", label: "testbed pairs fail at the ranking" },
    ],
    links: [],
    absent: "The code stays private until the arXiv version is posted.",
  },

  // Source: leaderboard-orderings/manuscript/tmlr/main.tex abstract and macros.tex (2026-10-04). Submitted, DMLR #282, 16 Oct 2026 (TRUTH.md 2026-10-19).
  {
    slug: "scorer-partial-identification",
    order: 1,
    title: "Which Leaderboard Orderings Survive a Human Reader?",
    shortTitle: "Which Orderings Survive?",
    authors: "Rajveer Singh Pall",
    status: "Submitted · DMLR",
    statusKind: "submitted",
    year: "2026",
    themes: ["evaluation", "nlp-llm"],
    oneLiner:
      "A 400-item human audit certifies 174 of 351 pairwise orderings among 27 models under one stated assumption, and none without it.",
    plain:
      "A leaderboard score comes from two things: the model, and a verifier, the program that finds the answer in a response and decides whether it is right. Leaderboards name the model but not the verifier, and verifiers disagree. This work asks which rankings still hold when a person reads the responses instead.",
    flow: [
      { label: "Read every response three ways", note: "three verifiers, 35,748 published responses, 27 models" },
      { label: "Audit a sample by hand", note: "400 items read by a human" },
      { label: "Bound each pairwise gap", note: "one stated assumption, reported as a curve" },
      { label: "Certify orderings", note: "all 351 pairs at once, exact in finite samples" },
    ],
    figures: [
      {
        title: "Orderings certified, out of 351",
        max: 351,
        note: "Simultaneous over all 351 pairs. The reference tolerance was set after the audit’s labels existed; the curve between the two ends is the result.",
        bars: [
          { label: "Exact homogeneity (ε = 0)", value: 208, display: "208" },
          { label: "Reference tolerance (ε = 0.01)", value: 174, display: "174", accent: true },
          { label: "Without the pooling assumption", value: 0, display: "0" },
        ],
      },
      {
        title: "Where the three verifiers disagree",
        max: 1000,
        note: "1,159 of 35,748 responses.",
        bars: [
          { label: "A no-credit verifier found no answer to read", value: 891, display: "891", accent: true },
          { label: "Every verifier found an answer and they still disagree", value: 268, display: "268" },
        ],
      },
    ],
    problem:
      "Scores on benchmarks graded from generated text come from a verifier, and leaderboards report the model but not the verifier. Which orderings in a published ranking survive when a human reader decides what each response says?",
    approach:
      "On the archived MATH-Hard board of the Open LLM Leaderboard, three verifiers read all 35,748 published responses of 27 models. A human audit of 400 items bounds the accuracy gap between each pair of models under one stated assumption: where all three verifiers agree, the rate at which a reader overrules them differs across models by at most ε. Orderings are certified for all 351 pairs at once, exactly in finite samples, and the result is reported as a curve over ε rather than at one value.",
    findings:
      "The verifiers disagree on 1,159 responses, and on 891 of them a verifier that gave no credit had found no answer it could read. The audit certifies 174 of 351 orderings at ε = 0.01, 208 at ε = 0, and none without the assumption. When the leaderboard itself changed verifier in February 2025, 15.9% of the model pairs that both scores order strictly reversed (3,366 models, each compared on its own results file before and after, so on the same responses).",
    matters:
      "A published ranking should state the verifier that produced it and how many responses that verifier could not read.",
    results: [
      { value: "174 / 351", label: "orderings certified at the reference tolerance (ε = 0.01)" },
      { value: "1,159", label: "of 35,748 responses where the three verifiers disagree" },
      { value: "15.9%", label: "of strictly ordered model pairs reversed when the leaderboard changed verifier" },
    ],
    links: [
      { label: "Code", href: "https://github.com/Rajveer-code/leaderboard-orderings" },
      { label: "Results dataset", href: "https://huggingface.co/datasets/Rajveer-code/flipbudget-results" },
      { label: "Leaderboard", href: "https://huggingface.co/spaces/Rajveer-code/flipbudget-leaderboard" },
    ],
    caveat:
      "The reference tolerance ε = 0.01 is a judgement made after the audit’s labels existed, not a registered value, so the paper reports the whole curve. The audit covers 27 of the 3,751 models on the board.",
    absent: "The manuscript is not public yet; the code, data and results are.",
  },

  // Source: application dossier §3 P2. Under review (Journal of Housing Economics, TRUTH.md 2026-10-19); public SSRN version.
  {
    slug: "mortgage-disparities",
    order: 6,
    title: "Persistent Racial Disparities in U.S. Mortgage Approval: Evidence from 42 Million Applications, 2020-2024",
    shortTitle: "Mortgage Disparities",
    authors: "Rajveer Singh Pall",
    status: "Under review · Journal of Housing Economics",
    statusKind: "review",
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
      { label: "SSRN preprint", href: "https://ssrn.com/abstract=6334459" },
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
    text: "Diabetes risk models built on NHANES are tested on 1.28M BRFSS records. External AUC falls 9.7%, and adults over 60 lose the most. First evidence that the benchmark hides the failure; published in IEEE Xplore in May 2026.",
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
    text: "406 expert-annotated questions on SEBI and RBI regulation, released with code and model outputs. Twelve LLMs score 70.4% to 89.7% zero-shot, in three statistically distinct tiers.",
    slug: "indiafinbench",
  },
  {
    period: "Aug 2026",
    question: "When a detector fails on a new network, is the threshold or the ranking broken?",
    title: "Confidently wrong detectors",
    theme: "Network Security",
    text: "108 of 240 cross-network evaluations score below chance. Eleven of twelve testbed pairs fail at the ranking, where recalibration cannot help.",
    slug: "confidently-wrong",
  },
  {
    period: "Sep 2026",
    question: "Can a fairness metric improve while the decision it justifies gets worse?",
    title: "Higher AUC, fewer cases flagged",
    theme: "Fairness",
    text: "Federated screening narrows the White-Black AUC gap from 0.0075 to 0.0005 while the sensitivity gap at fixed capacity widens from 0.009 to 0.034. An exact decomposition shows why the two readings disagree.",
    slug: "subgroup-fairness-reversal",
  },
  {
    period: "Oct 2026",
    question: "Which leaderboard orderings survive when a person reads the responses?",
    title: "Which orderings survive a human reader?",
    theme: "Benchmark Evaluation",
    text: "On the archived MATH-Hard board, a 400-item human audit certifies 174 of 351 pairwise orderings among 27 models under one stated assumption, and none without it.",
    slug: "scorer-partial-identification",
  },
  {
    period: "Next",
    question: "Can evaluation report its own uncertainty by default?",
    title: "Evaluation as infrastructure",
    theme: "Future",
    text: "Verifier reporting, audit budgets and threshold-aware fairness checks that ship with the number, so a reported result carries the range the evidence supports.",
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
    kind: "Code · Results · Leaderboard",
    wide: true,
    text: "Code, human-audit data and results for certifying which orderings on the MATH-Hard board of the Open LLM Leaderboard survive a human reader.",
    links: [
      { label: "GitHub", href: "https://github.com/Rajveer-code/leaderboard-orderings" },
      { label: "Results", href: "https://huggingface.co/datasets/Rajveer-code/flipbudget-results" },
      { label: "Leaderboard", href: "https://huggingface.co/spaces/Rajveer-code/flipbudget-leaderboard" },
    ],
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
    name: "Federated-Diabetes",
    kind: "Code · Corrected results",
    text: "Ten-seed federated screening pipeline, with the defects found in an earlier version documented alongside the fixes.",
    links: [{ label: "GitHub", href: "https://github.com/Rajveer-code/Federated-Diabetes" }],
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
    wide: true,
    text: "The pipeline that regenerates the mortgage-disparity results from their result files.",
    links: [{ label: "GitHub", href: "https://github.com/Rajveer-code/hmda-racial-disparities" }],
  },
];

export const impact = [
  { value: "6", label: "papers: 1 published, 3 submitted or under review, 1 preprint" },
  { value: "351", label: "leaderboard orderings tested against a human audit" },
  { value: "42M", label: "mortgage applications analysed" },
  { value: "1.28M", label: "records in external clinical validation" },
  { value: "406", label: "expert-annotated benchmark questions" },
  { value: "3", label: "public datasets on Hugging Face" },
];

export const identity = {
  name: "Rajveer Singh Pall",
  role: "AI Researcher · Trustworthy Machine Learning",
  degree: "B.Tech, Computer Science and Business Systems",
  institution: "Gyan Ganga Institute of Technology and Sciences, Jabalpur, India",
  expected: "Expected 2027",
  goal: "Applying to MS programs in Computer Science and Machine Learning for Fall 2027",
  email: "rajveerpall04@gmail.com",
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
    date: "Oct 2026",
    text: "Submitted “Which Leaderboard Orderings Survive a Human Reader?” to DMLR.",
  },
  {
    date: "Sep 2026",
    text: "Submitted the subgroup fairness reversal paper (federated diabetes screening) to the ML4H 2026 Findings track.",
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
  "subgroup-fairness-reversal",
  "confidently-wrong",
  "indiafinbench",
].map((slug) => publications.find((p) => p.slug === slug)!);
