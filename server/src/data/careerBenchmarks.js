/**
 * Comprehensive benchmark definitions for tech careers.
 * Used for grounding AI analysis and providing deterministic demo mode.
 */
export const CAREER_BENCHMARKS = {
  'frontend-developer': {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    description: 'Designs and builds engaging, accessible, and high-performance client-side web applications using modern UI technologies.',
    avgSalary: '$75,000 - $115,000 / yr',
    marketOutlook: 'High Demand (16% projected growth)',
    estimatedPrepTime: '4 - 6 months',
    requiredSkills: [
      { name: 'HTML5 & Semantic Markup', targetLevel: 'Advanced', category: 'Foundation', priority: 'High', description: 'Semantic elements, accessibility (WCAG), SEO fundamentals' },
      { name: 'Modern CSS & Tailwind', targetLevel: 'Advanced', category: 'Foundation', priority: 'High', description: 'Flexbox, CSS Grid, animations, responsive design systems' },
      { name: 'JavaScript (ES6+)', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'Async/await, closures, prototypes, event loop, DOM manipulation' },
      { name: 'React & Component Architecture', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'Hooks, state management, context, component lifecycle' },
      { name: 'TypeScript', targetLevel: 'Intermediate', category: 'Core', priority: 'High', description: 'Type safety, generics, interfaces, union types' },
      { name: 'Git & GitHub Collaboration', targetLevel: 'Intermediate', category: 'Tooling', priority: 'High', description: 'Branching, PRs, merge conflict resolution, CI/CD basics' },
      { name: 'Web Performance & Optimization', targetLevel: 'Intermediate', category: 'Advanced', priority: 'Medium', description: 'Core Web Vitals, lazy loading, bundle analysis, caching' },
      { name: 'RESTful API & State Integration', targetLevel: 'Intermediate', category: 'Core', priority: 'High', description: 'Fetching, caching (TanStack Query), error handling, token auth' },
      { name: 'Testing (Jest / React Testing Library)', targetLevel: 'Intermediate', category: 'Advanced', priority: 'Medium', description: 'Unit testing, component rendering tests, mock handlers' },
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Foundation',
        duration: 'Weeks 1-4',
        estimatedHours: 40,
        topics: ['Semantic HTML5 & WAI-ARIA', 'Modern CSS, Flexbox & Grid', 'Responsive Design & Mobile-First Layouts', 'CSS Frameworks (Tailwind CSS)'],
        resources: [
          { name: 'MDN Web Docs: HTML & CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
          { name: 'Tailwind CSS Documentation', url: 'https://tailwindcss.com/docs' },
          { name: 'freeCodeCamp Responsive Web Design', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' }
        ],
        exercises: ['Build a responsive personal developer landing page', 'Replicate an accessible pricing table component'],
      },
      {
        phase: 2,
        title: 'Phase 2: Core Skills',
        duration: 'Weeks 5-10',
        estimatedHours: 60,
        topics: ['Modern JavaScript (ES6+), Scope & Closures', 'DOM Manipulation & Event Loop', 'Asynchronous JS, Promises & Fetch API', 'React Fundamentals & Hooks (useState, useEffect, useMemo)'],
        resources: [
          { name: 'JavaScript.info Guide', url: 'https://javascript.info' },
          { name: 'Official React Documentation', url: 'https://react.dev' },
          { name: 'Scrimba Modern JavaScript Course', url: 'https://scrimba.com' }
        ],
        exercises: ['Build a real-time Weather Forecast application using OpenWeather API', 'Create an interactive Kanban Task Board with persistent state'],
      },
      {
        phase: 3,
        title: 'Phase 3: Advanced Skills',
        duration: 'Weeks 11-14',
        estimatedHours: 45,
        topics: ['TypeScript with React', 'Global State Management (Zustand / Redux Toolkit)', 'Client-Side Routing & Protected Routes', 'Web Performance & Core Web Vitals'],
        resources: [
          { name: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
          { name: 'web.dev Performance Guide', url: 'https://web.dev/explore/fast' }
        ],
        exercises: ['Convert an existing React app to full TypeScript with strict type checking', 'Audit and optimize an application score to 95+ on Google Lighthouse'],
      },
      {
        phase: 4,
        title: 'Phase 4: Practical Projects',
        duration: 'Weeks 15-18',
        estimatedHours: 50,
        topics: ['Full-featured Portfolio Project', 'Authentication & OAuth integration', 'Deployment & CI/CD Pipelines (Vercel / Netlify)', 'Error Monitoring & Analytics'],
        resources: [
          { name: 'Vercel Deployment Docs', url: 'https://vercel.com/docs' },
          { name: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions' }
        ],
        exercises: ['Build and ship an end-to-end SaaS dashboard with charts, theme toggles, and live API feeds'],
      },
      {
        phase: 5,
        title: 'Phase 5: Job Readiness',
        duration: 'Weeks 19-20',
        estimatedHours: 25,
        topics: ['Frontend System Design Basics', 'Coding Interview Challenges (Array methods, DOM, debounce/throttle)', 'Resume Optimization & Portfolio Review', 'Mock Behavioral and Technical Interviews'],
        resources: [
          { name: 'GreatFrontEnd Interview Guide', url: 'https://www.greatfrontend.com' },
          { name: 'Frontend Mentor Community', url: 'https://www.frontendmentor.io' }
        ],
        exercises: ['Complete 10 core JavaScript/React interview coding problems', 'Conduct 2 peer mock interviews and publish portfolio website'],
      }
    ],
    projects: [
      {
        id: 'proj-fe-1',
        title: 'Interactive SaaS Analytics Dashboard',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Businesses need clean, real-time data visualisations to track key growth metrics, user churn, and sales pipelines without cluttered interfaces.',
        valueProposition: 'Demonstrates deep competence in React state management, complex data visualisation with Recharts, responsive layout grid systems, and dark/light theming.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Lucide React'],
        requiredSkills: ['React', 'JavaScript', 'Tailwind CSS', 'TypeScript'],
        deliverables: [
          'Responsive dashboard layout with collapsible navigation and quick-action bar',
          'Interactive revenue and user activity charts with time-range filtering',
          'Searchable, sortable, and paginated transaction table',
          'Dark and light mode with persistent user preference'
        ],
        improvements: ['Add live WebSocket data streaming for mock real-time metric spikes', 'Export reports to downloadable PDF/CSV format'],
        resumeBullets: [
          'Architected a responsive SaaS analytics dashboard in React & TypeScript featuring dynamic data visualisations and KPI tracking.',
          'Engineered optimized component rendering and data filtering across 1,000+ mock records, maintaining a steady 60 FPS UX.',
          'Integrated modular UI components with Tailwind CSS and Recharts, improving visual clarity and accessibility score to 98%.'
        ]
      },
      {
        id: 'proj-fe-2',
        title: 'Collaborative Workspace & Kanban Board',
        difficulty: 'Advanced',
        category: 'Advanced',
        problemStatement: 'Remote teams struggle to keep task dependencies visible and synchronized across multiple projects.',
        valueProposition: 'Showcases advanced state handling, drag-and-drop interactions, optimistic UI updates, and offline persistence.',
        techStack: ['React', 'Zustand', 'dnd-kit / HTML5 Drag and Drop', 'Tailwind CSS', 'LocalStorage'],
        requiredSkills: ['React', 'JavaScript', 'State Management', 'CSS & Tailwind'],
        deliverables: [
          'Multi-column kanban board with smooth drag-and-drop task movement',
          'Task modal with rich markdown description, subtasks, tags, and due dates',
          'Search, label filtering, and priority indicators',
          'Automated local storage synchronization with rollback on error'
        ],
        improvements: ['Add multi-user collaboration using Supabase Realtime or WebSockets', 'Add keyboard accessibility shortcuts for power users'],
        resumeBullets: [
          'Developed a fluid Kanban workflow platform with smooth drag-and-drop task organization and priority classification.',
          'Implemented modular state management using Zustand and persistent storage, eliminating redundant re-renders by 35%.',
          'Built accessible dialogs and keyboard navigation patterns compliant with WCAG 2.1 AA specifications.'
        ]
      },
      {
        id: 'proj-fe-3',
        title: 'Developer Resource Directory & Search Engine',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Beginner developers waste hours sifting through fragmented and outdated documentation to find verified tutorials.',
        valueProposition: 'Great portfolio entry that demonstrates API integration, search debouncing, client-side filtering, and clean UI polish.',
        techStack: ['React', 'Tailwind CSS', 'Fetch API', 'Vite'],
        requiredSkills: ['HTML5', 'CSS', 'JavaScript', 'React'],
        deliverables: [
          'Curated list of 100+ developer resources tagged by language and difficulty',
          'Instant debounce search with autocomplete filter tags',
          'Bookmarking feature allowing users to curate personal learning kits',
          'One-click link copy and social share card preview'
        ],
        improvements: ['Add user voting and submission moderation flow', 'Include dark-mode code snippet previewer'],
        resumeBullets: [
          'Built a developer resource discovery portal with instant debounced filtering across 100+ curated programming assets.',
          'Designed clean responsive layout using Tailwind CSS with mobile-first usability and zero layout shift.',
          'Implemented client-side bookmarking and local storage persistence for custom student resource kits.'
        ]
      }
    ]
  },
  'backend-developer': {
    id: 'backend-developer',
    title: 'Backend Developer',
    description: 'Architects robust server-side APIs, database systems, authentication, and scalable microservices powering web applications.',
    avgSalary: '$80,000 - $125,000 / yr',
    marketOutlook: 'Very High Demand (18% projected growth)',
    estimatedPrepTime: '4 - 6 months',
    requiredSkills: [
      { name: 'Node.js / Python / Java Core', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'Server runtimes, concurrency, event loops, memory management' },
      { name: 'RESTful API Design & OpenAPI', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'HTTP verbs, status codes, payload validation, versioning' },
      { name: 'Relational Databases (PostgreSQL/MySQL)', targetLevel: 'Advanced', category: 'Database', priority: 'Critical', description: 'Schema design, indexing, foreign keys, normalization, joins' },
      { name: 'NoSQL Databases (MongoDB/Redis)', targetLevel: 'Intermediate', category: 'Database', priority: 'High', description: 'Document stores, key-value caching, session storage' },
      { name: 'Authentication & Security (JWT, OAuth)', targetLevel: 'Advanced', category: 'Security', priority: 'Critical', description: 'Bcrypt hashing, refresh tokens, role-based access control (RBAC), CORS, rate limiting' },
      { name: 'Git & Linux Command Line', targetLevel: 'Intermediate', category: 'Tooling', priority: 'High', description: 'Bash scripting, file permissions, SSH, systemctl' },
      { name: 'Docker & Containerization', targetLevel: 'Intermediate', category: 'DevOps', priority: 'High', description: 'Dockerfiles, multi-stage builds, docker-compose orchestration' },
      { name: 'API Testing (Postman / Jest / Supertest)', targetLevel: 'Intermediate', category: 'Quality', priority: 'High', description: 'Integration tests, mock databases, automated test suites' }
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Foundation',
        duration: 'Weeks 1-4',
        estimatedHours: 40,
        topics: ['Node.js Runtime & Event Loop', 'HTTP/HTTPS Protocol Fundamentals', 'Asynchronous Programming & Error Handling', 'Express.js Framework Setup & Middleware'],
        resources: [
          { name: 'Node.js Official Documentation', url: 'https://nodejs.org/docs/latest/api/' },
          { name: 'Express.js Guide', url: 'https://expressjs.com' }
        ],
        exercises: ['Build a lightweight CLI tool in Node.js', 'Create an Express CRUD server with custom logging middleware']
      },
      {
        phase: 2,
        title: 'Phase 2: Core Skills',
        duration: 'Weeks 5-10',
        estimatedHours: 65,
        topics: ['SQL & Relational Database Design (PostgreSQL)', 'ORM/Query Builders (Prisma / Knex / Mongoose)', 'Secure User Authentication (JWT, bcrypt, cookie storage)', 'Input Validation & Sanitization (Zod / Joi)'],
        resources: [
          { name: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com' },
          { name: 'Prisma ORM Docs', url: 'https://www.prisma.io/docs' }
        ],
        exercises: ['Design a normalized relational e-commerce database schema with indexes', 'Build an authentication microservice with refresh tokens and RBAC']
      },
      {
        phase: 3,
        title: 'Phase 3: Advanced Skills',
        duration: 'Weeks 11-14',
        estimatedHours: 50,
        topics: ['Caching strategies with Redis', 'Message Queues & Background Workers (BullMQ / RabbitMQ)', 'API Rate Limiting & Helmet Security Headers', 'Automated Integration Testing with Supertest'],
        resources: [
          { name: 'Redis University & Docs', url: 'https://redis.io/docs' },
          { name: 'OWASP Backend Security Top 10', url: 'https://owasp.org/www-project-api-security/' }
        ],
        exercises: ['Implement a Redis cache layer reducing query latency by 80%', 'Write a comprehensive integration test suite with 85%+ code coverage']
      },
      {
        phase: 4,
        title: 'Phase 4: Practical Projects',
        duration: 'Weeks 15-18',
        estimatedHours: 50,
        topics: ['Production Docker Containerization', 'Cloud Deployment (Render / AWS / Fly.io)', 'Structured Logging (Winston) & Error Tracking', 'Database Migrations & Seeders'],
        resources: [
          { name: 'Docker Get Started Guide', url: 'https://docs.docker.com/get-started/' },
          { name: 'Fly.io Node Documentation', url: 'https://fly.io/docs/languages-and-frameworks/node/' }
        ],
        exercises: ['Deploy a containerized production API with continuous deployment on GitHub Actions']
      },
      {
        phase: 5,
        title: 'Phase 5: Job Readiness',
        duration: 'Weeks 19-20',
        estimatedHours: 25,
        topics: ['System Design Basics (Scaling, Load Balancers, Sharding)', 'Data Structures & Algorithms in Backend Context', 'Swagger/OpenAPI Documentation Standards', 'Technical Mock Interviews'],
        resources: [
          { name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
          { name: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap' }
        ],
        exercises: ['Design a URL shortener system architecture diagram', 'Publish interactive OpenAPI/Swagger docs for personal projects']
      }
    ],
    projects: [
      {
        id: 'proj-be-1',
        title: 'Secure Multi-Tenant Auth & Role Engine',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Startups require enterprise-grade authorization and authentication with granular permissions without reinventing security protocols.',
        valueProposition: 'Proves high proficiency in password hashing, token rotation, CSRF protection, rate limiting, and hierarchical role-based permissions.',
        techStack: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'JWT', 'Docker'],
        requiredSkills: ['Node.js', 'SQL', 'Authentication', 'Security'],
        deliverables: [
          'Signup, login, email verification, and password reset endpoints',
          'Access and refresh token rotation with Redis revocation blocklist',
          'Role-based middleware (Admin, Manager, Member) with audit logging',
          'Docker Compose setup for zero-friction local development'
        ],
        improvements: ['Add multi-factor authentication (TOTP/authenticator app)', 'Add OAuth2 Google & GitHub sign-in'],
        resumeBullets: [
          'Engineered a secure multi-tenant authentication service handling token rotation, bcrypt hashing, and Redis-backed session revocation.',
          'Built custom RBAC middleware enforcing granular permission policies across 15+ protected REST endpoints.',
          'Containerized backend services with Docker Compose, reducing local developer onboarding time to under 2 minutes.'
        ]
      },
      {
        id: 'proj-be-2',
        title: 'High-Throughput E-Commerce Order API & Queue Worker',
        difficulty: 'Advanced',
        category: 'Advanced',
        problemStatement: 'Flash sales generate sudden spikes in order placements that overwhelm single relational database transactions.',
        valueProposition: 'Demonstrates distributed system design, asynchronous message queues, atomic database operations, and idempotency.',
        techStack: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Prisma', 'Jest'],
        requiredSkills: ['Node.js', 'Database Architecture', 'Redis', 'API Design'],
        deliverables: [
          'Order placement endpoint with schema validation and idempotency keys',
          'Background message queue worker processing inventory reservation and invoicing',
          'ACID transaction guarantees preventing stock overselling',
          'Stress test report proving resilience under 500 concurrent requests/sec'
        ],
        improvements: ['Add webhooks notifying external third-party payment gateways', 'Add Prometheus metrics exporter'],
        resumeBullets: [
          'Developed an asynchronous order processing pipeline using BullMQ and Redis, offloading heavy DB writes to background workers.',
          'Ensured data consistency and prevented inventory race conditions using PostgreSQL ACID transactions and row-level locking.',
          'Achieved 99.8% test coverage across core payment and inventory business logic with Supertest and Jest.'
        ]
      },
      {
        id: 'proj-be-3',
        title: 'RESTful Bookmarking & Content Scraper API',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Knowledge workers need an automated API to save URLs, extract OpenGraph metadata, and tag articles for fast searching.',
        valueProposition: 'Solid introductory project showing clean REST patterns, web scraping, and database indexing.',
        techStack: ['Node.js', 'Express', 'SQLite/PostgreSQL', 'Cheerio'],
        requiredSkills: ['Node.js', 'JavaScript', 'SQL', 'REST API'],
        deliverables: [
          'Endpoints to store links, retrieve by tags, and auto-parse OG image/title',
          'Full-text search query across saved articles',
          'Clean OpenAPI/Swagger interactive documentation UI'
        ],
        improvements: ['Add scheduled background jobs checking for broken links', 'Export bookmarks to JSON/HTML format'],
        resumeBullets: [
          'Created a REST API that extracts OpenGraph metadata from user-submitted URLs using Cheerio and stores structured records in SQL.',
          'Integrated full-text search indexing, cutting query lookup times for tagged bookmarks by 40%.',
          'Documented all endpoints using Swagger/OpenAPI 3.0 specification for seamless client consumption.'
        ]
      }
    ]
  },
  'fullstack-developer': {
    id: 'fullstack-developer',
    title: 'Full Stack Developer',
    description: 'Bridges user experience and backend architecture, building complete, production-ready web platforms from database to UI.',
    avgSalary: '$85,000 - $130,000 / yr',
    marketOutlook: 'Exceptionally High Demand (20% projected growth)',
    estimatedPrepTime: '5 - 7 months',
    requiredSkills: [
      { name: 'JavaScript & TypeScript (Full Spectrum)', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'End-to-end language mastery across client and server' },
      { name: 'React & Modern Frontend Architecture', targetLevel: 'Advanced', category: 'Frontend', priority: 'Critical', description: 'Component state, caching, UI design systems' },
      { name: 'Node.js & Server Frameworks (Express / Next.js)', targetLevel: 'Advanced', category: 'Backend', priority: 'Critical', description: 'Server-side logic, API routing, server actions' },
      { name: 'Databases (PostgreSQL & MongoDB)', targetLevel: 'Intermediate', category: 'Database', priority: 'Critical', description: 'Relational modeling, ORMs, aggregation pipelines' },
      { name: 'Authentication & Session Handling', targetLevel: 'Advanced', category: 'Security', priority: 'High', description: 'JWT, OAuth, session management, secure cookies' },
      { name: 'Docker & Deployment Workflows', targetLevel: 'Intermediate', category: 'DevOps', priority: 'Medium', description: 'Containers, cloud hosting, environment configuration' }
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Full-Stack Foundations',
        duration: 'Weeks 1-4',
        estimatedHours: 45,
        topics: ['HTML5/Tailwind UI', 'Modern JavaScript (ES6+)', 'Node.js basics and Express REST API', 'Client-Server Communication & CORS'],
        resources: [
          { name: 'The Odin Project Full Stack Path', url: 'https://www.theodinproject.com' },
          { name: 'Full Stack Open (University of Helsinki)', url: 'https://fullstackopen.com' }
        ],
        exercises: ['Build a full-stack Guestbook app with Express backend and React frontend']
      },
      {
        phase: 2,
        title: 'Phase 2: Database & Data Modeling',
        duration: 'Weeks 5-10',
        estimatedHours: 65,
        topics: ['PostgreSQL Database Architecture', 'Prisma ORM integration', 'React state management with TanStack Query', 'Token-based authentication flow'],
        resources: [
          { name: 'Prisma Getting Started', url: 'https://www.prisma.io' },
          { name: 'TanStack Query Documentation', url: 'https://tanstack.com/query/latest' }
        ],
        exercises: ['Build an authenticated Blog platform with rich text editor and image uploads']
      },
      {
        phase: 3,
        title: 'Phase 3: Real-Time & Advanced Features',
        duration: 'Weeks 11-15',
        estimatedHours: 60,
        topics: ['WebSockets & Real-time bidirectional events', 'Payment Gateway Integration (Stripe)', 'Role-based access controls', 'Performance tuning & caching'],
        resources: [
          { name: 'Socket.io Documentation', url: 'https://socket.io/docs/v4/' },
          { name: 'Stripe API Reference', url: 'https://stripe.com/docs/api' }
        ],
        exercises: ['Implement a real-time collaborative workspace with notification feeds']
      },
      {
        phase: 4,
        title: 'Phase 4: Capstone SaaS Platform',
        duration: 'Weeks 16-20',
        estimatedHours: 60,
        topics: ['Full-stack SaaS Deployment', 'Dockerized microservices', 'CI/CD pipeline with GitHub Actions', 'Monitoring and Analytics'],
        resources: [
          { name: 'Docker Docs', url: 'https://docs.docker.com' },
          { name: 'Render Cloud Deployment', url: 'https://render.com/docs' }
        ],
        exercises: ['Ship a complete SaaS product with landing page, billing, onboarding, and dashboard']
      },
      {
        phase: 5,
        title: 'Phase 5: Job Readiness',
        duration: 'Weeks 21-22',
        estimatedHours: 25,
        topics: ['Full-stack System Design Interview Prep', 'Live Coding Exercises', 'GitHub Portfolio Polish', 'Resume Bullet Optimization'],
        resources: [
          { name: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org' }
        ],
        exercises: ['Conduct 3 full mock interviews and submit portfolio for senior engineer review']
      }
    ],
    projects: [
      {
        id: 'proj-fs-1',
        title: 'Modern Event Booking & Ticketing SaaS',
        difficulty: 'Advanced',
        category: 'Advanced',
        problemStatement: 'Event organizers need an integrated platform to create events, sell tickets, manage attendees, and view analytics.',
        valueProposition: 'Comprehensive full-stack demo showcasing real transactions, ticket generation, database locking, and responsive client UX.',
        techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Stripe'],
        requiredSkills: ['React', 'Node.js', 'SQL', 'Authentication', 'API Integration'],
        deliverables: [
          'Public event discovery catalog with dynamic search and category filters',
          'Checkout workflow with mock Stripe test card processing and ticket QR code generation',
          'Organizer dashboard displaying ticket sales revenue and attendee attendance check-in',
          'JWT authentication with Google OAuth integration'
        ],
        improvements: ['Add email notifications via Resend/SendGrid', 'Add seat-selection map visualizer'],
        resumeBullets: [
          'Engineered a full-stack event ticketing platform with React, Node.js, and PostgreSQL, supporting automated ticket checkout workflows.',
          'Integrated secure payment processing using Stripe API and webhooks with ACID transaction guarantees against duplicate bookings.',
          'Built an organizer analytics portal with Recharts and Tailwind CSS, tracking event sales and visitor conversion rates.'
        ]
      },
      {
        id: 'proj-fs-2',
        title: 'Developer Feedback & Bug Tracking Hub',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Software teams need a simple, self-hosted bug tracker to collect user feedback, triage issues, and update roadmaps.',
        valueProposition: 'Highlights real-world enterprise CRUD, status transitions, role permissions, and clean component architecture.',
        techStack: ['React', 'Node.js', 'Express', 'MongoDB / PostgreSQL', 'Tailwind CSS'],
        requiredSkills: ['React', 'Node.js', 'Database', 'Git'],
        deliverables: [
          'Public feedback board where users submit ideas and upvote existing tickets',
          'Admin triage console with status lifecycle (Backlog, In Progress, Resolved)',
          'User activity timeline and comment threading system',
          'CSV data export functionality for bug reports'
        ],
        improvements: ['Add Slack / Discord notification webhooks', 'Include image attachment previews'],
        resumeBullets: [
          'Created an end-to-end issue tracking application supporting feedback upvoting, markdown descriptions, and status lifecycle management.',
          'Implemented optimistic UI state updates for immediate vote feedback, synchronizing with backend APIs asynchronously.',
          'Secured endpoints using JWT auth and role verification, separating standard user capabilities from team admin workflows.'
        ]
      },
      {
        id: 'proj-fs-3',
        title: 'Personal Finance & Subscription Tracker',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Individuals struggle to track recurring software subscriptions, bill renewal dates, and monthly discretionary spending.',
        valueProposition: 'Great for proving solid fundamentals in forms, date calculations, category aggregates, and database persistence.',
        techStack: ['React', 'Node.js', 'Express', 'SQLite/PostgreSQL', 'Tailwind CSS'],
        requiredSkills: ['React', 'JavaScript', 'HTML/CSS', 'Node.js'],
        deliverables: [
          'Subscription card manager with billing cycle countdowns (monthly/yearly)',
          'Monthly spend breakdown chart by category (Entertainment, Utility, Work)',
          'Alert banner for upcoming renewals in the next 7 days'
        ],
        improvements: ['Add currency conversion rates via free API', 'Export monthly spending summaries'],
        resumeBullets: [
          'Built a subscription management dashboard calculating recurring expense aggregates and renewal calendar alerts.',
          'Designed modular React components with Tailwind CSS, achieving 100% responsiveness on mobile and desktop viewports.',
          'Developed Express REST endpoints for expense logging with input validation and SQLite persistence.'
        ]
      }
    ]
  },
  'ai-ml-engineer': {
    id: 'ai-ml-engineer',
    title: 'AI / Machine Learning Engineer',
    description: 'Builds, fine-tunes, and deploys intelligent models, LLM pipelines, RAG systems, and data-driven algorithms to solve complex automation problems.',
    avgSalary: '$90,000 - $145,000 / yr',
    marketOutlook: 'Extreme Demand (28% projected growth)',
    estimatedPrepTime: '6 - 8 months',
    requiredSkills: [
      { name: 'Python Core & Scientific Libraries', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'NumPy, Pandas, vectorized calculations, OOP in Python' },
      { name: 'Machine Learning Fundamentals', targetLevel: 'Advanced', category: 'Theory', priority: 'Critical', description: 'Supervised vs unsupervised learning, regression, classification, clustering, metrics (F1, AUC, RMSE)' },
      { name: 'Deep Learning & Frameworks (PyTorch/TensorFlow)', targetLevel: 'Intermediate', category: 'Deep Learning', priority: 'Critical', description: 'Neural networks, backprop, embeddings, transformer architectures' },
      { name: 'LLMs, Prompt Engineering & RAG Pipelines', targetLevel: 'Advanced', category: 'GenAI', priority: 'Critical', description: 'LangChain/LlamaIndex, vector databases (Chroma, Pinecone), embeddings, chunking' },
      { name: 'Data Preprocessing & Feature Engineering', targetLevel: 'Advanced', category: 'Data', priority: 'High', description: 'Handling missing values, scaling, one-hot encoding, outlier detection' },
      { name: 'Model Serving & API Deployment (FastAPI/Docker)', targetLevel: 'Intermediate', category: 'Deployment', priority: 'High', description: 'REST APIs for inference, batch processing, Docker containers, latency optimization' },
      { name: 'Version Control & Experiment Tracking', targetLevel: 'Intermediate', category: 'Tooling', priority: 'Medium', description: 'Weights & Biases, MLflow, Git, data lineage' }
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Math & Python Foundations',
        duration: 'Weeks 1-4',
        estimatedHours: 45,
        topics: ['Linear Algebra & Matrix Operations', 'Probability & Statistics for ML', 'Python for Data Science (NumPy, Pandas, Matplotlib)'],
        resources: [
          { name: '3Blue1Brown Essence of Linear Algebra', url: 'https://www.3blue1brown.com' },
          { name: 'Kaggle Python & Pandas Tutorials', url: 'https://www.kaggle.com/learn' }
        ],
        exercises: ['Perform exploratory data analysis (EDA) on a 50,000-row tabular dataset with statistical summaries']
      },
      {
        phase: 2,
        title: 'Phase 2: Classical Machine Learning',
        duration: 'Weeks 5-10',
        estimatedHours: 65,
        topics: ['Scikit-Learn Workflows', 'Supervised Learning (Random Forest, XGBoost, Logistic Regression)', 'Unsupervised Learning (K-Means, PCA)', 'Cross-Validation & Hyperparameter Tuning'],
        resources: [
          { name: 'Scikit-Learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
          { name: 'StatQuest with Josh Starmer', url: 'https://statquest.org' }
        ],
        exercises: ['Train, evaluate, and tune a customer churn predictor with ROC-AUC analysis']
      },
      {
        phase: 3,
        title: 'Phase 3: Deep Learning & Neural Networks',
        duration: 'Weeks 11-15',
        estimatedHours: 60,
        topics: ['PyTorch Fundamentals & Tensors', 'Computer Vision basics (CNNs) & NLP (RNNs/Transformers)', 'Attention Mechanism & Hugging Face Transformers'],
        resources: [
          { name: 'PyTorch Official Tutorials', url: 'https://pytorch.org/tutorials/' },
          { name: 'Hugging Face NLP Course', url: 'https://huggingface.co/learn/nlp-course' }
        ],
        exercises: ['Fine-tune a Hugging Face BERT model for multi-class customer intent classification']
      },
      {
        phase: 4,
        title: 'Phase 4: LLMs, RAG & Production Deployment',
        duration: 'Weeks 16-20',
        estimatedHours: 65,
        topics: ['Retrieval-Augmented Generation (RAG)', 'Vector Databases & Similarity Search', 'FastAPI Model Serving', 'Dockerization & Cloud Deployment'],
        resources: [
          { name: 'LangChain Documentation', url: 'https://python.langchain.com' },
          { name: 'FastAPI Documentation', url: 'https://fastapi.tiangolo.com' }
        ],
        exercises: ['Build and deploy a RAG documentation assistant answering questions from custom PDFs']
      },
      {
        phase: 5,
        title: 'Phase 5: Job Readiness',
        duration: 'Weeks 21-22',
        estimatedHours: 25,
        topics: ['ML System Design Interviews', 'Coding Data Structures in Python', 'Writing Technical Project Writeups', 'Mock Interviews'],
        resources: [
          { name: 'Chip Huyen Machine Learning System Design', url: 'https://huyenchip.com' }
        ],
        exercises: ['Draft a complete ML system design doc for a recommendation system']
      }
    ],
    projects: [
      {
        id: 'proj-ai-1',
        title: 'Multi-Document Contextual RAG Knowledge Assistant',
        difficulty: 'Advanced',
        category: 'Advanced',
        problemStatement: 'Engineers waste hours searching through hundreds of internal PDF manuals and architectural design records to locate specific protocols.',
        valueProposition: 'Directly showcases modern generative AI skills: embeddings, semantic chunking, vector indexing, reranking, and hallucination guardrails.',
        techStack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Gemini / OpenAI API', 'Docker'],
        requiredSkills: ['Python', 'LLMs', 'Vector Databases', 'FastAPI'],
        deliverables: [
          'Document ingestion pipeline with semantic chunking and metadata preservation',
          'Vector index storing document embeddings in ChromaDB',
          'FastAPI query endpoint with citation tracking (source file and page number)',
          'Evaluation script measuring retrieval precision and answer relevancy'
        ],
        improvements: ['Add hybrid BM25 + dense semantic vector search', 'Add streaming tokens for live chat UI'],
        resumeBullets: [
          'Engineered a production-ready RAG application using FastAPI and ChromaDB to perform semantic question-answering over 500+ pages of documentation.',
          'Implemented recursive text chunking and similarity threshold filters, improving context retrieval precision by 27%.',
          'Containerized the pipeline with Docker and added source citation attribution, eliminating ungrounded LLM hallucinations.'
        ]
      },
      {
        id: 'proj-ai-2',
        title: 'Predictive Customer Churn Analysis & Model Serving',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Subscription businesses suffer high churn because they cannot identify disengaged users before subscription cancellation happens.',
        valueProposition: 'Demonstrates end-to-end classical ML lifecycle: EDA, feature engineering, XGBoost modeling, explainability (SHAP), and API serving.',
        techStack: ['Python', 'Pandas', 'Scikit-Learn', 'XGBoost', 'SHAP', 'FastAPI'],
        requiredSkills: ['Python', 'Machine Learning', 'Data Preprocessing', 'API Design'],
        deliverables: [
          'Jupyter notebook with comprehensive EDA, correlation matrices, and feature scaling',
          'Trained XGBoost classification pipeline achieving 0.89 ROC-AUC score',
          'SHAP explanation plots detailing top feature drivers per user prediction',
          'FastAPI endpoint delivering sub-50ms probability predictions'
        ],
        improvements: ['Integrate MLflow for experiment tracking and model registry', 'Add automated drift detection'],
        resumeBullets: [
          'Trained and optimized an XGBoost customer churn model on 70,000 customer records, achieving an 0.89 ROC-AUC score.',
          'Engineered 12 behavioral engagement features and visualized model predictions using SHAP values for business explainability.',
          'Deployed model inference API with FastAPI and Pydantic validation, achieving sub-50ms response times for batch scoring.'
        ]
      },
      {
        id: 'proj-ai-3',
        title: 'Smart Resume & Job Description Matcher',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Students struggle to understand how closely their resumes match specific job descriptions before applying.',
        valueProposition: 'Great portfolio project demonstrating text processing, TF-IDF / Cosine Similarity, and skill keyword extraction.',
        techStack: ['Python', 'NLTK / SpaCy', 'Scikit-Learn', 'Streamlit / Flask'],
        requiredSkills: ['Python', 'NLP', 'Data Science'],
        deliverables: [
          'Text parser extracting technical skills from uploaded resumes',
          'Cosine similarity comparison against target job posting',
          'Visual breakdown of matched vs missing job requirements'
        ],
        improvements: ['Use sentence transformers for semantic similarity', 'Export formatted recommendations'],
        resumeBullets: [
          'Created a resume-to-job matching tool utilizing SpaCy entity recognition and TF-IDF cosine similarity scoring.',
          'Extracted and classified technical skill proficiencies, providing instant skill-gap feedback to job applicants.',
          'Built an interactive dashboard allowing students to test resume revisions and track percentage match improvements.'
        ]
      }
    ]
  },
  'data-analyst': {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'Transforms raw business data into actionable insights, dashboards, and strategic recommendations using SQL, Python, and BI tools.',
    avgSalary: '$70,000 - $105,000 / yr',
    marketOutlook: 'High Demand (15% projected growth)',
    estimatedPrepTime: '3 - 5 months',
    requiredSkills: [
      { name: 'Advanced SQL & Data Warehousing', targetLevel: 'Advanced', category: 'Core', priority: 'Critical', description: 'Window functions, CTEs, subqueries, query performance optimization' },
      { name: 'Python for Data Analysis (Pandas, NumPy)', targetLevel: 'Intermediate', category: 'Core', priority: 'Critical', description: 'Data wrangling, cleaning, exploratory analysis' },
      { name: 'Data Visualization & BI Tools (Tableau / PowerBI)', targetLevel: 'Advanced', category: 'Visualization', priority: 'Critical', description: 'Interactive dashboards, storytelling with charts, KPI cards' },
      { name: 'Statistical Thinking & A/B Testing', targetLevel: 'Intermediate', category: 'Theory', priority: 'High', description: 'Hypothesis testing, p-values, sample size determination, confidence intervals' },
      { name: 'Excel / Google Sheets for Analysis', targetLevel: 'Advanced', category: 'Core', priority: 'High', description: 'Pivot tables, VLOOKUP/XLOOKUP, index-match, financial modeling' },
      { name: 'Communication & Business Storytelling', targetLevel: 'Advanced', category: 'Soft Skill', priority: 'High', description: 'Translating technical queries into executive-ready business insights' }
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Spreadsheets & SQL Foundations',
        duration: 'Weeks 1-4',
        estimatedHours: 40,
        topics: ['Advanced Excel Functions & Pivot Tables', 'Relational Database Fundamentals', 'Core SQL: SELECT, WHERE, GROUP BY, HAVING, JOINS'],
        resources: [
          { name: 'Mode Analytics SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
          { name: 'SQLBolt Interactive Lessons', url: 'https://sqlbolt.com' }
        ],
        exercises: ['Query a sample sales database to find top customers and revenue by region']
      },
      {
        phase: 2,
        title: 'Phase 2: Advanced SQL & Data Wrangling',
        duration: 'Weeks 5-8',
        estimatedHours: 50,
        topics: ['SQL Window Functions (ROW_NUMBER, RANK, LAG/LEAD)', 'Common Table Expressions (CTEs)', 'Python Data Wrangling with Pandas', 'Data Cleaning and Deduplication'],
        resources: [
          { name: 'LeetCode Database Problems', url: 'https://leetcode.com/problemset/database/' },
          { name: 'Real Python Pandas Guide', url: 'https://realpython.com/pandas-python-explore/' }
        ],
        exercises: ['Solve 25 medium SQL query interview challenges', 'Clean a messy 10,000-row real estate dataset with Pandas']
      },
      {
        phase: 3,
        title: 'Phase 3: Visual Storytelling & BI Dashboards',
        duration: 'Weeks 9-12',
        estimatedHours: 45,
        topics: ['Dashboard Architecture & User Journey', 'Interactive Filters, Parameters & Calculated Fields', 'Data Storytelling & Executive Summaries'],
        resources: [
          { name: 'Tableau Public Learning', url: 'https://public.tableau.com' },
          { name: 'Storytelling with Data Book/Blog', url: 'https://www.storytellingwithdata.com' }
        ],
        exercises: ['Build an executive sales performance dashboard with interactive drill-downs']
      },
      {
        phase: 4,
        title: 'Phase 4: Practical Business Case Studies',
        duration: 'Weeks 13-16',
        estimatedHours: 45,
        topics: ['Cohort Analysis & Customer Lifetime Value (LTV)', 'A/B Test Design and Analysis', 'Building End-to-End Analytics Portfolio Projects'],
        resources: [
          { name: 'Kaggle Datasets Hub', url: 'https://www.kaggle.com/datasets' }
        ],
        exercises: ['Conduct a full customer cohort retention analysis on e-commerce transaction data']
      },
      {
        phase: 5,
        title: 'Phase 5: Job Readiness',
        duration: 'Weeks 17-18',
        estimatedHours: 20,
        topics: ['SQL Technical Interview Practice', 'Portfolio Presentation & Case Study Walkthroughs', 'Resume Tailoring for Business Roles'],
        resources: [
          { name: 'StrataScratch Data Science & Analyst Practice', url: 'https://www.stratascratch.com' }
        ],
        exercises: ['Record a 5-minute video walkthrough explaining a portfolio dashboard insight']
      }
    ],
    projects: [
      {
        id: 'proj-da-1',
        title: 'E-Commerce Customer Retention & Cohort Dashboard',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Marketing teams need to understand repeat purchase behavior and customer churn across monthly registration cohorts.',
        valueProposition: 'Direct evidence of advanced SQL mastery (window functions, CTEs) and cohort matrix visualization.',
        techStack: ['SQL (PostgreSQL)', 'Python', 'Pandas', 'Seaborn / Tableau'],
        requiredSkills: ['SQL', 'Python', 'Data Visualization', 'Statistics'],
        deliverables: [
          'SQL queries computing month-over-month retention rates and repeat purchase frequencies',
          'Cohort heatmap visualizing user retention drop-offs over a 12-month window',
          'Executive summary memo highlighting key retention churn points and revenue impact'
        ],
        improvements: ['Calculate Customer Lifetime Value (CLV) predictions', 'Add segmentation by marketing channel'],
        resumeBullets: [
          'Performed cohort retention analysis across 120,000 transactions using advanced SQL CTEs and window functions.',
          'Identified a 23% drop-off in month-2 customer engagement, providing actionable recommendations to marketing leadership.',
          'Built an interactive retention heatmap in Python and Tableau, streamlining monthly executive KPI reporting.'
        ]
      },
      {
        id: 'proj-da-2',
        title: 'Product Pricing & Market Basket Analysis',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Retailers miss cross-sell revenue opportunities because they do not understand which products are frequently bought together.',
        valueProposition: 'Demonstrates association rule mining, data aggregation, and actionable commercial recommendations.',
        techStack: ['Python', 'Pandas', 'Mlxtend', 'Matplotlib'],
        requiredSkills: ['Python', 'Data Analysis', 'Statistics'],
        deliverables: [
          'Data pipeline preprocessing 50,000 grocery store shopping baskets',
          'Apriori association rule model identifying top support, confidence, and lift item pairs',
          'Visual network graph of correlated product purchases'
        ],
        improvements: ['Add dynamic pricing simulator based on bundle elasticity', 'Export recommendations into Excel tables'],
        resumeBullets: [
          'Analyzed 50,000 retail transactions using the Apriori algorithm to uncover high-affinity product bundle pairings.',
          'Synthesized findings into an executive presentation that proposed 4 product bundle promotions, projecting a 12% AOV increase.',
          'Automated data cleaning and outlier removal scripts in Python, reducing data prep time by 60%.'
        ]
      },
      {
        id: 'proj-da-3',
        title: 'Global Tech Salary & Remote Work Trends Report',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Job seekers lack transparent data on how compensation scales across company sizes, locations, and experience tiers.',
        valueProposition: 'Clean exploratory data analysis project demonstrating distribution analysis, histograms, and clear presentation.',
        techStack: ['Python', 'Pandas', 'Plotly / Excel'],
        requiredSkills: ['Python', 'Excel', 'Data Visualization'],
        deliverables: [
          'Exploratory data analysis report detailing median tech salaries by experience level',
          'Interactive salary comparison visualizer filtering by job role and remote status',
          'Key takeaway summary on remote vs hybrid pay differentials'
        ],
        improvements: ['Include cost-of-living normalization index', 'Publish as an interactive web article'],
        resumeBullets: [
          'Conducted exploratory data analysis on 8,000 verified tech salary records across 45 countries.',
          'Created interactive Plotly visualizations illustrating compensation distribution by remote vs onsite work arrangement.',
          'Published findings with summary statistics and documented all analytical steps on GitHub.'
        ]
      }
    ]
  },
  'cybersecurity-analyst': {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    description: 'Safeguards organizational networks, cloud systems, and data assets against unauthorized access, cyber threats, and vulnerabilities.',
    avgSalary: '$82,000 - $128,000 / yr',
    marketOutlook: 'Extreme Demand (32% projected growth)',
    estimatedPrepTime: '5 - 7 months',
    requiredSkills: [
      { name: 'Computer Networking & Protocols', targetLevel: 'Advanced', category: 'Foundation', priority: 'Critical', description: 'TCP/IP, DNS, OSI model, subnets, routing, Wireshark packet analysis' },
      { name: 'Linux System Administration & Shell', targetLevel: 'Advanced', category: 'Foundation', priority: 'Critical', description: 'Permissions, processes, log inspection, Bash scripting' },
      { name: 'Threat Detection & SIEM Tools', targetLevel: 'Intermediate', category: 'Security', priority: 'Critical', description: 'Splunk, Elastic SIEM, log correlation, incident triage' },
      { name: 'Vulnerability Assessment & Penetration Basics', targetLevel: 'Intermediate', category: 'Security', priority: 'High', description: 'Nmap, Burp Suite, CVE research, vulnerability scanning' },
      { name: 'Security Frameworks (NIST, MITRE ATT&CK)', targetLevel: 'Intermediate', category: 'Governance', priority: 'High', description: 'Incident response lifecycle, adversary tactics mapping' },
      { name: 'Cryptography & Identity Management', targetLevel: 'Intermediate', category: 'Foundation', priority: 'Medium', description: 'Symmetric/asymmetric crypto, TLS/SSL, PKI, MFA' }
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Networking & Linux Fundamentals',
        duration: 'Weeks 1-4',
        estimatedHours: 40,
        topics: ['TCP/IP, OSI Layers, DNS, DHCP', 'Wireshark Packet Inspection', 'Linux CLI, Permissions, and Daemons'],
        resources: [
          { name: 'Professor Messer CompTIA Network+ & Security+', url: 'https://www.professormesser.com' },
          { name: 'OverTheWire Bandit Linux Wargame', url: 'https://overthewire.org/wargames/bandit/' }
        ],
        exercises: ['Capture and analyze HTTP vs HTTPS handshake traffic in Wireshark', 'Complete Bandit Linux levels 1-20']
      },
      {
        phase: 2,
        title: 'Phase 2: Security Principles & Threat Analysis',
        duration: 'Weeks 5-9',
        estimatedHours: 55,
        topics: ['CIA Triad, Access Controls, Defense-in-Depth', 'MITRE ATT&CK Framework', 'Malware Types, Phishing & Social Engineering', 'Vulnerability Scanning with Nmap'],
        resources: [
          { name: 'TryHackMe Pre-Security & SOC Level 1', url: 'https://tryhackme.com' },
          { name: 'MITRE ATT&CK Navigator', url: 'https://mitre-attack.github.io/attack-navigator/' }
        ],
        exercises: ['Scan a sandboxed lab environment with Nmap and document open ports', 'Map a mock ransomware breach to MITRE ATT&CK techniques']
      },
      {
        phase: 3,
        title: 'Phase 3: SIEM, Log Analysis & Incident Response',
        duration: 'Weeks 10-14',
        estimatedHours: 60,
        topics: ['Splunk / Elastic Security SIEM Fundamentals', 'Analyzing Windows Event Logs and Sysmon', 'Incident Triage & Playbook Execution', 'Firewalls and IDS/IPS (Suricata/Snort)'],
        resources: [
          { name: 'Splunk Free Training & Sandbox', url: 'https://www.splunk.com/en_us/training.html' },
          { name: 'LetsDefend SOC Analyst Platform', url: 'https://letsdefend.io' }
        ],
        exercises: ['Configure a Splunk instance and detect brute-force SSH login attempts in auth logs']
      },
      {
        phase: 4,
        title: 'Phase 4: Practical Security Projects',
        duration: 'Weeks 15-18',
        estimatedHours: 50,
        topics: ['Building a Home Lab', 'Active Directory Basics & Attacks', 'Vulnerability Assessment Report Writing'],
        resources: [
          { name: 'Hack The Box Academy', url: 'https://academy.hackthebox.com' }
        ],
        exercises: ['Build a virtualized Active Directory lab with monitoring and simulate a password spray attack']
      },
      {
        phase: 5,
        title: 'Phase 5: Certification & Job Readiness',
        duration: 'Weeks 19-20',
        estimatedHours: 25,
        topics: ['CompTIA Security+ Exam Review', 'SOC Analyst Scenario Interviews', 'Resume & Lab Portfolio Polish'],
        resources: [
          { name: 'Security+ Exam Objectives', url: 'https://www.comptia.org' }
        ],
        exercises: ['Draft a professional Incident Response Post-Mortem Report for your portfolio']
      }
    ],
    projects: [
      {
        id: 'proj-sec-1',
        title: 'Virtual SOC Home Lab & Threat Detection Pipeline',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Hiring managers want to see practical experience triaging live alerts and querying security telemetry rather than just theoretical certification.',
        valueProposition: 'Exceptional portfolio project proving hands-on SIEM deployment, Sysmon log collection, and incident rule writing.',
        techStack: ['Splunk / Elastic SIEM', 'Sysmon', 'VirtualBox / VMware', 'Windows Server', 'Ubuntu'],
        requiredSkills: ['Networking', 'Linux', 'SIEM', 'Threat Detection'],
        deliverables: [
          'Documented home lab architecture diagram with isolated attacker, victim, and SIEM nodes',
          'Sysmon log forwarding configuration capturing process execution and network connections',
          'Custom Splunk search queries (SPL) alerting on suspicious PowerShell execution',
          'Sample incident triage report following NIST 800-61 guidelines'
        ],
        improvements: ['Integrate Suricata IDS network alert feeds', 'Automate alert notifications to Discord/Slack'],
        resumeBullets: [
          'Engineered a virtualized SOC home lab with Splunk and Sysmon telemetry, simulating enterprise enterprise endpoint monitoring.',
          'Authored custom detection rules (SPL) to identify brute-force attacks and unauthorized PowerShell privilege escalations.',
          'Formulated an end-to-end incident response report adhering to NIST SP 800-61 standards.'
        ]
      },
      {
        id: 'proj-sec-2',
        title: 'Automated Network Port & Vulnerability Scanner',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'System administrators need lightweight periodic scans of internal IP ranges to identify exposed services and outdated software banners.',
        valueProposition: 'Showcases networking fundamentals, Python scripting, socket programming, and CVE mapping.',
        techStack: ['Python', 'Sockets', 'Nmap Scripting Engine', 'JSON'],
        requiredSkills: ['Python', 'Networking', 'Vulnerability Assessment'],
        deliverables: [
          'Multithreaded Python TCP/UDP port scanner with custom timeout handling',
          'Banner grabbing functionality extracting service versions (Apache, OpenSSH)',
          'Automated lookup correlating identified versions against the National Vulnerability Database (NVD)',
          'HTML vulnerability summary report output'
        ],
        improvements: ['Add CIDR subnet notation support', 'Implement rate-limiting to avoid tripping IDS triggers'],
        resumeBullets: [
          'Developed a multithreaded Python network scanner capable of scanning 1,000 ports in under 15 seconds.',
          'Integrated automated banner grabbing and CVE correlation using the National Vulnerability Database API.',
          'Generated structured HTML audit reports highlighting high-risk open ports for network administrators.'
        ]
      },
      {
        id: 'proj-sec-3',
        title: 'Phishing Awareness Campaign & Email Header Analyzer',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Organizations suffer credential compromise because employees cannot identify spoofed email sender headers.',
        valueProposition: 'Demonstrates understanding of email security standards (SPF, DKIM, DMARC) and security awareness training.',
        techStack: ['Python', 'Email Parser', 'DNS Lookup', 'Streamlit'],
        requiredSkills: ['Networking', 'Security Principles', 'Python'],
        deliverables: [
          'Web tool that parses raw email headers and extracts Received-From IP hops',
          'Automated verification checking SPF, DKIM, and DMARC alignment status',
          'Visual risk score highlighting mismatched domains and suspicious relays'
        ],
        improvements: ['Check sending IP reputation against public DNSBL blocklists', 'Add training quiz for staff'],
        resumeBullets: [
          'Built an email header forensic analyzer evaluating SPF, DKIM, and DMARC authentication alignment.',
          'Parsed email hops to trace originating sender IP addresses and flag spoofing indicators.',
          'Created educational interactive guidance explaining phishing evasion tactics and remediation best practices.'
        ]
      }
    ]
  },
  'cloud-engineer': {
    id: 'cloud-engineer',
    title: 'Cloud & DevOps Engineer',
    description: 'Designs, provisions, and automates resilient cloud infrastructure, CI/CD pipelines, container orchestration, and monitoring systems.',
    avgSalary: '$88,000 - $135,000 / yr',
    marketOutlook: 'Very High Demand (24% projected growth)',
    estimatedPrepTime: '5 - 7 months',
    requiredSkills: [
      { name: 'Cloud Providers (AWS / GCP / Azure)', targetLevel: 'Advanced', category: 'Cloud', priority: 'Critical', description: 'Compute (EC2/GCE), storage (S3/GCS), networking (VPC, subnets, route tables), IAM' },
      { name: 'Infrastructure as Code (Terraform)', targetLevel: 'Advanced', category: 'Automation', priority: 'Critical', description: 'Modules, state management, variables, providers, plan/apply workflows' },
      { name: 'Containers & Docker', targetLevel: 'Advanced', category: 'DevOps', priority: 'Critical', description: 'Multi-stage Dockerfiles, image optimization, docker-compose' },
      { name: 'Kubernetes (K8s) & Orchestration', targetLevel: 'Intermediate', category: 'DevOps', priority: 'High', description: 'Pods, deployments, services, ingress, ConfigMaps, persistent volumes' },
      { name: 'CI/CD Pipelines (GitHub Actions / GitLab CI)', targetLevel: 'Advanced', category: 'Automation', priority: 'Critical', description: 'Automated test runners, build matrices, artifact uploads, deployment webhooks' },
      { name: 'Linux System Administration & Scripting', targetLevel: 'Advanced', category: 'Foundation', priority: 'Critical', description: 'Bash, systemd, SSH key management, cron, curl' },
      { name: 'Monitoring & Observability (Prometheus, Grafana)', targetLevel: 'Intermediate', category: 'Operations', priority: 'Medium', description: 'Metrics scraping, dashboards, alerting rules, log aggregation' }
    ],
    roadmapPhases: [
      {
        phase: 1,
        title: 'Phase 1: Linux, Networking & Git Foundations',
        duration: 'Weeks 1-4',
        estimatedHours: 40,
        topics: ['Linux Administration & Shell Scripting', 'Networking: CIDR, Subnets, DNS, Gateways', 'Git Workflow & Branching Strategies'],
        resources: [
          { name: 'Linux Journey Guide', url: 'https://linuxjourney.com' },
          { name: 'GitHub Skills Interactive Tutorials', url: 'https://skills.github.com' }
        ],
        exercises: ['Write a Bash script automating system backups and log rotation']
      },
      {
        phase: 2,
        title: 'Phase 2: Cloud Fundamentals (AWS / GCP)',
        duration: 'Weeks 5-8',
        estimatedHours: 50,
        topics: ['Cloud Architecture Fundamentals (VPC, Subnets, Security Groups)', 'Compute: Virtual Machines, Autoscaling, Load Balancers', 'Object Storage & CDN (S3, CloudFront)', 'Identity and Access Management (IAM Policies & Roles)'],
        resources: [
          { name: 'AWS Cloud Practitioner Essentials', url: 'https://aws.amazon.com/training/' },
          { name: 'Google Cloud Skills Boost', url: 'https://www.cloudskillsboost.google' }
        ],
        exercises: ['Deploy a high-availability web app behind an Application Load Balancer across two AZs']
      },
      {
        phase: 3,
        title: 'Phase 3: Docker, CI/CD & Terraform',
        duration: 'Weeks 9-13',
        estimatedHours: 60,
        topics: ['Multi-Stage Docker Builds & Image Optimization', 'Terraform (IaC) Architecture and Remote State', 'GitHub Actions CI/CD Pipeline Automation'],
        resources: [
          { name: 'HashiCorp Terraform Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials' },
          { name: 'Docker Labs & Tutorials', url: 'https://docs.docker.com' }
        ],
        exercises: ['Provision a complete cloud VPC, database, and VM cluster using modular Terraform code']
      },
      {
        phase: 4,
        title: 'Phase 4: Kubernetes & Observability',
        duration: 'Weeks 14-18',
        estimatedHours: 60,
        topics: ['Kubernetes Architecture (Control plane, worker nodes)', 'Deployments, Services, and Ingress Controllers', 'Prometheus Metrics & Grafana Dashboards', 'Log Aggregation'],
        resources: [
          { name: 'Kubernetes Basics Interactive Tutorial', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
          { name: 'Grafana Labs Tutorials', url: 'https://grafana.com/tutorials/' }
        ],
        exercises: ['Deploy a microservice application on a local Minikube/K3s cluster with Prometheus metrics']
      },
      {
        phase: 5,
        title: 'Phase 5: Job Readiness',
        duration: 'Weeks 19-20',
        estimatedHours: 25,
        topics: ['DevOps System Design Scenarios', 'Site Reliability Engineering (SRE) Principles (SLOs, SLAs)', 'Resume Optimization & Cloud Architecture Portfolios'],
        resources: [
          { name: 'Google SRE Book', url: 'https://sre.google/sre-book/table-of-contents/' }
        ],
        exercises: ['Prepare and practice walking through an end-to-end disaster recovery failover scenario']
      }
    ],
    projects: [
      {
        id: 'proj-cloud-1',
        title: 'Automated Multi-Tier Cloud Infrastructure with Terraform',
        difficulty: 'Advanced',
        category: 'Advanced',
        problemStatement: 'Engineering teams waste days manually clicking in cloud consoles, resulting in configuration drift and security oversights.',
        valueProposition: 'Top-tier proof of Infrastructure-as-Code (IaC) competency, modular architecture, and security best practices.',
        techStack: ['Terraform', 'AWS / GCP', 'Docker', 'GitHub Actions', 'Bash'],
        requiredSkills: ['Cloud Infrastructure', 'Terraform', 'Docker', 'CI/CD'],
        deliverables: [
          'Modular Terraform codebase provisioning VPC, public/private subnets, and NAT gateways',
          'Automated deployment of containerized web servers across multiple availability zones',
          'Remote state locking with S3 and DynamoDB / Cloud Storage',
          'GitHub Actions workflow performing terraform fmt, validate, and automated plan generation on PRs'
        ],
        improvements: ['Add Terratest automated infrastructure test suites', 'Add budget alert triggers'],
        resumeBullets: [
          'Architected and provisioned an automated multi-AZ cloud environment using modular Terraform with zero configuration drift.',
          'Implemented S3 state locking and automated CI/CD validation checks with GitHub Actions, reducing deployment errors by 40%.',
          'Enforced least-privilege IAM policies and private subnet isolation for database backends according to CIS benchmarks.'
        ]
      },
      {
        id: 'proj-cloud-2',
        title: 'Production CI/CD Pipeline & Kubernetes Deployment',
        difficulty: 'Intermediate',
        category: 'Intermediate',
        problemStatement: 'Developers need automated testing and zero-downtime rolling deployments every time code is merged into main.',
        valueProposition: 'Shows practical day-to-day DevOps mastery: automated linting, container builds, vulnerability scans, and rolling updates.',
        techStack: ['GitHub Actions', 'Docker', 'Kubernetes (K8s)', 'Trivy', 'Helm'],
        requiredSkills: ['CI/CD', 'Docker', 'Kubernetes', 'Linux'],
        deliverables: [
          'GitHub Actions workflow running unit tests, linting, and Trivy security image scanning',
          'Docker container image push to GitHub Container Registry (GHCR)',
          'Kubernetes deployment manifests with liveness/readiness probes and rolling update strategies',
          'Helm chart packaging application configuration values'
        ],
        improvements: ['Implement ArgoCD for GitOps automated reconciliation', 'Add canary deployment traffic splitting'],
        resumeBullets: [
          'Built an automated CI/CD pipeline using GitHub Actions, cutting release deployment cycles from 30 minutes to under 4 minutes.',
          'Configured container image vulnerability scanning with Trivy, blocking high-severity CVE deployments automatically.',
          'Orchestrated zero-downtime rolling deployments across a 3-replica Kubernetes cluster with configured health probes.'
        ]
      },
      {
        id: 'proj-cloud-3',
        title: 'Serverless Event-Driven Image Thumbnail Pipeline',
        difficulty: 'Beginner',
        category: 'Beginner',
        problemStatement: 'Web platforms require real-time image resizing whenever users upload profile avatars without maintaining dedicated servers.',
        valueProposition: 'Great demonstration of event-driven cloud architecture, serverless functions, and cost optimization.',
        techStack: ['AWS Lambda / Cloud Functions', 'S3 / GCS', 'Node.js / Python', 'Sharp / Pillow'],
        requiredSkills: ['Cloud', 'Python / Node.js', 'Event-Driven Architecture'],
        deliverables: [
          'Serverless function triggered automatically on new image uploads to cloud storage bucket',
          'Dynamic generation of multiple thumbnail resolutions (100x100, 300x300, 800x800)',
          'CloudWatch / Cloud Logging metrics monitoring invocation latency and errors'
        ],
        improvements: ['Add metadata extraction and EXIF data stripping', 'Add webhook callback upon completion'],
        resumeBullets: [
          'Built an event-driven serverless image processing pipeline utilizing AWS Lambda and S3 triggers.',
          'Optimized image resizing with Sharp, reducing bandwidth usage by 65% for mobile clients.',
          'Set up CloudWatch alert metrics monitoring invocation success rates and execution durations.'
        ]
      }
    ]
  }
};
