import { Injectable } from '@angular/core';

export interface SkillCategory {
  icon: string;
  title: string;
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  current: boolean;
  points: string[];
}

export interface Project {
  icon: string;
  title: string;
  client: string;
  description: string;
  highlights: string[];
  tech: string[];
  badge?: string;
  featured?: boolean;
  detail?: ProjectDetailData;
}

export interface ProjectMetric {
  icon: string;
  value: string;
  label: string;
  sub: string;
  color: string;
}

export interface ArchLayer {
  icon: string;
  layer: string;
  tech: string[];
  description: string;
}

export interface ChallengeItem {
  title: string;
  problem: string;
  solution: string;
}

export interface ProjectDetailData {
  role: string;
  timeline: string;
  teamSize: string;
  metrics: ProjectMetric[];
  architecture: ArchLayer[];
  challenges: ChallengeItem[];
}

export interface AiCard {
  number: string;
  icon: string;
  title: string;
  description: string;
  tools: { icon: string; label: string }[];
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  skills: SkillCategory[] = [
    {
      icon: 'fas fa-laptop-code',
      title: 'Frontend',
      tags: [
        'Angular 19',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Bootstrap',
        'SCSS',
      ],
    },
    {
      icon: 'fas fa-sync-alt',
      title: 'State & Reactive',
      tags: ['RxJS', 'NgRx', 'NgRx Signals', 'Signal Store', 'Observables'],
    },
    {
      icon: 'fas fa-server',
      title: 'Backend & APIs',
      tags: [
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'GraphQL',
        'Microservices',
      ],
    },
    {
      icon: 'fas fa-database',
      title: 'Databases',
      tags: ['MongoDB', 'Snowflake', 'MySQL', 'PostgreSQL'],
    },
    {
      icon: 'fas fa-map-marked-alt',
      title: 'Maps & Geospatial',
      tags: ['Mapbox GL JS', 'Mapbox GL Draw', 'Turf.js', 'Google Maps API'],
    },
    {
      icon: 'fas fa-memory',
      title: 'Cache & Messaging',
      tags: ['Redis', 'Apache Kafka', 'Bull Queue', 'WebSockets'],
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud & DevOps',
      tags: [
        'AWS',
        'Azure',
        'Azure Pipelines',
        'Docker',
        'CI/CD',
        'Git',
        'GitHub',
      ],
    },
    {
      icon: 'fas fa-robot',
      title: 'AI & Productivity',
      tags: [
        'GitHub Copilot',
        'ChatGPT',
        'Claude AI',
        'Cursor IDE',
        'Prompt Engineering',
      ],
    },
    {
      icon: 'fas fa-cogs',
      title: 'Others',
      tags: [
        'Nx Monorepo',
        'PrimeNG',
        'Jest',
        'Cypress',
        'ESLint',
        'Agile/Scrum',
        'Clean Code',
      ],
    },
  ];

  experiences: Experience[] = [
    {
      role: 'Full Stack Developer',
      company: 'Crosslynxus Technologies Services',
      period: 'May 2025 – Present',
      location: 'Noida, India',
      current: true,
      points: [
        'Architected and developed <strong>Grid Planning SCE (SPEED)</strong> — a large-scale fullstack app for Southern California Edison using Angular 19, Mapbox GL JS, Node.js, Express, and Snowflake.',
        'Built interactive map features using <strong>Mapbox GL JS and Mapbox GL Draw</strong> — circuit tracing, asset layers, DER tracking, and geospatial analysis with Turf.js.',
        'Architected <strong>multi-portal MDM Platform</strong> in Nx 20 monorepo (Angular 19) serving Admin, Customer, and IT portal roles with NgRx Signals and PrimeNG 19.',
        'Implemented <strong>Okta SSO authentication</strong> end-to-end: frontend route guards + backend JWT middleware protecting all API routes.',
        'Implemented <strong>Redis caching</strong> for API response caching, reducing database load by <strong>40%</strong>.',
        'Used <strong>GitHub Copilot, ChatGPT & Claude AI</strong> for code generation, architecture planning, and automated code reviews — boosting productivity by <strong>30–40%</strong>.',
        'Developed JWT-based authentication and <strong>role-based access control (RBAC)</strong> with route guards across all portals.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Ericsson India Global Services Pvt. Ltd.',
      period: 'Feb 2023 – May 2025',
      location: 'Noida, India',
      current: false,
      points: [
        'Developed and enhanced <strong>Angular (TypeScript)</strong> frontend modules and Node.js backend services for enterprise telecom applications.',
        'Built responsive interfaces using HTML5, CSS3, and SCSS, ensuring cross-browser and mobile compatibility.',
        'Designed and integrated <strong>RESTful APIs</strong> using Node.js and Express, optimizing data flow between frontend and backend systems.',
        'Implemented server-side logic, handled CRUD operations, and managed database interactions using <strong>MongoDB/MySQL</strong>.',
        'Worked in Agile teams; participated in sprints, peer code reviews, and version control using Git/GitHub.',
      ],
    },
  ];

  projects: Project[] = [
     {
      icon: 'fas fa-bolt',
      title: 'GridPulse — Smart Utility Operations Platform',
      client: 'US-based enterprise utility solutions provider',
      badge: 'Featured',
      featured: true,
      description:
        'A full-featured, multi-portal web application for electricity utility companies to manage smart metering infrastructure, consumer data, billing, and field operations — built across 3 distinct Angular portals in a single Nx monorepo.',
      highlights: [
        '<strong>Admin Portal:</strong> Consumer management, tariff configuration (flat & TOD), billing, meter communication, reliability indices (SAIDI/SAIFI), WFM, and campaign management',
        '<strong>Customer Portal:</strong> Energy consumption dashboards, bill payment (BillDesk), net metering, outage management, OTP-based auth, and service requests',
        '<strong>IT Portal:</strong> Team management, utility settings, access administration, and role-based guards',
        '<strong>Nx 20 Monorepo</strong> with lazy-loaded routing, shared component library, and Azure Pipelines CI/CD',
        'Real-time push notifications via <strong>Firebase FCM</strong>, interactive charts via <strong>ECharts & ApexCharts</strong>',
        '<strong>ngx-translate</strong> multi-language support and Google Maps API integration',
      ],
      tech: [
        'Angular 19',
        'Nx 20',
        'NgRx Signals',
        'PrimeNG 19',
        'ECharts',
        'Firebase',
        'BillDesk',
        'Azure Pipelines',
        'Jest',
        'Cypress',
      ],
      detail: {
        role: 'Full Stack Developer',
        timeline: 'May 2025 – Present',
        teamSize: '12–14 Engineers',
        metrics: [
          {
            icon: 'fas fa-database',
            value: '40%',
            label: 'DB Load Reduced',
            sub: 'Redis caching across all portals',
            color: 'linear-gradient(135deg,#10b981,#06b6d4)',
          },
          {
            icon: 'fas fa-layer-group',
            value: '3',
            label: 'Portals, 1 Codebase',
            sub: 'Nx 20 monorepo architecture',
            color: 'linear-gradient(135deg,#6366f1,#a855f7)',
          },
          {
            icon: 'fas fa-shipping-fast',
            value: '30%',
            label: 'Faster Releases',
            sub: 'Azure Pipelines CI/CD automation',
            color: 'linear-gradient(135deg,#f59e0b,#ef4444)',
          },
          {
            icon: 'fas fa-bell',
            value: '<1s',
            label: 'Notification Latency',
            sub: 'Firebase FCM push delivery',
            color: 'linear-gradient(135deg,#a855f7,#6366f1)',
          },
        ],
        architecture: [
          {
            icon: 'fas fa-cubes',
            layer: 'Nx Monorepo (3 Portals)',
            description:
              'Admin, Customer, and IT portals as separate Nx applications sharing a common UI component library and service layer — eliminating code duplication and enabling consistent design across all portals.',
            tech: [
              'Nx 20',
              'Angular 19',
              'Shared Libs',
              'Lazy-loaded Routing',
              'Module Federation',
            ],
          },
          {
            icon: 'fas fa-sync-alt',
            layer: 'State Management',
            description:
              'NgRx Signals with portal-scoped stores bootstrapped independently per portal. Granular reactive signals prevent cross-portal state leaks while sharing common domain models.',
            tech: [
              'NgRx Signals',
              'Signal Store',
              'RxJS',
              'Angular Signals',
              'Immutable State',
            ],
          },
          {
            icon: 'fas fa-server',
            layer: 'Backend APIs',
            description:
              'Node.js + Express RESTful APIs with JWT authentication and role-based authorization middleware. Redis caches high-frequency reads (tariff data, consumer summaries) to reduce DB load by 40%.',
            tech: [
              'Node.js',
              'Express',
              'JWT',
              'RBAC Middleware',
              'Redis',
              'MongoDB',
              'MySQL',
            ],
          },
          {
            icon: 'fas fa-plug',
            layer: 'Third-Party Integrations',
            description:
              'Firebase Cloud Messaging for real-time billing and outage push notifications. BillDesk payment gateway for online bill payments. ngx-translate for EN/ES switching. Google Maps API for outage zones.',
            tech: [
              'Firebase FCM',
              'BillDesk',
              'ngx-translate',
              'Google Maps API',
              'OTP Auth',
            ],
          },
        ],
        challenges: [
          {
            title: 'Multi-Portal Auth Isolation in a Monorepo',
            problem:
              'Three portals sharing one codebase needed completely isolated authentication state, separate login flows, and portal-specific RBAC guards without cross-contamination.',
            solution:
              'Architected NgRx Signals with portal-scoped store providers. Each portal bootstraps its own auth store slice with distinct token storage keys, route guards, and role-claim checks — sharing zero auth state across portals.',
          },
          {
            title: 'Real-Time Billing Notifications at Scale',
            problem:
              'Customers required instant push notifications for bill generation, payment confirmations, and outage alerts. Polling the API every few seconds was creating unsustainable server load.',
            solution:
              'Integrated Firebase Cloud Messaging with topic-based subscriptions per customer account and per utility zone. Server pushes events directly — delivering alerts with sub-1 second latency at zero ongoing polling cost.',
          },
          {
            title: 'Multi-Language UI Across 500+ Strings',
            problem:
              'Full English/Spanish language switching was needed across 3 portals with 500+ UI strings, without full page reloads and without duplicating translation files.',
            solution:
              'Implemented ngx-translate with per-locale lazy-loaded JSON chunks stored in the shared library. Language switching triggers an observable stream update — zero reload, instant swap across all three portals simultaneously.',
          },
        ],
      },
    },
    {
      icon: 'fas fa-map-marked-alt',
      title: 'GridVision — Intelligent Utility Operations Platform',
      client:
        'A leading electric utility company in the US — serving millions of customers',
      badge: 'Enterprise',
      featured: true,
      description:
        'A large-scale, enterprise-grade fullstack web application for a leading electric utility company in the US. Enables engineers to visualize, analyze, and manage electrical grid infrastructure in real time with interactive Mapbox maps, circuit tracing, DER project tracking, load forecasting, and grid studies.',
      highlights: [
        '<strong>Interactive Grid Map:</strong> Full-screen Mapbox GL workspace with custom drawing tools (Mapbox GL Draw), asset symbology layers, connectivity date filtering, and zone/circuit hierarchy navigation',
        '<strong>Circuit Connectivity Tracing:</strong> Trace upstream/downstream circuit paths from any device, view full device trees, and export connectivity reports',
        '<strong>Asset Management:</strong> Inspect and edit transformers, meters, conductors and devices — geometry, properties, history, and summary panels with geospatial precision',
        '<strong>Forecasting & DER Tracking:</strong> Asset-level load forecasts, GDG historical & forecasted data via amCharts, transformer-to-meter and transformer-to-DER project linkage',
        '<strong>Admin Panel:</strong> RBAC user management, bulk file upload, control curves, settings — secured with <strong>Okta SSO</strong> JWT middleware',
        '<strong>Backend:</strong> Express + TypeScript + Snowflake with Zod validation, Swagger/OpenAPI docs, Winston logging, Prometheus monitoring, Azure DevOps CI/CD',
      ],
      tech: [
        'Angular 19',
        'Mapbox GL JS',
        'Turf.js',
        'amCharts',
        'Node.js',
        'Snowflake',
        'Okta SSO',
        'TailwindCSS 4',
        'PrimeNG 19',
        'Azure DevOps',
        'Prometheus',
        'Zod',
      ],
      detail: {
        role: ' Full Stack Developer',
                timeline: '11 months (2024–2025)',
        teamSize: '15–17 Engineers',
        metrics: [
          {
            icon: 'fas fa-users',
            value: '15M+',
            label: 'Customers Covered',
            sub: "SCE's CA service territory",
            color: 'linear-gradient(135deg,#6366f1,#06b6d4)',
          },
          {
            icon: 'fas fa-bolt',
            value: '<3s',
            label: 'Circuit Tracing',
            sub: 'Trace 10K+ node paths instantly',
            color: 'linear-gradient(135deg,#f59e0b,#ef4444)',
          },
          {
            icon: 'fas fa-database',
            value: '40%',
            label: 'DB Load Reduced',
            sub: 'Redis API response caching',
            color: 'linear-gradient(135deg,#10b981,#06b6d4)',
          },
          {
            icon: 'fas fa-rocket',
            value: '<5min',
            label: 'CI/CD Deploy Time',
            sub: 'Azure DevOps pipelines',
            color: 'linear-gradient(135deg,#a855f7,#6366f1)',
          },
        ],
        architecture: [
          {
            icon: 'fas fa-map',
            layer: 'Interactive Map Frontend',
            description:
              'Angular 19 standalone components with full-screen Mapbox GL JS workspace. Custom drawing tools via Mapbox GL Draw, geospatial analysis via Turf.js, and amCharts for forecasting dashboards.',
            tech: [
              'Angular 19',
              'Mapbox GL JS',
              'Mapbox GL Draw',
              'Turf.js',
              'TailwindCSS 4',
              'PrimeNG 19',
              'amCharts',
            ],
          },
          {
            icon: 'fas fa-shield-alt',
            layer: 'Auth & Security',
            description:
              'Okta SSO enterprise authentication with custom Angular HTTP interceptors for token injection and silent refresh. Express JWT middleware validates all API routes with RBAC claim extraction.',
            tech: [
              'Okta SSO',
              'JWT',
              'RBAC Guards',
              'HTTP Interceptors',
              'Token Refresh',
            ],
          },
          {
            icon: 'fas fa-server',
            layer: 'Backend API Layer',
            description:
              'Express + TypeScript with Zod schema validation on every endpoint. Swagger/OpenAPI auto-generated docs, Winston structured logging, and Prometheus metrics for production observability.',
            tech: [
              'Node.js',
              'Express',
              'TypeScript',
              'Zod',
              'Swagger',
              'Winston',
              'Prometheus',
            ],
          },
          {
            icon: 'fas fa-database',
            layer: 'Data & Caching Layer',
            description:
              'Snowflake cloud data warehouse as the single source of truth for all grid asset data. Redis caches high-frequency API responses, reducing DB load by 40% and improving P95 response times.',
            tech: [
              'Snowflake',
              'Redis',
              'Recursive CTEs',
              'Indexed Queries',
              'Azure DevOps CI/CD',
            ],
          },
        ],
        challenges: [
          {
            title: 'Rendering 100K+ Grid Assets on a Live Map',
            problem:
              'Plotting every transformer, meter, conductor, and device on a Mapbox map simultaneously caused browser memory overflow and frame drops below 20fps.',
            solution:
              'Switched to vector tile layers with dynamic zoom-level LOD filtering, Mapbox feature clustering for dense areas, and lazy layer loading per circuit zone — achieving stable 60fps across the full grid.',
          },
          {
            title: 'Enterprise Okta SSO Without Vendor SDK',
            problem:
              'Integrating Okta SSO into a custom Angular + Express stack without an official SDK that matched the architecture, including token refresh and RBAC role extraction.',
            solution:
              'Built a custom Angular HTTP interceptor that injects Bearer tokens, silently refreshes on 401, and extracts role claims. Express middleware validates tokens, maps Okta groups to app roles, and injects user context into every request.',
          },
          {
            title: 'Complex Circuit Tracing Across Millions of Rows',
            problem:
              'Tracing electrical circuit connectivity (upstream/downstream paths) across a massive Snowflake graph of millions of device-relationship rows in real time was timing out at 30+ seconds.',
            solution:
              'Redesigned queries as recursive CTEs with indexed device-relationship joins and pre-computed adjacency caches for frequently traced circuits — bringing trace time to under 3 seconds for 10K+ node paths.',
          },
        ],
      },
    },

    {
      icon: 'fas fa-network-wired',
      title: 'Utility Load Forecasting & Network Simulation',
      client: 'Ericsson India Global Services',
      description:
        'A platform for utility network load forecasting and simulation — visualizing transformers, meters, and feeders in real time with scalable backend services.',
      highlights: [
        'Scalable backend services using Node.js, Express.js, and Snowflake',
        'Interactive real-time dashboards visualizing transformer and feeder data with Angular',
        'RESTful APIs for efficient data retrieval and business logic',
        'Collaborated with cross-functional teams to define API contracts and improve backend performance',
      ],
      tech: [
        'Angular',
        'Node.js',
        'Express.js',
        'Snowflake',
        'REST APIs',
        'MongoDB',
      ],
    },
    {
      icon: 'fas fa-broadcast-tower',
      title: 'Telecom Enterprise Application Suite',
      client: 'Ericsson India Global Services',
      description:
        'Suite of enterprise-grade applications for telecom operations — modular Angular frontends with optimized Node.js microservices for large-scale telecom infrastructure management.',
      highlights: [
        'Enhanced Angular frontend modules with TypeScript for telecom enterprise workflows',
        'Responsive UI with cross-browser compatibility and SCSS-based design system',
        'Optimized RESTful API data flows reducing latency',
        'Agile development with CI/CD pipelines and peer code reviews',
      ],
      tech: [
        'Angular',
        'TypeScript',
        'Node.js',
        'MongoDB',
        'MySQL',
        'SCSS',
        'Git',
      ],
    },
  ];

  aiCards: AiCard[] = [
    {
      number: '01',
      icon: 'fas fa-lightbulb',
      title: 'Architecture & Planning',
      description:
        'Use ChatGPT and Claude to brainstorm system designs, evaluate trade-offs, plan database schemas, and define API contracts before writing a single line of code.',
      tools: [
        { icon: 'fas fa-brain', label: 'ChatGPT' },
        { icon: 'fas fa-brain', label: 'Claude' },
      ],
    },
    {
      number: '02',
      icon: 'fas fa-code',
      title: 'Code Generation',
      description:
        'Leverage GitHub Copilot and Cursor AI for intelligent code completion, boilerplate generation, and context-aware suggestions — cutting development time by 30–40%.',
      tools: [
        { icon: 'fab fa-github', label: 'Copilot' },
        { icon: 'fas fa-terminal', label: 'Cursor' },
      ],
    },
    {
      number: '03',
      icon: 'fas fa-bug',
      title: 'Debugging & Review',
      description:
        'AI-assisted debugging to trace complex issues, review pull requests for bugs, security vulnerabilities, and performance bottlenecks before they hit production.',
      tools: [
        { icon: 'fas fa-brain', label: 'ChatGPT' },
        { icon: 'fab fa-github', label: 'Copilot' },
      ],
    },
    {
      number: '04',
      icon: 'fas fa-vial',
      title: 'Testing & Documentation',
      description:
        'Auto-generate unit tests, integration tests, and API documentation using AI prompts — ensuring comprehensive coverage with minimal manual effort.',
      tools: [
        { icon: 'fab fa-github', label: 'Copilot' },
        { icon: 'fas fa-brain', label: 'Claude' },
      ],
    },
  ];
}
