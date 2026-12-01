// All site text lives here. Edit this file to update the portfolio; no layout code needs to change.

export const profile = {
  name: 'Paniz Taghipour',
  title: 'Applied AI / ML Engineer',
  location: "St. John's, NL",
  eyebrow: 'Applied AI · Machine Learning · Data Engineering',
  headline: 'Building AI systems that leave the notebook and run in the real world.',
  intro:
    "I'm Paniz Taghipour, a Computer Science MSc graduate from Memorial University of Newfoundland. I clean messy real-world data, build and evaluate models, and ship them as APIs and automated pipelines.",
  email: 'paniztgp2002@gmail.com',
  github: 'https://github.com/paniztgp2002',
  linkedin: 'https://www.linkedin.com/in/paniz-taghipour',
  demo: 'https://support-ticket-triage-350p.onrender.com',
  photo: './profile.jpg',
}

export const about = [
  'I have an MSc in Computer Science from Memorial University of Newfoundland and over a year and a half of industry experience building data pipelines and software that other people rely on.',
  'My work covers the whole path from raw data to a working system: cleaning and structuring real-world datasets, training and evaluating models, and deploying them as APIs and automated, containerized pipelines. I care about models that are not only accurate, but also explainable, measurable and useful to the team using them.',
]

export const highlights = [
  { value: 'MSc', label: 'Computer Science, Memorial University' },
  { value: '1.5+ yrs', label: 'Industry ML and data engineering' },
  { value: '3 live', label: 'Deployed AI apps you can try' },
]

export const projects = [
  {
    featured: true,
    name: 'Support Ticket Triage',
    tag: 'Live',
    description:
      'An API that reads a customer support message, classifies it into one of 77 intents, routes it to the right team with a priority, and drafts a reply grounded in help-centre articles. An agent mode lets an LLM decide which tools to call (classify, search the help centre, escalate to a human) and shows each step it took.',
    results: [
      '91.6% accuracy on 3,079 held-out queries at about 4 ms per request',
      'Auto-handles 95% of tickets at 93.7% accuracy, with a configurable confidence threshold',
      'Correct help article ranked first for all 32 hand-labelled evaluation questions',
      'Fine-tuned DistilBERT for comparison: only 0.35 points more accurate but 6.6x slower on CPU and 11x larger, so the lighter model stays in production',
    ],
    images: ['./projects/support-ticket-triage-demo.png', './projects/support-ticket-triage-agent.png'],
    stack: ['Python', 'scikit-learn', 'FastAPI', 'Claude API', 'AI agents', 'Tool use', 'RAG', 'Docker', 'GitHub Actions', 'Render'],
    links: [
      { label: 'Live demo', href: 'https://support-ticket-triage-350p.onrender.com' },
      { label: 'Source code', href: 'https://github.com/paniztgp2002/support-ticket-triage' },
    ],
  },
  {
    featured: true,
    name: 'Surface Defect Inspection',
    tag: 'Live',
    description:
      'Computer vision for a visual inspection line: classifies magnetic tile photos into 5 defect types or defect-free, and only lets a tile pass without a person when the model is very sure it is defect-free.',
    results: [
      'Split train and test by tile so the same tile never appears in both, giving a realistic accuracy estimate',
      'Fine-tuned MobileNetV3 reached 86.7% accuracy (vs 79.6% for HOG features) and was 4.4x faster than ResNet18 on CPU',
      'At a 97% pass threshold, 93.8% of defective tiles are caught; served with ONNX Runtime, no PyTorch on the server',
    ],
    images: ['./projects/surface-defect-inspection-demo.png'],
    stack: ['PyTorch', 'torchvision', 'Transfer learning', 'ONNX Runtime', 'FastAPI', 'Docker', 'GitHub Actions', 'Render'],
    links: [
      { label: 'Live demo', href: 'https://surface-defect-inspection.onrender.com' },
      { label: 'Source code', href: 'https://github.com/paniztgp2002/surface-defect-inspection' },
    ],
  },
  {
    featured: true,
    name: 'Well Production Estimator',
    tag: 'Live',
    description:
      'A virtual flow meter on real Equinor Volve field data: estimates how much oil a well produced each day from its sensors and its latest well test, so operators don\'t need a meter on every well every day.',
    results: [
      'Cleaned 15,634 raw rows of real sensor data, including 1,921 days where dead gauges reported 0 instead of missing',
      'Showed that a sensor-only model fails as the field declines (R² of -0.98 on later years), which a random split would have hidden',
      'Anchoring the model to the latest well test cut validation error by 12%; on the final test years it tied the baseline, reported as is',
    ],
    images: ['./projects/well-production-estimator-demo.png'],
    stack: ['Python', 'scikit-learn', 'pandas', 'Time-series validation', 'FastAPI', 'Docker', 'GitHub Actions', 'Render'],
    links: [
      { label: 'Live demo', href: 'https://well-production-estimator.onrender.com' },
      { label: 'Source code', href: 'https://github.com/paniztgp2002/well-production-estimator' },
    ],
  },
  {
    name: 'Interpretable ML Benchmark',
    tag: 'Research',
    description:
      'A reproducible benchmarking framework comparing Neural Additive Models with Random Forests across four data representations on high-dimensional tabular data, measuring both predictive performance and interpretability.',
    stack: ['Python', 'PyTorch', 'scikit-learn', 'R', 'SLURM'],
    links: [],
  },
  {
    name: 'Automated Data Processing Pipeline',
    tag: 'Industry',
    description:
      'Containerized, end-to-end pipelines at NuclIQ Biologics that take raw experimental data to analysis-ready tables and reports, with batch comparison and quality diagnostics, running reproducibly across multiple HPC clusters.',
    stack: ['Nextflow', 'Docker', 'Singularity', 'SLURM', 'Python', 'R'],
    links: [],
  },
  {
    name: 'Research Data Management Platform',
    tag: 'Industry',
    description:
      'Feature development and data coordination at the Atlantic Cancer Research Institute on a Django web platform with a PostgreSQL backend, delivering stakeholder change requests through pull requests and review.',
    stack: ['Django', 'PostgreSQL', 'Python', 'Git'],
    links: [],
  },
]

export const skills = [
  { group: 'Programming Languages', items: ['Python', 'R', 'SQL', 'Java', 'JavaScript', 'C / C++'] },
  { group: 'ML & AI', items: ['PyTorch', 'scikit-learn', 'Hugging Face Transformers', 'Computer vision', 'Regression', 'LLM APIs', 'AI agents', 'RAG', 'Model evaluation', 'Interpretable ML'] },
  { group: 'Backend & APIs', items: ['FastAPI', 'Django', 'REST APIs', 'PostgreSQL'] },
  { group: 'Deployment & DevOps', items: ['Docker', 'Singularity', 'ONNX Runtime', 'GitHub Actions', 'CI/CD', 'Linux', 'Git'] },
  { group: 'Data & Pipelines', items: ['pandas', 'NumPy', 'Nextflow', 'SLURM / HPC'] },
]

export const experience = [
  {
    role: 'Software Developer & Data Coordinator',
    org: 'Atlantic Cancer Research Institute',
    period: 'Nov 2026 to present',
    points: ['Develop features for a research data management web platform (Django, PostgreSQL).'],
  },
  {
    role: 'Research Software Developer',
    org: "NuclIQ Biologics, St. John's, NL",
    period: 'Jun 2025 to Oct 2026',
    points: [
      'Built and maintained automated, containerized data pipelines on HPC clusters.',
      'Wrote the Mitacs research proposal and benchmarked third-party classification tools against ground-truth data on precision and recall.',
      'Wrote Python scripts to summarise and interpret results for the team.',
      'Mitacs Business Strategy Internship (6 months).',
    ],
  },
]

export const education = [
  {
    degree: 'Master of Science, Computer Science',
    school: "Memorial University of Newfoundland, St. John's, NL",
    period: 'Graduated Oct 2026',
    details: [
      'Thesis on how data representation and model choice affect classification of high-dimensional data, comparing interpretable neural models with Random Forests.',
    ],
  },
]

// Images are optional: put certificate photos in public/awards/ with these names, or leave them out.
export const awards = [
  {
    title: 'Best Computer Science Poster (Graduate or Undergraduate)',
    org: 'Scientific Endeavours in Academia (SEA 2026), Faculty of Science, Memorial University of Newfoundland',
    period: 'May 2026',
    description: 'Awarded Best Computer Science Poster at the Faculty of Science Interdisciplinary Conference.',
    image: './awards/best-computer-science-poster.jpg',
    imagePosition: 'center 30%',
  },
  {
    title: 'Best Flash Talk Award',
    org: 'CBHC 2026, national conference on computational biology and data science, MaRS Centre, Toronto',
    period: 'May 2026',
    description: 'Received the Exceptional Flash Talk Award for presenting my research in a short talk.',
    image: './awards/exceptional-flash-talk-award.jpg',
    imagePosition: 'center 15%',
  },
]
