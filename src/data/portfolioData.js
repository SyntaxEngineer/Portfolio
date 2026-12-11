export const profile = {
  name: 'Mohan Kumar J',
  monogram: 'MK',
  role: 'Full-Stack .NET & Distributed Systems Engineer',
  company: 'Cognizant Technology Solutions',
  credentialsHeadline: '4 Yrs Experience · AZ-204 Azure Developer · Claude Certified Architect (CCA-F) · M.Tech AI/ML (BITS Pilani)',
  heroTitleStart: 'Engineering resilient ',
  heroTitleHighlight: 'enterprise systems',
  heroTitleEnd: ' & cloud APIs.',
  heroIntro:
    'Full-Stack .NET & Distributed Systems Engineer with 4 years at Cognizant architecting high-throughput ASP.NET Core 8 APIs, DART logistics & workforce platforms, SQL Server pipelines, and serverless GenAI solutions.',
  stripStack: ['C# / .NET 8', 'SQL Server 2022', 'React 18', 'Microsoft Azure', 'Anthropic Claude SDK'],
  location: 'Coimbatore / Bangalore, India · Open to Relocation & Remote',
  email: '0903mohan@gmail.com',
  phone: '+91 6379520073',
  github: 'https://github.com/SyntaxEngineer',
  linkedin: 'https://www.linkedin.com/in/mohan-kumar-sde/',
  about: [
    'I am a Full-Stack .NET & Distributed Systems Engineer at Cognizant with 4 years of experience designing, modernizing, and scaling mission-critical logistics, workforce, and financial applications.',
    'My core focus spans decoupling legacy ASP.NET Web Forms and WCF monoliths into asynchronous ASP.NET Core 8 microservices, tuning high-volume SQL Server 2022 transactional workloads, and building responsive React 18 interfaces.',
    'Currently pursuing an M.Tech in Artificial Intelligence & Machine Learning at BITS Pilani (WILP) and certified as an Anthropic Claude Certified Architect (CCA-F) and Microsoft Azure Developer (AZ-204), I bridge deterministic enterprise engineering with production-ready GenAI workflows.',
  ],
  highlights: [
    { metric: '4 Years', label: 'Enterprise .NET & Cloud delivery at Cognizant' },
    { metric: '10,000+', label: 'Daily transactions at <150ms p95 latency' },
    { metric: '99.9%', label: 'Sustained production uptime via permanent RCA' },
    { metric: '20% Faster', label: 'SQL Server query latency via covering indexes' },
  ],
}

export const selectedWork = [
  {
    id: 'dart-modules',
    iconKey: 'layers',
    type: 'Enterprise Logistics · DART',
    title: 'DART Core Operations & Order Modules',
    summary:
      'Designed, developed, and enhanced core modules of DART, an internal logistics and workforce portal covering route planning, subscriber deliveries, complaints, plant operations, and advance/extra orders.',
    outcome:
      'Decoupled high-traffic workflows into ASP.NET Core 8 APIs handling 10,000+ daily transactions under 150ms p95 latency.',
    stack: ['C#', 'ASP.NET Core 8', 'EF Core 8', 'Dapper', 'SQL Server'],
    problem:
      'Complex daily logistics operations—spanning route planning, reporting, subscriber delivery tracking, complaint resolution, plant operations, product catalogs, and advance/extra orders—relied heavily on tightly coupled legacy modules that slowed feature velocity.',
    contribution:
      'Designed and built modular ASP.NET Core 8 Web APIs and domain workflows using Clean Architecture, Repository Pattern, EF Core 8, Dapper, and ADO.NET, while maintaining backward compatibility with existing Web Forms and WCF services.',
    verification:
      'Validated end-to-end transactional consistency across route-to-delivery feeds, automated Postman regression suites, and production SLA telemetry.',
    example: [
      'Route & Plant Planning',
      'Subscriber & Product Sync',
      'Advance / Extra Order Processing',
      'Consolidated Reporting',
    ],
  },
  {
    id: 'workforce-econtracting',
    iconKey: 'users',
    type: 'Workforce Lifecycle · DART',
    title: 'Delivery Workforce & E-Contracting Suite',
    summary:
      'Built end-to-end workforce modules in DART covering delivery worker onboarding, digital e-contracting, attendance tracking, and daily compensation management through payout.',
    outcome:
      'Digitized the complete delivery-worker lifecycle from onboarding and contract signing to attendance-verified payroll.',
    stack: ['ASP.NET Core 8', 'C#', 'SQL Server', 'JWT & RBAC', 'React 18'],
    problem:
      'Managing onboarding, contract compliance, attendance, and variable daily payouts for distributed delivery personnel required fragmented manual tracking and posed compliance audit risks.',
    contribution:
      'Engineered integrated workforce modules handling worker profiles, role-based access (RBAC), attendance reconciliation, digital e-contracting workflows, and automated compensation calculation.',
    verification:
      'Verified role-scoped data encryption, audit trail accuracy for every contract state change, and zero payout discrepancies across billing cycles.',
    example: [
      'Worker Onboarding',
      'Digital E-Contracting',
      'Attendance Reconciliation',
      'Automated Payout Calculation',
    ],
  },
  {
    id: 'fuel-surcharge',
    iconKey: 'fileCheck',
    type: 'Workflow Automation · DART',
    title: 'Automated Fuel-Surcharge PDF & E-Sign Flow',
    summary:
      'Built an automated fuel-surcharge compensation pipeline where clients upload route fuel rates, workers review and e-sign system-generated PDF agreements in-app, and daily payouts auto-adjust.',
    outcome:
      'Eliminated manual rate disputes and ensured 100% documented worker consent before applying route-specific surcharges.',
    stack: ['ASP.NET Core', 'C#', 'PDF Generation', 'SQL Server', 'E-Signature'],
    problem:
      'Sudden fuel price increases required rapid route-specific surcharge adjustments in delivery worker pay, alongside legally traceable worker acknowledgment.',
    contribution:
      'Developed an end-to-end workflow: client bulk upload of route fuel prices, automated generation of personalized PDF surcharge agreements, in-app worker review and e-signature capture, and automatic inclusion of signed route rates in daily compensation.',
    verification:
      'Traced uploaded route fuel tariffs through generated PDF checksums and e-signature timestamps directly into daily settlement ledgers.',
    example: [
      'Upload Route Fuel Rates',
      'Generate Personalized PDF',
      'In-App Worker E-Signature',
      'Auto-Apply Daily Surcharge',
    ],
  },
  {
    id: 'dashboard-ingestion',
    iconKey: 'database',
    type: 'Data Reliability · DART',
    title: 'Operations Dashboard & Daily Batch Pipelines',
    summary:
      'Developed and maintained the consolidated Operations Dashboard, FTP file-ingestion workflows, and automated SQL Server job schedules for daily validation and warehouse loads.',
    outcome:
      'Prevented SLA breaches and duplicate batch reloads while giving leadership a single reliable view of daily operations and complaints.',
    stack: ['SQL Server 2022', 'SQL Agent Jobs', 'FTP Pipelines', 'Stored Procedures', 'C#'],
    problem:
      'Daily source-system feeds, FTP drops, and complaint files were vulnerable to timing delays, lock contention, and duplicate records during batch reruns.',
    contribution:
      'Built the consolidated Dashboard ingestion engine, automated SQL Server job schedules for daily data validation and warehouse operations, and implemented idempotent SQL reload logic with covering indexes—cutting query latency by 20%.',
    verification:
      'Proactively monitored FTP/SQL job telemetry and executed post-rerun checks confirming zero duplicate extra orders and full downstream feed integrity.',
    example: [
      'FTP & Multi-Source Ingestion',
      'Automated SQL Validation Jobs',
      'Idempotent Rerun Safeguards',
      'Live Operations Dashboard',
    ],
  },
  {
    id: 'security-uptime',
    iconKey: 'shield',
    type: 'Security & Reliability',
    title: 'API Security, Observability & 99.9% Uptime RCA',
    summary:
      'Secured mission-critical endpoints with JWT, RBAC, and encryption; integrated Serilog and Swagger; and led root-cause investigations for high-severity production incidents.',
    outcome:
      'Sustained 99.9% system uptime with permanent fixes in minimal turnaround time and audit-ready request traceability.',
    stack: ['JWT / RBAC', 'AES Encryption', 'Serilog', 'Swagger / OpenAPI', 'Application Insights'],
    problem:
      'Sensitive shipment, workforce, and billing endpoints required strict compliance controls, while production incidents demanded permanent root-cause resolution rather than temporary patches.',
    contribution:
      'Implemented JWT authentication, strict validation middleware, payload encryption, Serilog structured correlation IDs, and OpenAPI contracts; investigated logs and execution plans to ship permanent production fixes.',
    verification:
      'Verified security headers, token scoping, and end-to-end request correlation across Dev, UAT, and Production environments.',
    example: [
      'JWT & RBAC Enforcement',
      'Serilog Trace Correlation',
      'Deep Log & Plan RCA',
      '99.9% Uptime Sustained',
    ],
  },
  {
    id: 'devops-ai-delivery',
    iconKey: 'git',
    type: 'DevOps & Engineering Velocity',
    title: 'TFS-to-GitLab Migration, CI/CD & AI Tooling',
    summary:
      'Migrated legacy TFS repositories to GitLab with Docker and multi-stage CI/CD pipelines, while integrating Claude, GitHub Copilot, and Microsoft Copilot into team workflows.',
    outcome:
      'Accelerated release cycles with zero-downtime deployments, automated Postman regression gates, and higher code review throughput.',
    stack: ['GitLab CI/CD', 'Docker', 'TFS Migration', 'Postman', 'Claude & Copilot'],
    problem:
      'Legacy TFS version control and manual deployment steps slowed release cadence and increased regression risk across a 12-engineer delivery team.',
    contribution:
      'Participated in migrating all solutions from TFS to GitLab, configuring multi-environment CI/CD pipelines with Docker and automated Postman API regression suites, and leveraging Claude, GitHub Copilot, and Microsoft Copilot under strict code quality standards.',
    verification:
      'Validated automated build, test, and staging promotion gates across Dev, UAT, and Production with zero-downtime rollouts.',
    example: [
      'TFS → GitLab Repo Migration',
      'Docker & Multi-Stage CI/CD',
      'Automated Postman Gates',
      'AI-Assisted Dev & Docs',
    ],
  },
]

export const skillCategories = [
  {
    title: 'Backend & .NET Core',
    iconKey: 'code',
    stack: ['C#', 'ASP.NET Core 8', 'Web API', 'Minimal APIs', 'EF Core 8', 'Dapper', 'ADO.NET', 'WCF / WebForms', 'Serilog', 'Swagger'],
    evidence: 'Architected asynchronous REST APIs and microservices processing 10,000+ daily transactions at <150ms p95 latency.',
  },
  {
    title: 'Databases & Data Pipelines',
    iconKey: 'database',
    stack: ['SQL Server 2022', 'MySQL', 'Oracle', 'T-SQL / Stored Procs', 'Covering Indexes', 'Execution Plans', 'SQL Agent Jobs', 'FTP Ingestion'],
    evidence: 'Slashed query latency by 20% via execution plan tuning and automated daily warehouse validation & batch rerun safeguards.',
  },
  {
    title: 'Cloud & DevOps',
    iconKey: 'cloud',
    stack: ['Azure Functions', 'Storage Queues', 'Table Storage', 'App Service', 'Azure SQL', 'Application Insights', 'AWS (EC2, S3)', 'GitLab CI/CD', 'Docker'],
    evidence: 'Built serverless Azure event pipelines and migrated legacy TFS repositories to containerized GitLab CI/CD workflows.',
  },
  {
    title: 'Frontend & Security',
    iconKey: 'shield',
    stack: ['React 18', 'React Hooks', 'Redux', 'JavaScript (ES6+)', 'Bootstrap 5', 'JWT Auth', 'RBAC', 'AES-256 Encryption'],
    evidence: 'Cut React dashboard load times by 25% via code splitting and secured financial/workforce APIs with JWT & encryption.',
  },
  {
    title: 'Architecture & QA',
    iconKey: 'layers',
    stack: ['Clean Architecture', 'Repository Pattern', 'SOLID', 'Event-Driven', 'Microservices', 'CQRS', 'xUnit', 'NUnit', 'Moq', 'Postman'],
    evidence: 'Enforced Clean Architecture and automated Postman/xUnit regression suites across a 12-engineer Agile Scrum team.',
  },
  {
    title: 'AI & Generative AI',
    iconKey: 'cpu',
    stack: ['Anthropic Claude SDK', 'Tool Calling', 'Structured Outputs', 'Prompt Engineering', 'Azure AI Language', 'Google Gemini API', 'Python', 'XGBoost'],
    evidence: 'Anthropic Certified Architect (CCA-F) & Developer (CCDV-F) building real-time risk classification and ML forecasting services.',
  },
]

export const experienceData = {
  company: 'Cognizant Technology Solutions',
  location: 'Bangalore & Coimbatore, India',
  period: 'Nov 2022 – Present',
  teamContext: 'Logistics & Supply Chain Domain · 12-Engineer Agile Scrum Team',
  progression: [
    { role: 'Programmer Analyst Trainee', current: false },
    { role: 'Junior Software Engineer', current: false },
    { role: 'Software Engineer', current: true },
  ],
  highlights: [
    {
      title: 'DART Logistics & Workforce Architecture',
      detail:
        'Designed, developed, and enhanced core modules of DART—spanning route planning, subscriber delivery, complaints, plant operations, advance/extra orders, and full delivery-worker lifecycle (e-contracting, attendance, compensation, and payout)—processing 10,000+ daily transactions at <150ms p95 latency.',
    },
    {
      title: 'Automated Fuel-Surcharge & PDF E-Sign Workflow',
      detail:
        'Built an end-to-end fuel-surcharge compensation pipeline enabling clients to upload route fuel rates, delivery workers to review and e-sign system-generated PDF agreements in-app, and daily payroll to automatically apply route-specific surcharges.',
    },
    {
      title: 'Operations Dashboard, SQL Tuning & 99.9% Uptime',
      detail:
        'Maintained the consolidated Operations Dashboard, FTP file ingestion, and automated SQL Server job scheduling; optimized execution plans and covering indexes in SQL Server 2022 (20% latency reduction) and delivered permanent root-cause fixes to sustain 99.9% uptime.',
    },
    {
      title: 'Frontend Modernization & API Security',
      detail:
        'Migrated a customer-facing React 18 logistics portal from class components to functional hooks with route-level lazy loading (25% faster load times, +15% engagement) and implemented JWT, RBAC, payload encryption, Serilog, and OpenAPI/Swagger across mission-critical endpoints.',
    },
    {
      title: 'TFS-to-GitLab Migration, Stakeholder Ownership & AI Velocity',
      detail:
        'Migrated legacy TFS solutions to GitLab CI/CD and Docker with automated Postman regression suites; owned client communication, requirement gathering, Agile Scrum ceremonies, legacy WebForms/WCF support, and AI-assisted engineering with Claude, GitHub Copilot, and Microsoft Copilot.',
    },
  ],
}

export const personalProjects = [
  {
    id: 'wealth-manager',
    eyebrow: 'Full-Stack FinTech & Predictive ML',
    title: 'Wealth Manager (MarketMind)',
    repoUrl: 'https://github.com/SyntaxEngineer/WealthManagement_Website',
    summary:
      'Enterprise-grade financial portfolio and expense intelligence platform pairing an ASP.NET Core 8 Clean Architecture backend with a Python XGBoost forecasting microservice and Redis distributed caching.',
    points: [
      'Enforced OAuth2/JWT authentication, RBAC, AES-256 payload encryption, and Azure Key Vault secret management alongside Serilog correlation and OpenAPI/Swagger audit trails.',
      'Delivered sub-100ms stock trend forecasting and expense anomaly detection across React 18 portfolio and tax-optimization dashboards via Redis caching.',
    ],
    stack: ['.NET 8', 'ASP.NET Core 8', 'React 18', 'SQL Server', 'Python (XGBoost)', 'Redis', 'JWT & AES-256'],
    imageKey: 'marketmind',
    caption: 'Wealth Manager portfolio holdings, returns & ML analytics dashboard',
    featured: true,
  },
  {
    id: 'logiflow-ai',
    eyebrow: 'Serverless Cloud & GenAI Logistics',
    title: 'LogiFlow AI',
    repoUrl: 'https://github.com/SyntaxEngineer/LogiFlow-AI-Cloud',
    summary:
      'Event-driven serverless platform processing 100,000+ daily driver telemetry logs on Azure Functions with Retry and Poison Queue resilience (99.99% delivery reliability) and real-time GenAI safety risk classification.',
    points: [
      'Integrated Google Gemini API and Azure AI Language via structured JSON outputs and function calling—surfacing critical safety hazards in under 3 seconds and cutting manual triage time by 90%.',
      'Enforced Clean Architecture across isolated Azure Function layers and reduced cloud storage costs by 40% using pay-per-use Azure Table Storage and Application Insights telemetry.',
    ],
    stack: ['Azure Functions', 'Storage Queues', 'Table Storage', 'Gemini API', 'Azure AI Language', 'React 18', 'ASP.NET Core 8'],
    imageKey: 'logiflow',
    caption: 'LogiFlow AI real-time driver telemetry & risk classification dashboard',
    featured: false,
  },
]

export const education = [
  {
    degree: 'M.Tech — Artificial Intelligence & Machine Learning',
    institution: 'BITS Pilani (Work Integrated Learning Programme)',
    period: 'Sep 2025 – Present (Expected 2027)',
    detail: 'Graduate specialization in Deep Learning, NLP, Reinforcement Learning, and MLOps.',
    logoKey: 'bits',
  },
  {
    degree: 'B.E. — Mechatronics Engineering',
    institution: 'SNS College of Technology, Coimbatore',
    period: 'Aug 2019 – Aug 2022',
    detail: 'CGPA: 8.6 / 10.0',
    logoKey: 'sns',
  },
]

export const certifications = [
  {
    name: 'Claude Certified Architect – Foundations (CCA-F)',
    issuer: 'Anthropic',
    year: '2026',
    category: 'AI & GenAI',
    logoKey: 'anthropic',
  },
  {
    name: 'Claude Certified Developer – Foundations (CCDV-F)',
    issuer: 'Anthropic',
    year: '2026',
    category: 'AI & GenAI',
    logoKey: 'anthropic',
  },
  {
    name: 'Microsoft Certified: Azure Developer Associate (AZ-204)',
    issuer: 'Microsoft',
    year: '2025',
    category: 'Cloud',
    logoKey: 'azd',
  },
  {
    name: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services',
    year: '2025',
    category: 'Cloud',
    logoKey: 'aws',
  },
  {
    name: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    year: '2024',
    category: 'AI & GenAI',
    logoKey: 'az',
  },
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    year: '2024',
    category: 'Cloud',
    logoKey: 'az',
  },
]
