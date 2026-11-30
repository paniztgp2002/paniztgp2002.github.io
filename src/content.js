// All site text lives here. Edit this file to update the portfolio; no layout code needs to change.

export const profile = {
  name: 'Paniz Taghipour',
  title: 'Applied AI / ML Engineer',
  location: "St. John's, NL",
  tagline:
    'I take machine learning from notebook to working system: clean messy real-world data, build and evaluate models, and ship them as APIs and automated pipelines.',
  email: 'paniztgp2002@gmail.com',
  github: 'https://github.com/paniztgp2002',
  linkedin: 'https://www.linkedin.com/in/paniz-taghipour',
}

export const highlights = [
  { value: 'MSc', label: 'Computer Science, Memorial University' },
  { value: '1.5+ yrs', label: 'Industry ML and data engineering' },
  { value: '91.6%', label: 'Accuracy of my deployed triage API' },
]

export const projects = [
  {
    featured: true,
    name: 'Support Ticket Triage',
    tag: 'LLM + ML API · deployed',
    problem:
      'Startup support teams spend hours reading tickets, deciding who owns them and looking up the same help articles.',
    built:
      'A FastAPI service that classifies messages into 77 intents, routes them to a team with a priority, retrieves help-centre articles and drafts a grounded reply with an LLM. Low-confidence and sensitive tickets go to a human.',
    results: [
      '91.6% accuracy on 3,079 held-out queries at ~1.4 ms per query on CPU',
      'Auto-handles 95% of tickets at 93.7% accuracy; a configurable threshold trades coverage for accuracy',
      'Correct help article ranked first for all 32 hand-labelled evaluation questions',
    ],
    next: 'Merge near-duplicate intents, embedding search, retrain on agent corrections.',
    stack: ['Python', 'scikit-learn', 'FastAPI', 'LLM API', 'RAG', 'Docker', 'GitHub Actions', 'Render'],
    links: [
      { label: 'Live demo', href: 'https://support-ticket-triage-350p.onrender.com' },
      { label: 'Code', href: 'https://github.com/paniztgp2002/support-ticket-triage' },
    ],
  },
  {
    name: 'Interpretable ML Benchmark',
    tag: 'MSc research',
    problem:
      'High-dimensional, sparse tabular data where teams need models that are both accurate and explainable, not black boxes.',
    built:
      'A reproducible benchmarking framework comparing Neural Additive Models with Random Forests across four data representations, measuring both predictive performance and interpretability.',
    results: [
      'Systematic comparison of how data representation affects accuracy and interpretability',
      'Automated experiment runs on HPC clusters with SLURM',
    ],
    next: 'Package the best pipeline as a reusable library.',
    stack: ['Python', 'PyTorch', 'scikit-learn', 'R', 'SLURM'],
    links: [],
  },
  {
    name: 'Automated Data Processing Pipeline',
    tag: 'Industry · NuclIQ Biologics',
    problem:
      'Raw experimental data arrived in batches and was processed by hand, which was slow and hard to reproduce.',
    built:
      'Containerized, end-to-end pipelines that take raw data to analysis-ready tables and reports, running on multiple HPC clusters, with batch comparison and quality diagnostics.',
    results: [
      'Reproducible runs from a single job submission',
      'Portable across clusters with Docker and Singularity containers',
    ],
    next: '',
    stack: ['Nextflow', 'Docker', 'Singularity', 'SLURM', 'Python', 'R'],
    links: [],
  },
  {
    name: 'Research Data Management Platform',
    tag: 'Industry · Atlantic Cancer Research Institute',
    problem:
      'A research consortium needs one reliable system to track samples and data across sites.',
    built:
      'Feature development and data coordination on a Django web platform with a PostgreSQL backend, working from user change requests through pull requests and review.',
    results: ['Shipping change requests from stakeholders into the production platform'],
    next: '',
    stack: ['Django', 'PostgreSQL', 'Python', 'Git'],
    links: [],
  },
]

export const experience = [
  {
    role: 'Software Developer & Data Coordinator',
    org: 'Atlantic Cancer Research Institute',
    period: 'Nov 2026 to present',
    points: ['Develop features for a research data management web platform (Django, PostgreSQL).'],
  },
  {
    role: 'Machine Learning & Data Pipeline Developer',
    org: 'NuclIQ Biologics, St. John\'s',
    period: '2025 to Oct 2026',
    points: [
      'Built and maintained automated, containerized data pipelines on HPC clusters.',
      'Built ML classification models and diagnostics on real, messy datasets.',
      'Mitacs Business Strategy Internship (6 months).',
    ],
  },
  {
    role: 'MSc Computer Science',
    org: 'Memorial University of Newfoundland',
    period: 'Graduated Oct 2026',
    points: ['Thesis on interpretable machine learning for high-dimensional data.'],
  },
]

export const skills = [
  { group: 'ML & AI', items: ['PyTorch', 'scikit-learn', 'LLM APIs', 'RAG', 'Model evaluation', 'Interpretable ML'] },
  { group: 'Engineering', items: ['Python', 'FastAPI', 'Django', 'SQL / PostgreSQL', 'REST APIs', 'Git'] },
  { group: 'Deploy & Data', items: ['Docker', 'Singularity', 'GitHub Actions', 'Nextflow', 'SLURM / HPC', 'pandas'] },
]
