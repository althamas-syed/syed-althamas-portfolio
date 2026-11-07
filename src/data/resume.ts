export const PROFILE = {
  name: 'Syed Althamas',
  role: 'Data Analyst | MIS & Finance Reporting Analyst',
  location: 'Kurnool, Andhra Pradesh, India',
  phone: '+91 7207040700',
  email: 'althamassyed@gmail.com',
  linkedin: 'https://www.linkedin.com/in/syed-althamas',
  linkedinLabel: 'in/syed-althamas',
  github: 'https://github.com/althamas-syed',
  githubLabel: 'althamas-syed',
  website: 'https://syedalthamas.net',
  resumePdf: '/syed-althamas-resume.pdf',
  summary: [
    'MBA Finance and B.Com Computer Applications graduate with practical exposure through two remote data analytics internships and portfolio projects in SQL Server, Python, Power BI and Advanced Excel.',
    'My main retail profitability project covered 180K+ records across seven source tables and 50 stores; I compared 16 KPI definitions independently in Python and SQL to validate reporting accuracy.',
    'I also analyzed 5,000 cleaned customer-shopping records and validated 2,993 orders in RetailNova. Looking for an entry-level Data Analyst, MIS, Reporting or Finance Analytics role; open to Hyderabad, Bengaluru, Chennai and remote work, and available within 15 days.',
  ],
  languages: ['English (Professional)', 'Telugu (Native)', 'Hindi (Working)'],
}

export const STATS = [
  { count: 180, suffix: 'K+', decimals: 0, label: 'Retail records analyzed' },
  { count: 16, suffix: '/16', decimals: 0, label: 'KPI checks reconciled' },
  { count: 5000, suffix: '', decimals: 0, label: 'Shopping customers analyzed' },
  { count: 2, suffix: '', decimals: 0, label: 'Customer Power BI pages' },
]

export const COMPETENCIES = [
  'Data Analysis & Business Insights',
  'SQL Server & MySQL Reporting',
  'Data Cleaning & EDA',
  'Data Validation & KPI Reconciliation',
  'Power BI, DAX & Power Query',
  'Excel MIS & Reporting',
  'Customer Behaviour Analysis',
  'Retail Profitability & Margin Analysis',
  'Refund & Vendor Exception Review',
  'Finance Reporting',
]

export const WHAT_I_DO = [
  { n: '01', title: 'Data Cleaning & Validation', desc: 'Use Python, Pandas and SQL to investigate missing values, duplicate identifiers, unmatched product mappings and date anomalies before reporting.' },
  { n: '02', title: 'Power BI Reporting', desc: 'Build and validate KPI measures, data relationships, slicers and analytical dashboards; completed two customer behaviour report pages and designed additional retail reporting.' },
  { n: '03', title: 'SQL Analysis & Reconciliation', desc: 'Write joins, CTEs and window functions to analyze business performance, reconcile KPIs across Python and SQL, and prepare repeatable review outputs.' },
  { n: '04', title: 'Finance & Customer Insights', desc: 'Investigate known-cost gross contribution, refunds, vendor delays, customer spend and product performance. Use GenAI tools for assisted drafting, with manual verification.' },
]

export const EXPERIENCE = [
  {
    role: 'Data Analyst Intern',
    org: 'Analytics Space LLP (Remote)',
    period: 'Apr–May 2026',
    points: [
      'Applied Excel, SQL and Power BI to analyze sales and customer activity.',
      'Prepared KPI summaries, SQL reporting outputs and customer-segmentation analysis.',
    ],
  },
  {
    role: 'Data Analyst Intern',
    org: 'Intellectra AI Solutions Pvt. Ltd. (Remote)',
    period: 'May 2026',
    points: [
      'Reviewed retail data with Pandas and SQL Server for duplicate keys, mapping inconsistencies and refund/date exceptions.',
      'Prepared data-validation outputs and profitability-related business findings.',
    ],
  },
]

export const SKILL_CATS = [
  { title: 'SQL & Databases', icon: '⌘', items: ['SQL Server, MySQL, T-SQL', 'Joins, CTEs, Window Functions', 'Subqueries, Aggregations', 'KPI Validation'] },
  { title: 'Python & Analysis', icon: '◧', items: ['Python, Pandas, NumPy', 'Jupyter Notebook, VS Code', 'Data Cleaning & EDA', 'Customer & Financial Analysis'] },
  { title: 'Power BI & Visualization', icon: '≋', items: ['Power BI, Power Query, DAX', 'Relationships & Data Modeling', 'KPI Cards & Slicers', 'Dashboard Validation'] },
  { title: 'Excel, AI & Reporting', icon: 'σ', items: ['PivotTables, XLOOKUP, SUMIFS', 'MIS, Reconciliation, Reporting', 'ChatGPT, Claude, Gemini, Lovable', 'n8n / Make.com: Familiarity'] },
]

export const SKILL_BARS = [
  { name: 'SQL / T-SQL', w: 85, level: 'Project experience' },
  { name: 'Python / Pandas', w: 82, level: 'Project experience' },
  { name: 'Power BI / DAX', w: 80, level: 'Project experience' },
  { name: 'Advanced Excel', w: 84, level: 'Hands-on' },
  { name: 'Data Validation', w: 88, level: 'Project experience' },
  { name: 'Financial Reporting', w: 82, level: 'Project experience' },
]

export const PROJECTS = [
  {
    title: 'Retail Chain Profitability & Refund Analysis',
    tools: ['Python', 'SQL Server', 'Power BI', 'Excel'],
    desc: 'Analyzed 180K+ records across seven retail source tables and 50 stores, investigating pricing, profitability, matched refunds, stockouts and vendor delivery. Reconciled 16/16 KPI definitions between Python and SQL and completed 20 business SQL analyses. Produced prioritized review outputs; approved refunds are not automatically fraudulent or profit lost. GenAI-assisted insight drafts were explored, but no chatbot or autonomous agent is presented as deployed.',
    metrics: [
      { value: '180K+', label: 'Retail records reviewed' },
      { value: '16/16', label: 'KPIs reconciled' },
      { value: '20', label: 'SQL analyses' },
    ],
    bars: [88, 62, 74, 91, 57, 83, 69, 95],
    tag: 'Profitability · Refund review · 50 stores',
  },
  {
    title: 'Customer Behaviour Analysis',
    tools: ['Python', 'SQL Server', 'Power BI'],
    desc: 'Cleaned 5,050 source rows into 5,000 customer records, analyzed 30 shopping items and customer segments, wrote 12 SQL business analyses, and built two Power BI report pages. Reported USD 994.18K in cleaned and imputed purchase value (not independently verified collected revenue), with USD 198.84 average spend per customer.',
    metrics: [
      { value: '5,000', label: 'Customer records analyzed' },
      { value: '$994.18K', label: 'Cleaned/imputed spend' },
      { value: '2', label: 'Power BI pages' },
    ],
    bars: [78, 85, 60, 92, 68, 78, 88, 64],
    tag: 'Customer segments · 30 items · 12 SQL analyses',
  },
  {
    title: 'RetailNova Performance & Behavioral Analytics',
    tools: ['Python', 'SQL Server', 'Power BI Design'],
    desc: 'Cleaned and linked five retail tables; validated 2,993 orders while documenting conflicting IDs, invalid dates and store-mapping exceptions. Reconciled approximately USD 816,994 sales and USD 243,574 gross contribution, giving 29.81% gross margin before operating costs. Prepared SQL analysis and a five-page Power BI reporting design; not presented as a fully verified deployed dashboard.',
    metrics: [
      { value: '2,993', label: 'Validated orders' },
      { value: '$816,994', label: 'Sales analyzed' },
      { value: '29.81%', label: 'Gross margin' },
    ],
    bars: [72, 85, 60, 92, 68, 78, 88, 64],
    tag: 'Data quality · Five tables · Reporting design',
  },
]

export const EDU = [
  {
    degree: 'MBA — Finance · CGPA 8.11',
    school: 'Santhiram Engineering College, Nandyal (JNTU Anantapur)',
    period: '2023 – 2025',
  },
  {
    degree: 'B.Com — Computer Applications',
    school: 'Rayalaseema University, Kurnool',
    period: '2020 – 2023',
  },
]

export const CERTS = [
  { group: 'Certifications', badge: '01', items: [
    'SQL (Intermediate) — HackerRank',
    'Intermediate Python — DataCamp',
    'Data Analytics with Generative AI — ExcellenC',
    'Data Analyst Skill Certification — OneRoadmap',
    'Deloitte Data Analytics Job Simulation — Forage',
  ] },
  { group: 'Core Stack', badge: '02', items: [
    'SQL — SQL Server, MySQL, T-SQL',
    'Power BI — DAX, Power Query, Data Modeling',
    'Python — Pandas, NumPy, Jupyter',
    'Advanced Excel; AI tools for assisted drafting',
  ] },
]

export const CONTACT_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/syed-althamas', sub: 'in/syed-althamas' },
  { label: 'GitHub', href: 'https://github.com/althamas-syed', sub: 'althamas-syed' },
  { label: 'Website', href: 'https://syedalthamas.net', sub: 'syedalthamas.net' },
]
