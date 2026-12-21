// ---------------------------------------------------------------------------
// All of the website's content lives in this one file.
// Edit text, numbers and links here; the page layout reads from it.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Sangram More',
  role: 'Data Scientist & ML Engineer',
  location: 'Orlando, FL',
  tagline:
    'I build machine learning and AI solutions that turn messy, real-world data into insights and decisions people can trust and act on.',
  photo: '/sangram-more.jpg',
  focus: ['Data science', 'Machine learning', 'Generative AI'],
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
  { label: 'Interested in', text: 'Any role that involves Data Science, Machine Learning or AI' },
];

// ---------------------------------------------------------------------------
// Projects. `category` decides which tab a project appears under.
// `featured: true` also shows it as a larger case study near the top.
// ---------------------------------------------------------------------------

export type CategoryId = 'ml' | 'ai';

export const categories: { id: CategoryId; name: string; blurb: string }[] = [
  {
    id: 'ml',
    name: 'Machine Learning',
    blurb:
      'Classical ML: framing the problem, feature engineering, model comparison, honest validation and explaining the results. Several are also packaged with MLOps tooling.',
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
    slug: 'credit-risk',
    title: 'Credit Risk (Probability of Default) Model',
    category: 'ml',
    featured: true,
    video: '/videos/credit-risk-model.mp4',
    summary:
      'Predicts the probability that a LendingClub applicant will default, comparing a classic WoE scorecard with a gradient-boosted model, and explains every score.',
    caseStudy: {
      problem:
        'Lenders need default probabilities that are accurate, well calibrated and explainable, not a score that only looks good because it learned from leaky columns.',
      built:
        'A Weight-of-Evidence logistic scorecard and a LightGBM model tuned with Optuna, trained on older loans and tested on later ones, with interest rate, grade and post-issue columns deliberately left out. Probabilities are calibrated and mapped to risk grades, points and per-applicant reason codes. Drift reports and a challenger model that a person must approve keep it maintainable.',
      result:
        'On 2015 loans never used in training, LightGBM beats the scorecard (AUC 0.686 vs 0.670, KS 0.272 vs 0.247), and its average predicted default rate of 14.0% tracks the actual 14.9%.',
    },
    metrics: [
      { value: '0.686', label: 'AUC on unseen 2015 loans' },
      { value: '0.372', label: 'Gini (vs 0.340 scorecard)' },
      { value: '14.0%', label: 'predicted vs 14.9% actual default' },
    ],
    tech: ['LightGBM', 'Logistic regression', 'WoE binning', 'Optuna', 'Calibration', 'Streamlit', 'MLflow'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/credit-risk-model' },
      { label: 'Live demo', url: 'https://credit-risk-sangram.streamlit.app/' },
    ],
  },
  {
    slug: 'churn',
    title: 'KKBox Customer Churn Prediction',
    category: 'ml',
    featured: true,
    video: '/videos/churn-mlops-demo.mp4',
    summary:
      'Predicts which of 970K music-streaming subscribers will cancel, and uses SHAP to explain what drives churn.',
    caseStudy: {
      problem:
        'A subscription business wants to reach customers before they leave. Only 9% of users churn, so the model has to find a small, costly group.',
      built:
        'Point-in-time features built in DuckDB from membership, transaction and listening logs; LightGBM compared with a logistic regression baseline; class imbalance handled with weighting and judged on PR-AUC; SHAP to explain drivers. The model is also served through FastAPI with MLflow, DVC and drift monitoring.',
      result:
        'I found and fixed label leakage that had inflated ROC-AUC to 0.99. The honest model reaches ROC-AUC 0.80 and PR-AUC 0.42 on 97K held-out users, about 4.6 times the 9% base rate.',
    },
    metrics: [
      { value: '0.80', label: 'ROC-AUC on 97K test users' },
      { value: '0.42', label: 'PR-AUC vs 0.09 base rate' },
      { value: '970K', label: 'subscribers modeled' },
    ],
    tech: ['LightGBM', 'Logistic regression', 'SHAP', 'DuckDB', 'pandas', 'MLflow', 'FastAPI'],
    links: [{ label: 'Code', url: 'https://github.com/Sangram-More/KKBox-WSDM-churn-prediction' }],
  },
  {
    slug: 'fed-rate',
    title: 'Federal Reserve Rate Prediction',
    category: 'ml',
    featured: true,
    summary:
      'Predicts the Fed funds rate and the direction of its next change from 70 years of FRED economic data, comparing 15+ supervised and unsupervised models.',
    caseStudy: {
      problem:
        'Rate decisions move mortgages, credit and markets. Can economic indicators predict the level of the rate and which way it moves next?',
      built:
        '67 features engineered from 8 economic series (lags, rolling stats, interactions); 8 regression and 7 classification models validated with time-series splits across 847 months and 9 economic regimes; PCA, clustering and association rules to check that the patterns make economic sense.',
      result:
        'XGBoost predicts the rate level with R² 0.98 and 0.44 pp RMSE; direction reaches 63.5% (+91% over random). PCA kept 95.7% of variance in 4 components, and association rules rediscovered the Taylor Rule.',
    },
    metrics: [
      { value: '0.98', label: 'R² for the rate level (XGBoost)' },
      { value: '63.5%', label: 'on rate direction (+91% vs random)' },
      { value: '67', label: 'engineered features' },
    ],
    tech: ['XGBoost', 'scikit-learn', 'Gradient boosting', 'PCA', 'KMeans / DBSCAN', 'Apriori', 'Streamlit'],
    links: [
      { label: 'Website', url: 'https://sangram-more.github.io/ML-Project/' },
      { label: 'Code', url: 'https://github.com/Sangram-More/ML-Project' },
    ],
  },
  {
    slug: 'demand-forecasting',
    title: 'Retail Demand Forecasting',
    category: 'ml',
    featured: true,
    video: '/videos/demand-forecasting-demo.mp4',
    summary:
      '7-day demand forecasts for 60 store-product series, comparing gradient boosting, Prophet and an LSTM, with calibrated prediction intervals.',
    caseStudy: {
      problem:
        'Planners need accurate short-term forecasts with honest uncertainty, and a model that keeps working when demand shifts.',
      built:
        'Level-relative lag, rolling and calendar features with a direct 7-day horizon to avoid leakage; LightGBM (tuned with Optuna), XGBoost, Prophet and an LSTM compared on an 8-origin rolling backtest; split-conformal 90% intervals. The champion is also deployed with drift monitoring and automatic retraining.',
      result:
        'LightGBM won at 9.1% MAPE, ahead of XGBoost (9.3%), Prophet (14.4%) and the LSTM (23.8%). Making the target scale-free cut backtest MAPE from 13.6% to 10.1% during development.',
    },
    metrics: [
      { value: '9.1%', label: 'MAPE (LightGBM)' },
      { value: '4', label: 'model families compared' },
      { value: '90%', label: 'conformal prediction intervals' },
    ],
    tech: ['LightGBM', 'XGBoost', 'Prophet', 'PyTorch LSTM', 'Optuna', 'Conformal prediction', 'MLflow'],
    links: [
      { label: 'Code', url: 'https://github.com/Sangram-More/demand-forecast-mlops' },
      { label: 'Live demo', url: 'https://demand-forecast-demo.onrender.com/ui/' },
    ],
    note: 'Uses simulated retail data so results are reproducible.',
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
    items: [
      'Python',
      'SQL',
      'scikit-learn',
      'XGBoost',
      'LightGBM',
      'PyTorch',
      'TensorFlow',
      'Prophet',
      'pandas',
      'Feature engineering',
      'Model evaluation',
      'Statistics',
      'Power BI',
    ],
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
