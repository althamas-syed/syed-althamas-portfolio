export const PROFILE = {
  name: 'Syed Althamas',
  role: 'Data Analyst | MIS & Finance Reporting Analyst',
  location: 'Kurnool, Andhra Pradesh, India',
  phone: '+91 7207040700',
  email: 'althamassyed@gmail.com',
  linkedin: 'https://www.linkedin.com/in/syedalthamas',
  linkedinLabel: 'in/syedalthamas',
  github: 'https://github.com/althamas-syed',
  githubLabel: 'althamas-syed',
  website: 'https://syedalthamas.me',
  resumePdf: '/syed-althamas-resume.pdf',
  summary: [
    'MBA Finance and B.Com Computer Applications graduate with practical exposure through two remote data analytics internships and portfolio projects in SQL Server, Python, Power BI and Advanced Excel.',
    'My main retail profitability project covered 183,979 source rows across seven linked tables; I cross-checked business KPIs between Python and SQL Server for reporting accuracy. I have also built and deployed two live Streamlit apps: an NSE equity valuation engine and an Indian Railways delay analytics agent.',
    'I also analyzed 5,000 cleaned customer-shopping records and validated 2,993 orders in RetailNova. Looking for an entry-level Data Analyst, MIS, Reporting or Finance Analytics role; open to Hyderabad, Bengaluru, Chennai and remote work, and available within 15 days.',
  ],
  languages: ['English (Professional)', 'Telugu (Native)', 'Hindi (Working)'],
}

export const STATS: { count: number; suffix: string; prefix?: string; decimals: number; label: string }[] = [
  { count: 183979, suffix: '', decimals: 0, label: 'Retail source rows analyzed' },
  { count: 20, suffix: '', decimals: 0, label: 'Retail SQL business queries' },
  { count: 5000, suffix: '', decimals: 0, label: 'Shopping customers analyzed' },
  { count: 2, suffix: '', decimals: 0, label: 'Live Streamlit apps' },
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
    title: 'Retail Chain Profit Leakage & Demand Optimization',
    tools: ['Python', 'SQL Server', 'Power BI', 'Excel'],
    desc: 'Analyzed 183,979 source rows across seven linked retail tables, including 81,600 sales rows; cleaned 78,647 valid sales records and analyzed 73,113 delivered sales lines (7.04% cancellation line rate). Reviewed 1,207 approved, uniquely matched refunds worth INR 4.07 lakh and flagged 20,038 below-cost delivered lines for financial review, using 20 SQL business queries. Cross-checked business KPIs between Python and SQL Server. Refunds are for review, not automatically fraud or lost profit.',
    metrics: [
      { value: '183,979', label: 'Source rows' },
      { value: '1,207', label: 'Refunds reviewed' },
      { value: '20', label: 'SQL queries' },
    ],
    bars: [88, 62, 74, 91, 57, 83, 69, 95],
    tag: 'Profitability · Refund review · 7 tables',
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
    desc: 'Cleaned and linked five retail tables; validated 3,060 raw sales rows down to 2,993 clean orders using 15 SQL queries and Excel models, quarantining duplicates, conflicting records and invalid dates. Reconciled approximately USD 816,994 sales and USD 243,574 gross contribution, giving 29.81% gross margin before operating costs. Designed a five-page Power BI reporting layout (RFM segmentation, cohort retention, store MIS); not presented as a fully verified deployed dashboard.',
    metrics: [
      { value: '2,993', label: 'Validated orders' },
      { value: '$816,994', label: 'Sales analyzed' },
      { value: '29.81%', label: 'Gross margin' },
    ],
    bars: [72, 85, 60, 92, 68, 78, 88, 64],
    tag: 'Data quality · Five tables · Reporting design',
  },
  {
    title: 'AI Equity Research & Valuation Engine (NSE)',
    tools: ['Python', 'yfinance', 'Streamlit', 'Gemini API', 'OpenPyXL'],
    desc: 'Built and deployed a live valuation app that pulls 4-year NSE financials via API to compute ROE, ROCE, margins, CAPM-based WACC and a 5-year FCF DCF with interactive sliders, a 5x5 sensitivity matrix and one-click .xlsx export. Uses the Gemini API with date-grounded prompting to write 1-page equity research memos comparing intrinsic value to live prices.',
    metrics: [
      { value: '4-yr', label: 'NSE financials' },
      { value: '5x5', label: 'Sensitivity matrix' },
      { value: 'Live', label: 'Streamlit app' },
    ],
    bars: [60, 72, 80, 66, 90, 74, 84, 70],
    tag: 'DCF · WACC · Gemini memos',
    links: [
      { label: 'Live app', href: 'https://ai-equity-valuation.streamlit.app' },
      { label: 'GitHub', href: 'https://github.com/althamas-syed/ai-equity-valuation' },
    ],
  },
  {
    title: 'Indian Railways Delay Analytics Agent',
    tools: ['Python', 'Streamlit', 'SQLite', 'SQL Server', 'Gemini Function Calling'],
    desc: 'Built and deployed a conversational analytics agent that combines live train tracking and seat availability REST APIs with a historical delay database (SQLite / SQL Server). Gemini Function Calling routes natural-language questions into API calls and SQL lookups, showing real-time status and historical delay trends in a mobile-ready Streamlit app.',
    metrics: [
      { value: 'Live', label: 'Train tracking' },
      { value: 'SQL', label: 'Delay history' },
      { value: 'Live', label: 'Streamlit app' },
    ],
    bars: [70, 58, 82, 64, 88, 72, 78, 92],
    tag: 'REST APIs · Function calling · Delays',
    links: [
      { label: 'Live app', href: 'https://indian-railways-delay-agent.streamlit.app' },
      { label: 'GitHub', href: 'https://github.com/althamas-syed/indian-railways-delay-agent' },
    ],
  },
]

export const EDU = [
  {
    degree: 'MBA — Finance',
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
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/syedalthamas', sub: 'in/syedalthamas' },
  { label: 'GitHub', href: 'https://github.com/althamas-syed', sub: 'althamas-syed' },
  { label: 'Website', href: 'https://syedalthamas.me', sub: 'syedalthamas.me' },
]
