/**
 * FEATURED PROJECTS CONFIGURATION
 * -------------------------------
 * This file is the single source of truth for what appears in the portfolio.
 *
 * HOW TO MAINTAIN
 *   - Display order = array order. Move an entry up/down to reorder.
 *   - `repo` must exactly match the GitHub repository name (case-sensitive).
 *   - `category` must be one of the ids in CATEGORIES below.
 *   - `tech` chips are shown on the card AND used by the filter buttons.
 *   - `featured: true` adds a "Featured" badge.
 *   - `demo` (optional) overrides the live-demo link. If omitted, the
 *     repository's GitHub "homepage" field is used when available.
 *   - `image` (optional) is a screenshot shown at the top of the card. Either:
 *       • a full URL (use raw.githubusercontent.com links — no API calls), or
 *       • a local file placed in /public, e.g. 'screenshots/my-app.png'.
 *     Run `node scripts/find-readme-images.mjs` to auto-discover README images.
 *     Projects without an image get a styled placeholder.
 *   - `description` overrides the GitHub description. If omitted, the GitHub
 *     description is used; if that is empty, a neutral fallback is shown.
 *
 * Data fetched live from GitHub (language, last updated, stars, homepage)
 * is merged on top of this config at runtime. If the GitHub API is
 * unavailable or rate-limited, everything here still renders.
 */

export const GITHUB_USERNAME = 'MaxKarltun';

/** Categories in display priority order. `label` is what visitors see. */
export const CATEGORIES = [
  { id: 'data-engineering', label: 'Data Engineering' },
  { id: 'sql', label: 'SQL' },
  { id: 'python', label: 'Python' },
  { id: 'etl', label: 'ETL & Data Pipelines' },
  { id: 'data-warehousing', label: 'Data Warehousing' },
  { id: 'bi', label: 'Business Intelligence' },
  { id: 'visualization', label: 'Data Visualization' },
  { id: 'ai-ml', label: 'AI / Machine Learning' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'blockchain', label: 'Blockchain' },
  { id: 'web', label: 'Web & JavaScript' },
  { id: 'tools', label: 'Developer Tools' },
  { id: 'other', label: 'Other' },
];

/**
 * Filter buttons shown above the project grid.
 * A project matches a filter when its `category` is in `categories`
 * OR any of its `tech` chips is in `tech` (case-insensitive).
 */
export const FILTERS = [
  { id: 'all', label: 'All Projects' },
  {
    id: 'data-engineering',
    label: 'Data Engineering',
    categories: ['data-engineering', 'etl', 'data-warehousing'],
    tech: ['ETL', 'Data Warehouse', 'Data Quality'],
  },
  { id: 'sql', label: 'SQL', categories: ['sql', 'data-warehousing'], tech: ['SQL', 'MySQL', 'SQLite', 'PostgreSQL'] },
  { id: 'python', label: 'Python', categories: ['python'], tech: ['Python', 'Pandas'] },
  { id: 'snowflake', label: 'Snowflake', categories: [], tech: ['Snowflake'] },
  { id: 'etl', label: 'ETL', categories: ['etl'], tech: ['ETL'] },
  {
    id: 'bi',
    label: 'Business Intelligence',
    categories: ['bi', 'visualization'],
    tech: ['Power BI', 'DAX', 'Plotly', 'Dashboards'],
  },
  { id: 'ai-ml', label: 'AI / ML', categories: ['ai-ml'], tech: ['NLP', 'Machine Learning', 'AI'] },
  { id: 'full-stack', label: 'Full Stack', categories: ['full-stack'], tech: ['React', 'Express', 'Node.js'] },
  { id: 'blockchain', label: 'Blockchain', categories: ['blockchain'], tech: ['Crypto', 'Web3'] },
];

/** The curated 30. */
export const PROJECTS = [
  // ---- 1. Data Engineering / Warehousing / SQL / BI ----------------------
  {
    repo: 'NorthStar-Retail-Data-Warehouse-Project',
    image: 'https://raw.githubusercontent.com/MaxKarltun/NorthStar-Retail-Data-Warehouse-Project/HEAD/docs/northstar-executive-dashboard.png',
    title: 'NorthStar Retail Data Warehouse',
    category: 'data-warehousing',
    featured: true,
    description:
      'End-to-end dimensional data warehouse for a retail business following the Kimball lifecycle — source analysis, requirements, star-schema design, SQL loading, and an executive Power BI dashboard.',
    tech: ['Snowflake', 'SQL', 'Data Warehouse', 'Kimball', 'Star Schema', 'DuckDB', 'Power BI', 'DAX'],
  },
  {
    repo: 'Data-Pipeline-Monitoring-Dashboard',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Data-Pipeline-Monitoring-Dashboard/HEAD/docs/screenshots/pipeline-run.png',
    title: 'Data Pipeline Monitoring Dashboard',
    category: 'etl',
    featured: true,
    description:
      'Runs, inspects, and monitors CSV-to-SQLite ETL pipelines with run history, row counts, and health status at a glance.',
    tech: ['Python', 'ETL', 'SQLite', 'Streamlit', 'Pandas'],
    demo: 'https://data-pipeline-monitoring-dashboard-ppxxsa6uavsqto5xbuffjz.streamlit.app/',
  },
  {
    repo: 'Supply-Chain-KPI-Dashboard',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Supply-Chain-KPI-Dashboard/HEAD/assets/supply-chain-kpi-dashboard.png',
    title: 'Supply Chain KPI Dashboard',
    category: 'bi',
    featured: true,
    description:
      'Interactive analytics dashboard exploring revenue, inventory, fulfillment, and shipping performance with filterable KPIs and charts.',
    tech: ['Python', 'Pandas', 'Plotly', 'Streamlit', 'Dashboards'],
    demo: 'https://supply-chain-kpi-dashboard-lfyffsckm5zgequxh7konf.streamlit.app/',
  },
  {
    repo: 'csv-data-quality-checker',
    image: 'https://raw.githubusercontent.com/MaxKarltun/csv-data-quality-checker/HEAD/screenshots/upload-empty-state.png',
    title: 'CSV Data Quality Checker',
    category: 'data-engineering',
    featured: true,
    description:
      'Profiles uploaded CSV files for missing values, duplicates, type issues, and other data-quality problems before data enters a pipeline.',
    tech: ['Python', 'Pandas', 'Data Quality', 'Streamlit', 'Plotly'],
    demo: 'https://csv-data-quality-checker-fx9ysbdm9zynsh6m2yzurj.streamlit.app/',
  },
  {
    repo: 'University-Database',
    image: 'https://raw.githubusercontent.com/MaxKarltun/University-Database/HEAD/ttttt.png',
    title: 'University Database',
    category: 'sql',
    featured: true,
    description:
      'Fully normalized relational database modeling departments, students, instructors, courses, grades, and prerequisites — built in pure SQL.',
    tech: ['SQL', 'Schema Design', 'Normalization', 'MySQL'],
  },
  {
    repo: 'Employee-Tracker',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Employee-Tracker/HEAD/ET.png',
    title: 'Employee Tracker',
    category: 'sql',
    description:
      'Command-line content management system for departments, roles, and employees backed by a MySQL schema with joins and aggregations.',
    tech: ['SQL', 'MySQL', 'Node.js', 'Inquirer'],
    demo: 'https://maxkarltun.github.io/Employee-Tracker/',
  },
  {
    repo: 'AI-Resume-Match-Analyzer',
    image: 'https://raw.githubusercontent.com/MaxKarltun/AI-Resume-Match-Analyzer/HEAD/screenshots/before-analysis.png',
    title: 'AI Resume Match Analyzer',
    category: 'ai-ml',
    featured: true,
    description:
      'NLP-powered dashboard that compares a resume against a job description, surfaces matched skills, flags keyword gaps, and suggests improvements.',
    tech: ['Python', 'NLP', 'Streamlit', 'Pandas', 'AI'],
    demo: 'https://ai-resume-match-analyzer-zvqdxgegdxfxzrrwje6ymg.streamlit.app/',
  },
  {
    repo: 'Python-Assign',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Python-Assign/HEAD/PY.png',
    title: 'Python Socket Server',
    category: 'python',
    description: 'Minimal HTTP server built on raw Python sockets that serves a static index page — networking fundamentals without a framework.',
    tech: ['Python', 'Sockets', 'HTTP'],
  },

  // ---- 2. Full-Stack Applications ----------------------------------------
  {
    repo: 'Filter-Search',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Filter-Search/HEAD/frontend/public/property-search-preview.png',
    title: 'Filter Search',
    category: 'full-stack',
    description:
      'Full-stack property search app with location, price, and feature filters — React 19 + Vite front end over an Express API.',
    tech: ['React', 'Vite', 'Express', 'Node.js', 'JavaScript'],
  },
  {
    repo: 'Just-Geeky-News',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Just-Geeky-News/HEAD/Just-Geeky-News.png',
    title: 'Just Geeky News',
    category: 'full-stack',
    description: 'CMS-style tech news platform where users register, publish posts, upvote, and comment — MVC architecture with MySQL.',
    tech: ['Node.js', 'Express', 'Handlebars', 'MySQL', 'Sequelize'],
    demo: 'https://maxkarltun.github.io/Just-Geeky-News/',
  },
  {
    repo: 'TECH-BLOG',
    image: 'screenshots/tech-blog.png',
    title: 'Tech Blog',
    category: 'full-stack',
    description: 'CMS-style developer blog with sessions, post authoring, and comments following the MVC pattern.',
    tech: ['Node.js', 'Express', 'Handlebars', 'MySQL', 'Sequelize'],
    demo: 'https://maxkarltun.github.io/TECH-BLOG/',
  },
  {
    repo: 'Outer-Commerce',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Outer-Commerce/HEAD/ddd.png',
    title: 'Outer-Commerce API',
    category: 'full-stack',
    description: 'E-commerce backend REST API with products, categories, and tags modeled in Sequelize over MySQL.',
    tech: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'REST API'],
  },
  {
    repo: 'Pizza-Stack',
    image: 'screenshots/pizza-stack.png',
    title: 'Pizza Stack',
    category: 'full-stack',
    description: 'Build-your-own-pizza app with a MongoDB/Mongoose backend for creating, customizing, and commenting on pizzas.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JavaScript'],
    demo: 'https://maxkarltun.github.io/Pizza-Stack/',
  },
  {
    repo: 'Control-Budget-Check',
    image: 'screenshots/control-budget-check.png',
    title: 'Control Budget Check',
    category: 'full-stack',
    description: 'Progressive web app budget tracker that works offline with IndexedDB and syncs transactions to MongoDB when back online.',
    tech: ['Node.js', 'Express', 'MongoDB', 'PWA', 'IndexedDB'],
    demo: 'https://maxkarltun.github.io/Control-Budget-Check/',
  },
  {
    repo: 'Note-Taker1',
    image: 'screenshots/note-taker.png',
    title: 'Note Taker',
    category: 'full-stack',
    description: 'Express application for writing, saving, and deleting notes with a JSON-backed REST API.',
    tech: ['Node.js', 'Express', 'REST API', 'JavaScript'],
    demo: 'https://maxkarltun.github.io/Note-Taker1/',
  },
  {
    repo: 'Outer-Bounds-Pictures',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Outer-Bounds-Pictures/HEAD/auto.png',
    title: 'Outer Bounds Pictures',
    category: 'full-stack',
    description: 'Production studio website with AI-assisted IDE/CLI integration in the build workflow.',
    tech: ['JavaScript', 'AI', 'Web'],
    demo: 'https://www.outerboundspictures.com/',
  },

  // ---- 3. Blockchain -----------------------------------------------------
  {
    repo: 'My-Crypto-Render',
    image: 'https://user-images.githubusercontent.com/94779524/162654620-8e35d568-57e0-44e3-bfec-6ea9dc07a347.png',
    title: 'My Crypto Render',
    category: 'blockchain',
    description: 'Cryptocurrency market tracker consuming a live crypto API, rendered through a Handlebars MVC app with a MySQL layer.',
    tech: ['Crypto', 'Node.js', 'Express', 'Handlebars', 'MySQL'],
  },

  // ---- 4. Web & JavaScript -----------------------------------------------
  {
    repo: 'Weather-Dashboard',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Weather-Dashboard/HEAD/WD.png',
    title: 'Weather Dashboard',
    category: 'web',
    description: 'City weather lookup with current conditions and a 5-day forecast from the OpenWeather API, with saved search history.',
    tech: ['JavaScript', 'REST API', 'Bootstrap'],
    demo: 'https://maxkarltun.github.io/Weather-Dashboard/',
  },
  {
    repo: 'Git-It-Done',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Git-It-Done/HEAD/GID.png',
    title: 'Git It Done',
    category: 'web',
    description: 'Browse open issues for any GitHub repository using the GitHub REST API — a tool for finding open-source contributions.',
    tech: ['JavaScript', 'GitHub API', 'Fetch'],
    demo: 'https://maxkarltun.github.io/Git-It-Done/',
  },
  {
    repo: 'Taskban',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Taskban/HEAD/taskban.png',
    title: 'Taskban',
    category: 'web',
    description: 'Kanban-style task tracker with drag-and-drop columns, due dates, and localStorage persistence.',
    tech: ['JavaScript', 'jQuery', 'localStorage'],
    demo: 'https://maxkarltun.github.io/Taskban/',
  },
  {
    repo: 'Task-Manager',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Task-Manager/HEAD/TMP.png',
    title: 'Task Manager',
    category: 'web',
    description: 'Task CRUD application with status tracking and persisted state in the browser.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://maxkarltun.github.io/Task-Manager/',
  },
  {
    repo: '3D-Model-Viewer',
    image: 'https://raw.githubusercontent.com/MaxKarltun/3D-Model-Viewer/HEAD/B52.png',
    title: '3D Model Viewer',
    category: 'web',
    description: 'Interactive 3D model viewer wired to Google APIs using an MVC structure.',
    tech: ['JavaScript', 'Google API', 'MVC'],
    demo: 'https://maxkarltun.github.io/3D-Model-Viewer/',
  },
  {
    repo: 'Vauhlt-Onboard-Slider',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Vauhlt-Onboard-Slider/HEAD/imagesonboard-slider.png',
    title: 'Vauhlt Onboard Slider',
    category: 'web',
    description: 'Mobile onboarding slider component packaged with Capacitor for native deployment.',
    tech: ['JavaScript', 'Capacitor', 'Mobile'],
  },
  {
    repo: 'Passenger-Counter',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Passenger-Counter/HEAD/PC.png',
    title: 'Passenger Counter',
    category: 'web',
    description: 'Real-time headcount tracker for shops, venues, and waiting areas — increment, save, and reset counts with a clean, responsive interface.',
    tech: ['JavaScript', 'HTML', 'CSS', 'DOM'],
    demo: 'https://maxkarltun.github.io/Passenger-Counter/',
  },
  {
    repo: 'travel_buddy',
    image: 'https://raw.githubusercontent.com/MaxKarltun/travel_buddy/HEAD/TB.png',
    title: 'Travel Buddy',
    category: 'web',
    description: 'Trip-planning companion that pulls destination details from public APIs and keeps your itinerary in one place.',
    tech: ['JavaScript', 'HTML', 'CSS', 'REST API'],
    demo: 'https://maxkarltun.github.io/travel_buddy/',
  },
  {
    repo: 'WORK-SCHEDULER',
    image: 'screenshots/work-day-scheduler.png',
    title: 'Work Day Scheduler',
    category: 'web',
    description: 'Hour-by-hour daily planner that highlights past, present, and future time blocks and persists tasks in localStorage.',
    tech: ['JavaScript', 'jQuery', 'Day.js', 'localStorage'],
    demo: 'https://maxkarltun.github.io/WORK-SCHEDULER/',
  },
  {
    repo: 'code-quiz',
    image: 'https://raw.githubusercontent.com/MaxKarltun/code-quiz/HEAD/tq.png',
    title: 'Timed Code Quiz',
    category: 'web',
    description: 'Browser-based, timed trivia game on core web-development concepts with a running clock, penalties for wrong answers, and a saved high-score board.',
    tech: ['JavaScript', 'HTML', 'CSS', 'localStorage'],
    demo: 'https://maxkarltun.github.io/code-quiz/',
  },
  {
    repo: 'Karltun-Media-Magic',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Karltun-Media-Magic/HEAD/MKMP.png',
    title: 'Karltun Media Magic',
    category: 'web',
    description: 'Portfolio and blog site for a media brand — multi-page layout with project gallery, blog, and contact sections.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://www.karltunmediamagic.com/',
  },
  {
    repo: 'password-generator',
    image: 'screenshots/password-generator-js.png',
    title: 'Password Generator (JavaScript)',
    category: 'web',
    description: 'Generates strong random passwords from user-selected criteria — length plus lowercase, uppercase, numeric, and special characters.',
    tech: ['JavaScript', 'HTML', 'CSS', 'DOM'],
    demo: 'https://maxkarltun.github.io/password-generator/',
  },
  {
    repo: 'Currency-Guide',
    image: 'screenshots/currency-guide.png',
    title: 'Currency Guide',
    category: 'web',
    description: 'Currency converter that checks your money against other countries\u2019 currencies using a live exchange-rate API.',
    tech: ['JavaScript', 'HTML', 'CSS', 'REST API'],
    demo: 'https://maxkarltun.github.io/Currency-Guide/',
  },

  // ---- 5. Developer Tools & Other ----------------------------------------
  {
    repo: 'My-Team-Profile-Generator',
    image: 'screenshots/team-profile-generator.png',
    title: 'Team Profile Generator',
    category: 'tools',
    description: 'Node CLI that collects team member details via prompts and generates a styled HTML roster — object-oriented with unit tests.',
    tech: ['Node.js', 'Inquirer', 'Jest', 'OOP'],
    demo: 'https://maxkarltun.github.io/My-Team-Profile-Generator/',
  },
  {
    repo: 'NewPasswordGenerator',
    image: 'https://raw.githubusercontent.com/MaxKarltun/NewPasswordGenerator/HEAD/preview888.png',
    title: 'Password Generator (.NET)',
    category: 'other',
    description: 'Configurable secure password generator built in C# with the .NET SDK and distributed via NuGet tooling.',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    repo: 'Food-Fest',
    image: 'https://raw.githubusercontent.com/MaxKarltun/Food-Fest/HEAD/food_fest.png',
    title: 'Food Fest',
    category: 'other',
    description: 'Find food festivals near you — API-driven front end with location search and event details.',
    tech: ['HTML', 'JavaScript', 'REST API'],
    demo: 'https://maxkarltun.github.io/Food-Fest/',
  },
];
