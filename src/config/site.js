/**
 * SITE CONFIGURATION
 * ------------------
 * Personal details, links, and skills shown on the homepage.
 * Edit freely — nothing here affects the GitHub API integration.
 */

export const site = {
  name: 'Max Karltun',
  githubUsername: 'MaxKarltun',
  // Portrait shown in the hero and nav. File lives in /public. Set to '' to hide.
  photo: 'max-karltun.jpg',
  headline: 'Data Engineering & Business Intelligence',
  tagline:
    'I design data warehouses, build SQL and Python pipelines, and turn raw operational data into trusted dashboards and decisions.',
  bio:
    'Hands-on with dimensional modeling (Kimball), SQL development, Python ETL, data quality tooling, and analytics dashboards. I also bring a full-stack background — React, Node, REST and GraphQL APIs — so I can own a data product end to end, from ingestion to the UI.',
  bioExtra:
    'My foundation runs deeper than the data layer. I started in IT and networking — the cables, servers (Application and Transport layers, TCP/IP), and protocols everything else depends on — then grew into software engineering across both the front end and the back end. That full-stack range means I don\u2019t hand problems off at the boundary: I can trace an issue from a slow dashboard, through the API, down to the database query and the network it rides on, and fix it where it actually lives.',
  location: 'United States',
  availability: 'Open to Data Engineering, Analytics Engineering, and BI roles',

  // Contact / professional links. Set `href` to '' to hide a link.
  links: {
    github: 'https://github.com/MaxKarltun',
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    email: '', // e.g. 'mailto:you@example.com'
    resume: '', // e.g. '/Max-Karltun-Portfolio-Hub/resume.pdf' (put the PDF in /public)
  },
};

/**
 * Skills grouped for the "Technology" section.
 * Order of groups = order on the page.
 */
export const skillGroups = [
  {
    title: 'Data Engineering & Warehousing',
    skills: [
      'SQL',
      'Dimensional Modeling (Kimball)',
      'Star Schema Design',
      'ETL / ELT Pipelines',
      'Data Quality & Validation',
      'Data Warehousing',
      'MySQL',
      'SQLite',
      'PostgreSQL',
    ],
  },
  {
    title: 'Python & Analytics',
    skills: ['Python', 'Pandas', 'NumPy', 'Plotly', 'Streamlit', 'NLP Basics', 'Jupyter'],
  },
  {
    title: 'Business Intelligence',
    skills: ['Power BI', 'DAX', 'KPI Design', 'Executive Dashboards', 'Data Storytelling'],
  },
  {
    title: 'Full-Stack & Tooling',
    skills: [
      'JavaScript (ES6+)',
      'TypeScript',
      'React',
      'Node.js',
      'Express',
      'REST APIs',
      'GraphQL',
      'MongoDB',
      'Sequelize',
      'Git & GitHub',
      'GitHub Actions',
      'Vite',
      'Tailwind CSS',
    ],
  },
];
