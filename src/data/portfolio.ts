export interface Entry {
  period: string;
  title: string;
  subtitle?: string;
  href?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  links?: { label: string; href: string }[];
  thumb?: string;
  /** Screenshot in public/; a 320px-wide `-320.webp` variant must sit next to it. */
  image?: string;
}

export const profile = {
  name: 'Adil Omer',
  title: 'Backend-focused Laravel Engineer',
  pitch: 'I build and improve Laravel apps for payments, bookings, and multi-tenant SaaS.',
  summary: 'I help teams ship features, integrate payments and APIs, and fix problems like double bookings, duplicate requests, and data leaking between accounts.',
  location: 'Shah Alam, Malaysia',
  availability: 'Open to backend Laravel roles · remote or relocation',
  email: 'adilazhariosman@gmail.com',
  github: 'https://github.com/AdilAzhariOmsan',
  linkedin: 'https://linkedin.com/in/adil-azhari-omer',
  resume: '/resume/Adil_Omer_Resume.pdf',
};

export const horizonFix = 'https://github.com/laravel/horizon/pull/1819';

export const landingPages = {
  kilat: {
    path: '/work/kilat-car-wash',
    title: 'Kilat Car Wash',
    description: 'See how a multi-branch car wash handles QR bookings, live staff queues, and two customers competing for the last slot.',
  },
  recruiters: {
    path: '/recruiters',
    title: 'Adil Omer for hiring teams',
    description: 'Backend-focused Laravel engineer. Download Adil’s résumé and review his work on Nexo 2.0, Laravel Horizon, and Kilat Car Wash.',
  },
};

const inquiry = new URLSearchParams({
  subject: 'Laravel project inquiry',
  body: 'Hi Adil,\n\nI’d like help with:\n\nOur current tech stack:\n\nOur target timeline:\n',
});

export const projectInquiry = `mailto:${profile.email}?${inquiry.toString().replace(/\+/g, '%20')}`;

export const services = [
  {
    title: 'Laravel builds and feature delivery',
    description: 'Build a booking platform, add an operations dashboard, or ship the next feature in an existing Laravel app.',
  },
  {
    title: 'Payments and API integrations',
    description: 'Connect payment gateways, webhooks, and third-party APIs with retry handling and automated tests.',
  },
  {
    title: 'Laravel bug diagnosis and fix',
    description: 'Start with one reproducible issue. I’ll document the cause, agree on the scope, and deliver a targeted fix with a regression test where applicable.',
  },
];

export const caseStudies = [
  {
    id: 'kilat',
    title: 'Kilat Car Wash',
    summary: 'Multi-branch booking and live wash queues, with safeguards against two customers taking the same slot.',
    role: 'I developed the QR booking flow and worked on the live queue and branch operations features.',
    image: '/projects/kilat.webp',
    imageAlt: 'Kilat Car Wash application screenshot',
    href: landingPages.kilat.path,
    link: 'Read the booking case study',
  },
  {
    id: 'madarik',
    title: 'Madarik',
    summary: 'School management software used at a school of 500 students, designed to keep each school’s records separate.',
    role: 'I built the Laravel tenant-scoping layer and tested that requests could not access another school’s records.',
    image: '/projects/madarik.webp',
    imageAlt: 'Madarik school management application screenshot',
    href: '/writing/madarik-tenant-isolation',
    link: 'Read the data isolation case study',
    demo: 'https://madarik.aljebal-albeedos.com',
  },
  {
    id: 'laravel-idempotency',
    title: 'Laravel Idempotency',
    summary: 'Safe retries for API requests and queued jobs when a client misses the first response.',
    role: 'I maintain the published package and built per-user idempotency keys, duplicate detection, and response replay.',
    href: '/writing/idempotency-keys-per-user',
    link: 'Read the safe retries case study',
    package: 'https://packagist.org/packages/adilazhari/laravel-idempotency',
  },
];

export const about: string[] = [
  "I'm a backend-focused PHP/Laravel engineer with 4 years of experience building business-critical applications — REST APIs, transactional workflows, event-driven systems, and multi-tenant SaaS platforms.",
  'I care most about correctness: idempotent endpoints, clean domain boundaries, careful data access, and test suites that catch regressions before users do. Pest, PHPStan, and Rector are part of how I work, not an afterthought.',
  "Currently I'm a Full-Stack Laravel Engineer at Sentients AI, and outside work I maintain open-source Laravel packages and contribute fixes to established projects in the PHP ecosystem, including Laravel Horizon.",
];

export const experience: Entry[] = [
  {
    period: 'Oct 2025 — Present',
    title: 'Full-Stack PHP/Laravel Engineer',
    subtitle: 'Sentients AI',
    description: 'Driving the Nexo 2.0 multi-vendor marketplace rebuild at Sentients AI.',
    highlights: [
      'Audited legacy payment and vendor-isolation workflows and wrote the rebuild specification and architecture decisions.',
      'Set up Laravel CI with Pint, Larastan, and Pest architecture tests, and cleared 11 dependency advisories that blocked CI.',
      'Built the Vue 3, Inertia, and TypeScript frontend foundation and added a dedicated Node CI job.',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Redis', 'Vue 3', 'TypeScript', 'Pest'],
    links: [{ label: 'Read the Nexo 2.0 engineering brief', href: '/writing/nexo-marketplace-rebuild' }],
  },
  {
    period: '2022 — Present',
    title: 'PHP/Laravel Developer',
    subtitle: 'Freelance · Client Projects',
    description:
      'Deliver Laravel applications and RESTful APIs end-to-end: schemas, transactional workflows, authentication and authorization. Integrate payment gateways, webhooks and external APIs with proper handling of failure and synchronization scenarios.',
    tags: ['Laravel', 'Payments', 'Webhooks', 'Sanctum', 'PHPUnit'],
  },
];

export const projects: Entry[] = [
  {
    period: '2026',
    title: 'Kilat Car Wash — Multi-Branch Booking & Operations',
    subtitle: 'Private repository',
    thumb: 'KW',
    image: '/projects/kilat.webp',
    description:
      'Car wash platform for multi-branch operators, with 46 screens across four roles (customer, washer, supervisor, owner) in English and Malay. QR booking with race and duplicate-booking protection, a washer bay tablet app, and live queue and TV screens over Laravel Reverb. Owners get cost-per-wash and gross-profit reports, CSV exports, payroll and per-wash stock deduction; a plate-camera webhook, WhatsApp reminders, PDPA consent and data requests, and enforced staff 2FA round it out. 232 PHPUnit tests and Larastan in CI, shipped across 20 reviewed PRs.',
    tags: ['Laravel 13', 'React 19', 'TypeScript', 'Inertia.js', 'Reverb', 'PHPUnit'],
  },
  {
    period: '2026',
    title: 'Madarik — School Management SaaS',
    href: 'https://madarik.aljebal-albeedos.com',
    thumb: 'MD',
    image: '/projects/madarik.webp',
    description:
      'Multi-tenant school platform in production at a school of 500 students, covering students, attendance, grades, fees, library and messaging. Tenant isolation via global scopes and resolver middleware, Redis-backed notifications chunked for large schools, React dashboards over Inertia, and 100+ Pest feature tests guarding every API contract.',
    tags: ['Laravel 11', 'React', 'Inertia.js', 'Sanctum', 'Spatie', 'Pest'],
    links: [{ label: 'Live demo', href: 'https://madarik.aljebal-albeedos.com' }],
  },
  {
    period: '2026',
    title: 'Nexo v1 — Modular E-Commerce',
    subtitle: 'Predecessor to Nexo 2.0',
    href: 'https://github.com/AdilAzhariOmsan/nexo-ecommerce',
    thumb: 'EC',
    image: '/projects/store.webp',
    description:
      'Modular Laravel system separating orders, payments, inventory and users with DDD — value objects, domain events and isolated business rules. Multi-tenancy with automatic query scoping and event-driven workflows that decouple business processes. Auditing it surfaced the payment and tenant-isolation gaps that the Nexo 2.0 rebuild now designs out from the start.',
    tags: ['Laravel', 'DDD', 'Domain Events', 'Multi-Tenancy'],
    links: [
      { label: 'Source', href: 'https://github.com/AdilAzhariOmsan/nexo-ecommerce' },
    ],
  },
  {
    period: '2024 — 2025',
    title: 'Enterprise POS & Retail Management',
    thumb: 'POS',
    description:
      'Retail management system with a barcode-driven POS, real-time inventory with low-stock alerts, multi-payment processing, a customer loyalty program, and PDF/Excel/CSV reporting. Redis caching keeps high-volume transactions fast.',
    tags: ['Laravel 11', 'Vue.js 3', 'Inertia.js', 'Redis', 'Stripe'],
  },
  {
    period: '2023 — 2024',
    title: 'BloodConnect — Blood Bank Platform',
    thumb: 'BC',
    description:
      'Healthcare platform for blood bank operations: donor–patient compatibility matching, automated alerts for critical requests, role-based workflows, and audit trails for regulatory compliance.',
    tags: ['Laravel 11', 'Spatie Permissions', 'MySQL', 'Pest'],
  },
];

export const openSource: Entry[] = [
  {
    period: '2026',
    title: 'laravel-idempotency',
    subtitle: 'Maintainer · v1.1 on Packagist',
    href: 'https://github.com/AdilAzhariOmsan/laravel-idempotency',
    description:
      'Prevents duplicate execution of HTTP requests and queued jobs with idempotency keys scoped per user, request fingerprinting, response replay, conflict detection and cache-based locking. Extensible storage, locking and scoping contracts; 96% test coverage.',
    tags: ['Pest', 'PHPStan', 'Rector', 'Pint'],
    links: [
      { label: 'Source', href: 'https://github.com/AdilAzhariOmsan/laravel-idempotency' },
      { label: 'Packagist', href: 'https://packagist.org/packages/adilazhari/laravel-idempotency' },
    ],
  },
  {
    period: '2026 — Now',
    title: 'laravel-trace',
    subtitle: 'Maintainer · v0.1.0 on Packagist',
    href: 'https://github.com/AdilAzhariOmsan/laravel-trace',
    description:
      'Application-level tracing for Laravel — request, database-query and queued-job spans, trace context propagated across queues and outbound HTTP, memory and database storage, and a prune command for retention. Tested on PHP 8.3–8.5 and Laravel 12–13 across Ubuntu and Windows.',
    tags: ['Laravel', 'Observability'],
    links: [
      { label: 'Source', href: 'https://github.com/AdilAzhariOmsan/laravel-trace' },
      { label: 'Packagist', href: 'https://packagist.org/packages/adilazhari/laravel-trace' },
    ],
  },
  {
    period: 'Sep 2026',
    title: 'laravel/horizon',
    subtitle: 'Contributor · Merged',
    href: horizonFix,
    description:
      'Fixed the dashboard showing "Delayed Until" as the same time as "Pushed" for jobs delayed with a DateInterval/CarbonInterval — the idiomatic way to express a delay in Laravel. Merged into the official Laravel queue dashboard (fixes #1668).',
    tags: ['Laravel', 'Queues', 'PHP'],
  },
  {
    period: '2026',
    title: 'Upstream contributions',
    subtitle: 'Contributor',
    description:
      'Merged fixes in laravel-debugbar (validation errors cut off by the dumper depth limit), Grav CMS (env config booleans read as strings), and 16 merged PRs in career-ops covering job-portal scanning, the lead pipeline, CV templates and web onboarding. Under review: Larastan (schema changes on one connection leaking into another) and Collision (artisan test option parsing).',
    tags: ['Open Source', 'PHP', 'Node.js'],
    links: [
      { label: 'laravel-debugbar #2085', href: 'https://github.com/fruitcake/laravel-debugbar/pull/2085' },
      { label: 'grav #4278', href: 'https://github.com/getgrav/grav/pull/4278' },
      { label: 'career-ops PRs', href: 'https://github.com/career-ops-hq/career-ops/pulls?q=is%3Apr+author%3AAdilAzhariOmsan+is%3Amerged' },
      { label: 'larastan #2563', href: 'https://github.com/larastan/larastan/pull/2563' },
      { label: 'collision #379', href: 'https://github.com/nunomaduro/collision/pull/379' },
    ],
  },
];
