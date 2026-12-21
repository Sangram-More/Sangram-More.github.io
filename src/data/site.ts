// ---------------------------------------------------------------------------
// All of the website's content lives in this one file.
// Edit text, numbers and links here; the page layout reads from it.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Sangram More',
  role: 'Data Scientist & ML Engineer',
  location: 'Orlando, FL',
  tagline:
    'I turn messy, real-world data into models and tools that people can trust and act on: from predictive maintenance on a car assembly line to RAG systems and self-monitoring MLOps pipelines.',
  focus: ['Machine learning', 'MLOps', 'LLM & RAG systems'],
  email: 'sangrammoreus@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sangrammore',
  github: 'https://github.com/Sangram-More',
  resume: '/Sangram_More_Resume.pdf',
  // Leave empty to use the date the site was last built.
  lastUpdated: '',
};

export const now = [
  { label: 'Now', text: 'Technology Development Intern, Ecological Servants Project' },
  { label: 'Education', text: 'M.S. Data Science, CU Boulder (GPA 3.8)' },
  { label: 'Open to', text: 'Data Scientist, ML Engineer and AI Engineer roles' },
];

export const stats = [
  { value: '500K+', label: 'crime records made searchable in plain English with RAG' },
  { value: '92%', label: 'accuracy (84% recall) for a predictive maintenance prototype' },
  { value: '81%', label: 'numerical accuracy answering questions over SEC 10-K filings' },
  { value: '9.1%', label: 'MAPE for a forecasting pipeline that retrains itself on drift' },
];

// ---------------------------------------------------------------------------
// Projects. `category` decides which tab a project appears under.
// `featured: true` also shows it as a larger case study near the top.
// ---------------------------------------------------------------------------

export type CategoryId = 'ml' | 'ai';

export const categories: { id: CategoryId; name: string; blurb: string }[] = [
  {
    id: 'ml',
    name: 'Machine Learning & MLOps',
    blurb: 'Classical ML and data science, taken all the way to monitored, retrainable systems.',
  },
  {
    id: 'ai',
    name: 'Generative AI & NLP',
    blurb: 'LLMs, retrieval-augmented generation, multimodal search and language models.',
  },
];

export type Project = {
  slug: string;
  title: string;
  category: CategoryId;
  summary: string;
  metrics: { value: string; label: string }[];
  tech: string[];
  links: { label: string; url: string }[];
  featured?: boolean;
  video?: string;
  caseStudy?: { problem: string; built: string; result: string };
  note?: string;
};

export const projects: Project[] = [
  {
    slug: 'demand-forecasting',
    title: 'Self-Healing Demand Forecasting',
    category: 'ml',
    featured: true,
    video: '/videos/demand-forecasting-demo.mp4',
    summary:
      '7-day retail demand forecasts that monitor their own accuracy and drift, retrain automatically, and promote a new model only when it wins.',
    caseStudy: {
      problem:
        'Forecasts quietly go stale when demand shifts. A planner needs to know when that happens and get a better model without babysitting it.',
      built:
        'A rolling-origin backtest comparing LightGBM, XGBoost, Prophet and an LSTM through the same code the API serves; split-conformal 90% intervals; PSI drift and live-accuracy monitors that raise a retrain flag; champion/challenger promotion with shadow deployment in MLflow; FastAPI, Prometheus and Grafana in Docker Compose.',
      result:
        'LightGBM won at 9.1% MAPE. In the demo shock scenario, the accuracy alarm fired a week after the shock, and after retraining and promotion live MAPE recovered from about 16% to 12% within three weeks.',
    },
    metrics: [
      { value: '9.1%', label: 'MAPE (LightGBM champion)' },
      { value: '4', label: 'model families backtested' },
      { value: '48', label: 'unit + integration tests' },
    ],
    tech: ['LightGBM', 'Optuna', 'MLflow', 'FastAPI', 'Evidently / PSI', 'Prometheus', 'Grafana', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/demand-forecast-mlops' },
      { label: 'Live demo', url: 'https://demand-forecast-demo.onrender.com/ui/' },
    ],
    note: 'Runs on simulated retail data so the drift-and-recovery loop is reproducible.',
  },
  {
    slug: 'churn',
    title: 'KKBox Churn Prediction MLOps Platform',
    category: 'ml',
    featured: true,
    video: '/videos/churn-mlops-demo.mp4',
    summary:
      'Churn prediction for 970K music-streaming subscribers, with versioned data, a model registry, an API, drift monitoring and drift-triggered retraining, all running locally.',
    caseStudy: {
      problem:
        'A subscription business needs to know who is about to leave early enough to act, from a model it can keep healthy in production.',
      built:
        'Leak-free features in DuckDB, a 5-stage DVC pipeline, LightGBM with SHAP explanations, MLflow champion/challenger promotion, a FastAPI service, and Evidently + Prometheus + Grafana monitoring that triggers retraining.',
      result:
        'Found and fixed label leakage that had inflated ROC-AUC to 0.99. The honest model reaches ROC-AUC 0.80 and PR-AUC 0.42 on 97K held-out users, about 4.6 times the 9% churn base rate.',
    },
    metrics: [
      { value: '0.80', label: 'ROC-AUC on 97K test users' },
      { value: '0.42', label: 'PR-AUC vs 0.09 base rate' },
      { value: '970K', label: 'subscribers modeled' },
    ],
    tech: ['LightGBM', 'SHAP', 'DuckDB', 'DVC', 'MLflow', 'FastAPI', 'Evidently', 'Prometheus', 'Grafana', 'Docker'],
    links: [{ label: 'Code', url: 'https://github.com/Sangram-More/KKBox-WSDM-churn-prediction' }],
  },
  {
    slug: 'credit-risk',
    title: 'Credit Risk (Probability of Default) Model',
    category: 'ml',
    featured: true,
    video: '/videos/credit-risk-model.mp4',
    summary:
      'Estimates the probability that a LendingClub applicant will default, with calibration, risk grades, reason codes, drift monitoring and human-approved retraining.',
    caseStudy: {
      problem:
        'Lenders need default probabilities they can explain to applicants and regulators, not just a score that looks good on leaky data.',
      built:
        'A WoE scorecard and a LightGBM model trained by time, with no rate, grade or post-issue columns; calibrated PDs, grades and points; reason codes per applicant; monthly drift reports over 36 months; an MLflow registry with a challenger that a human must approve; and a Streamlit demo.',
      result:
        'LightGBM beats the scorecard on 2015 loans never used in training (AUC 0.686, Gini 0.372, KS 0.272), and its mean PD of 14.0% tracks the actual 14.9% default rate.',
    },
    metrics: [
      { value: '0.686', label: 'AUC on unseen 2015 loans' },
      { value: '0.372', label: 'Gini (vs 0.340 scorecard)' },
      { value: '36', label: 'months of drift monitoring' },
    ],
    tech: ['LightGBM', 'WoE scorecard', 'Optuna', 'MLflow', 'Streamlit', 'pytest', 'GitHub Actions'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/credit-risk-model' },
      { label: 'Live demo', url: 'https://credit-risk-sangram.streamlit.app/' },
    ],
  },
  {
    slug: 'finrag',
    title: 'FinRAG: Financial Documents Q&A',
    category: 'ai',
    featured: true,
    summary:
      'Benchmarks five RAG architectures for answering questions over SEC 10-K filings from Apple, Microsoft, Alphabet, Meta and NVIDIA.',
    caseStudy: {
      problem:
        'Analysts need exact numbers from dense 10-K filings, and a plain RAG pipeline often retrieves the wrong company or year and makes numbers up.',
      built:
        'Ingestion with 4 chunking strategies into Pinecone; Simple, Self-RAG, Self-RAG with query decomposition, Speculative and Multimodal RAG built in LangGraph; ticker-filtered retrieval; and an evaluation framework with 6 quality metrics on a 30-question golden dataset.',
      result:
        'Self-RAG with query decomposition reached 81% numerical accuracy, beat the baseline by 63% on answer relevance and cut the hallucination rate by 37%. Chunking choice turned out to matter about as much as architecture.',
    },
    metrics: [
      { value: '81%', label: 'numerical accuracy' },
      { value: '5', label: 'RAG architectures compared' },
      { value: '11,910', label: 'Pinecone-indexed chunks' },
    ],
    tech: ['LangGraph', 'LangChain', 'Pinecone', 'BGE embeddings', 'OpenAI', 'Groq', 'pdfplumber'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/Independent-Study---Financial-RAG-System-Evaluation' },
    ],
  },
  {
    slug: 'fed-rate',
    title: 'Federal Reserve Rate Prediction',
    category: 'ml',
    summary:
      'Forecasts the Fed funds rate and the direction of the next change from 70 years of FRED data, with time-series validation across 9 economic regimes.',
    metrics: [
      { value: '0.98', label: 'R² for the rate level (XGBoost)' },
      { value: '63.5%', label: 'on rate direction (+91% vs random)' },
      { value: '67', label: 'engineered features' },
    ],
    tech: ['XGBoost', 'scikit-learn', 'PCA', 'KMeans / DBSCAN', 'Apriori', 'Streamlit'],
    links: [
      { label: 'Website', url: 'https://sangram-more.github.io/ML-Project/' },
      { label: 'Code', url: 'https://github.com/Sangram-More/ML-Project' },
    ],
  },
  {
    slug: 'photo-memory',
    title: 'Photo Memory Finder',
    category: 'ai',
    summary:
      'Find photos by describing them. Multimodal embeddings plus OCR text, reranked by Gemini, served by serverless microservices on Google Cloud.',
    metrics: [
      { value: '45%', label: 'fewer false positives with reranking' },
      { value: '1408-dim', label: 'vision-language embeddings' },
      { value: '<1 s', label: 'search across photo archives' },
    ],
    tech: ['Vertex AI', 'Gemini 2.5', 'Pinecone', 'Cloud Run', 'Pub/Sub', 'Flask', 'Firebase'],
    links: [{ label: 'Code', url: 'https://github.com/Sangram-More/Photo-Memory-Finder' }],
    note: 'Team project with Rahul Shetty.',
  },
  {
    slug: 'nlc2cmd',
    title: 'NLC2CMD: Natural Language to Bash',
    category: 'ai',
    summary:
      'Fine-tuned CodeT5 to turn plain-English requests like "find all Python files changed this week" into working Bash commands.',
    metrics: [
      { value: '0.70', label: 'ROUGE-L on 2,070 examples' },
      { value: '+52%', label: 'ROUGE-2 over baseline' },
      { value: '10,347', label: 'NL-Bash training pairs' },
    ],
    tech: ['CodeT5', 'HuggingFace Transformers', 'PyTorch', 'Beam search'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/NLC2CMD-Natural-Language-to-Bash-Command-Generation' },
    ],
  },
  {
    slug: 'clickstream',
    title: 'Wikipedia Clickstream Network Analysis',
    category: 'ml',
    summary:
      'Models Wikipedia clickstream data as a graph to find the most important pages, topic communities and unusual browsing paths.',
    metrics: [],
    tech: ['Network analysis', 'Community detection', 'k-core decomposition', 'Python'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/clickstreamwiki.github.io' },
      { label: 'Website', url: 'https://sites.google.com/colorado.edu/clickstream/models-implemented' },
    ],
    note: 'Data Mining course project, CU Boulder.',
  },
  {
    slug: 'leukemia',
    title: 'Leukemia Type Detection with Ensemble CNNs',
    category: 'ai',
    summary:
      'Combines several pretrained CNNs in an ensemble to classify types of leukemia from cell images more reliably than a single model.',
    metrics: [],
    tech: ['Deep learning', 'Transfer learning', 'Ensemble learning', 'CNNs'],
    links: [{ label: 'Code', url: 'https://github.com/Sangram-More/DataScienceProjects' }],
  },
];

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export const experience = [
  {
    role: 'Technology Development Intern',
    company: 'Ecological Servants Project',
    period: 'Aug 2026 – Present',
    summary: 'Data engineering and research for a mission-driven nonprofit.',
    points: [
      'Built a Python/SQL ETL pipeline that loads 10k+ funder records into SQLite as one table the team can trust.',
      'Wrote 12 cleaning rules and 6 rules that set bad rows aside for review, so no record is silently dropped.',
      'Added 4 duplicate-detection rules that flag records instead of merging them, leaving the final call to the people who know the funders.',
      'Made reruns idempotent and every run roll back automatically if counts don’t reconcile; all 67 pytest tests pass.',
      'Built source-verified research datasets: 14 U.S.–Canada border wildfires (2020–2022) across 29 fields from NIFC, CIFFC and NPS, 30 vetted award opportunities (24 viable) and 7 expert speakers ranked on a 100-point framework.',
    ],
    tags: ['Python', 'SQL', 'SQLite', 'pytest', 'Data quality', 'Research'],
  },
  {
    role: 'AI Engineering Intern',
    company: 'Q2 Impact',
    period: 'Aug 2025 – Dec 2025',
    summary: 'GenAI and geospatial engineering for FIFA World Cup 2026 stadium security.',
    points: [
      'Engineered an end-to-end RAG system that lets analysts query 500K+ crime records in plain English, using vector embeddings and open-source LLMs.',
      'Built an interactive Streamlit geospatial dashboard with customizable multilayer crime heatmaps using PyDeck, OSMnx and folium.',
      'Delivered 16 venue risk profiles, one for each host stadium, in a consistent format planners could compare.',
      'Standardized 20,100+ migration incidents and 5 years of NIBRS crime data with 100% coordinate accuracy.',
      'Built Python ETL pipelines with Pandas, BeautifulSoup4 and PostgreSQL/PostGIS for geocoding and spatial joins.',
    ],
    tags: ['RAG', 'Open-source LLMs', 'Streamlit', 'PostGIS', 'PyDeck', 'ETL'],
  },
  {
    role: 'Data Scientist',
    company: 'Mercedes-Benz India',
    period: 'May 2023 – Jun 2024',
    summary: 'Industrial data and ML on the two biggest levers of plant output: flow and uptime.',
    points: [
      'Consolidated fragmented MES, ERP and quality inspection data into one analysis-ready dataset, ending manual reconciliation for cross-functional analytics.',
      'Analyzed 20 months of MES/SAP production-line data in Python (pandas, NumPy) and SQL to find throughput bottlenecks.',
      'Surfaced recommendations that targeted a 74% reduction in trim-line cycle time.',
      'Developed an XGBoost predictive maintenance prototype on sensor and historical breakdown data to forecast equipment failure risk.',
      'Reached 92% accuracy and 84% recall on the validation set and flagged 8 high-risk assets for proactive intervention.',
    ],
    tags: ['Python', 'SQL', 'XGBoost', 'SAP / MES', 'Manufacturing analytics'],
  },
];

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------

export const education = [
  {
    school: 'University of Colorado Boulder',
    degree: 'Master of Science, Data Science',
    period: 'Aug 2024 – May 2026',
    gpa: '3.8 / 4.0',
    coursework: [
      'Data Mining',
      'Statistics',
      'Machine Learning',
      'Natural Language Processing',
      'Datacenter Scale Computing',
      'Information Visualization',
      'Independent Study (FinRAG)',
    ],
  },
  {
    school: 'University of Pune',
    degree: 'Bachelor of Engineering, Computer Engineering',
    period: 'Aug 2019 – Apr 2023',
    gpa: '3.6 / 4.0',
    coursework: [
      'Database Management Systems',
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Neural Networks',
      'Object Oriented Programming',
    ],
  },
];

// ---------------------------------------------------------------------------
// Certifications. Add one object per certificate; the section and its menu
// link appear automatically once this list is not empty.
// Example:
// { name: 'AWS Certified Machine Learning – Specialty', issuer: 'Amazon Web Services',
//   date: 'Mar 2026', url: 'https://www.credly.com/badges/...' },
// ---------------------------------------------------------------------------

export const certifications: { name: string; issuer: string; date: string; url?: string }[] = [];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const skills = [
  {
    group: 'ML & Deep Learning',
    items: ['Python', 'SQL', 'scikit-learn', 'XGBoost', 'LightGBM', 'PyTorch', 'TensorFlow', 'Prophet', 'pandas', 'Power BI'],
  },
  {
    group: 'GenAI & LLMs',
    items: ['LangChain', 'LangGraph', 'HuggingFace Transformers', 'RAG', 'Pinecone', 'OpenAI', 'LangSmith', 'Claude Code'],
  },
  {
    group: 'MLOps & Cloud',
    items: ['AWS', 'GCP (Vertex AI, Cloud Run)', 'Docker', 'MLflow', 'DVC', 'FastAPI', 'GitHub Actions', 'Evidently', 'Prometheus / Grafana'],
  },
  {
    group: 'Business & Collaboration',
    items: [
      'Stakeholder requirements gathering',
      'Turning business problems into ML solutions',
      'Experiment design',
      'Presenting to non-technical audiences',
    ],
  },
];
