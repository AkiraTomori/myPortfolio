import scamshieldResult from '../assets/projects/scamshield-result.webp';
import scamshieldInput from '../assets/projects/scamshield-input.webp';
import tripmindDashboard from '../assets/projects/tripmind-dashboard.webp';
import tripmindSpend from '../assets/projects/tripmind-spend.webp';
import tripmindPlaces from '../assets/projects/tripmind-places.webp';
import tripmindItinerary from '../assets/projects/tripmind-itinerary.webp';
import tripmindGroup from '../assets/projects/tripmind-group.webp';
import unihubWorkshop from '../assets/projects/unihub-workshop.webp';

// Project content. Facts, figures and wording of results are kept from the original
// Projects page; only the structure (summary, role, results) was added around them.

export const projects = [
  {
    slug: 'scamshield-ops',
    featured: true,
    title: 'ScamShield Ops',
    motif: 'shield',
    // Captured from the live demo. The first image is the cover.
    images: [
      {
        src: scamshieldResult,
        alt: 'ScamShield result screen: a sample message about a locked bank account rated high risk, with the detected signals listed beside it.',
        caption: 'Live demo: a sample message rated high risk, with the signals the engine found.',
      },
      {
        src: scamshieldInput,
        alt: 'ScamShield home screen with a box to paste a suspicious message and sample messages to try.',
        caption: 'Live demo: the message check screen, with sample messages to try.',
      },
    ],
    badge: 'Top 100 · MoMo Tech Contest 2026 (Student Track)',
    role: 'FullStack Developer',
    period: '20/11/2026 – 11/12/2026',
    team: 'Team ZeroDayDreamers',
    summary:
      'An AI-assisted anti-scam platform. ScamShield lets anyone check a suspicious Vietnamese message, and FraudOps turns user reports into investigation cases for fintech staff.',
    headline: '97% precision and 100% recall on clear scams, shipped with 700+ automated tests.',
    results: [
      { value: '97%', label: 'precision on a 26-case held-out set, run 3 times' },
      { value: '100%', label: 'recall on clear scams' },
      { value: '2.4 s', label: 'median latency, with 4% false positives' },
      { value: '700+', label: 'automated tests, plus Playwright end-to-end flows' },
    ],
    highlights: [
      'Designed a risk engine where tested rules, not the LLM, set the verdict, and the LLM only extracts signals and explains them. On a 26-case held-out set run 3 times: 97% precision, 100% recall on clear scams, 4% false positives and 2.4 s median latency.',
      'Hardened the engine against prompt injection by treating instructions aimed at the AI as a risk signal: 8 of 9 injection runs were handled correctly, and the ninth was lost to a rate limit.',
      'Protected user data and safety: OTPs, passwords and card numbers are masked before storage or any LLM call, and suspicious URLs are checked for lookalike domains, punycode and shorteners without being opened.',
      'Built the FraudOps workspace that turns scattered reports into evidence-backed cases: staff decide with a required reason, related cases are linked by shared indicators, and confirmed indicators feed back into user warnings.',
      'Shipped with 700+ automated tests, Playwright end-to-end flows and GitHub Actions CI, deployed on Vercel with Supabase PostgreSQL.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Groq LLM', 'Tailwind CSS'],
    links: [
      { label: 'Live demo', url: 'https://scam-shield-ops.vercel.app/' },
      { label: 'Source code', url: 'https://github.com/AkiraTomori/ScamShield-Ops' },
    ],
  },
  {
    slug: 'tripmind',
    featured: true,
    title: 'TripMind',
    motif: 'route',
    // App screens from the live demo (test group account); dashboards from the repo's observability evidence.
    images: [
      {
        src: tripmindItinerary,
        alt: 'A saved TripMind group itinerary: a save-time warning that no rain forecast exists for one outdoor stop, the day schedule, a within-budget status and estimated cost per member.',
        caption: 'Live demo: a saved group itinerary, checked against the group budget, with a warning when weather could not be checked.',
      },
      {
        src: tripmindDashboard,
        alt: 'Grafana dashboard for TripMind agent runs showing plans finished, plans per hour, p50 and p90 plan time, the SLO panel and agent behavior counters.',
        caption: 'Grafana Cloud dashboard for agent runs: plan volume, p50/p90 plan time, SLO and agent behavior.',
      },
      {
        src: tripmindSpend,
        alt: 'Grafana panels for model spend against the daily cap, tokens and cost per plan, and the log lines of a single run.',
        caption: 'Model spend against the daily cap, tokens and cost per plan, and the logs of one run.',
      },
      {
        src: tripmindGroup,
        alt: 'TripMind group page with four members, the group budget, the organizer\'s personal spending cap and the lowest shared cap.',
        caption: 'Live demo: a group with its budget and per-person spending caps.',
      },
      {
        src: tripmindPlaces,
        alt: 'TripMind place discovery page for Ho Chi Minh City with filters and a grid of places.',
        caption: 'Live demo: the place discovery page for Ho Chi Minh City.',
      },
    ],
    badge: 'In progress',
    role: 'FullStack Developer',
    period: '06/10/2026 – 08/01/2027 (expected)',
    team: 'Team of three',
    summary:
      'A travel planning web app for individuals and groups. Members plan trips by hand or with an AI agent, and the backend checks every schedule against budgets, opening hours, travel times and weather before it is saved.',
    headline: 'Valid AI-generated plans went from 1 of 12 to 12/12, with p90 latency down from 67.7 s to 17–22 s.',
    results: [
      { value: '12/12', label: 'valid plans in evaluation, up from 1 of 12 in the first run' },
      { value: '17–22 s', label: 'p90 latency across three repeat runs, down from 67.7 s' },
      { value: '25.7 s', label: 'median processing time over 18 production runs' },
      { value: '≈ 0.0003 USD', label: 'cost per plan on production' },
    ],
    highlights: [
      'Built the AI agent workflow with human-in-the-loop checkpoints: Gemini proposes places and drafts the itinerary, the user confirms and edits each step, and the backend validates the plan before saving. On production, 18 test runs needed a median of 25.7 s of processing at about 0.0003 USD per plan.',
      'Built the evaluation command and 10 project-owned test cases, which gave the team a CI quality gate. Valid plans went from 1 of 12 in the first run to 12/12, with every tool call well-formed and p90 latency down from 67.7 s to 17-22 s across three repeat runs.',
      'Built the itinerary and group backend: per-person budgets and spending caps, opening hours, holidays and rain checks, with saves kept safe under concurrent edits by revision checks, group locks and idempotency keys.',
      'Added OpenTelemetry tracing and metrics for every agent run, with a Grafana Cloud dashboard and SLO alert that track reliability, quotas and model spend.',
      "Red-teamed another team's AI travel planner with 41 attacks in seven categories and found 4 that broke it, including a spending-cap bypass.",
      'Worked in a human-in-the-loop development process with an AI coding agent (Claude Code): I wrote the specs, reviewed, changed or rejected its output, and verified each change before merge.',
    ],
    stack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'PostgreSQL', 'Gemini API', 'OpenTelemetry', 'Grafana', 'Go', "Groq LLM"],
    links: [
      { label: 'Live demo', url: 'https://tripmind-5bn.pages.dev' },
      { label: 'Source code', url: 'https://github.com/phatnguyen975/tripmind' },
    ],
  },
  {
    slug: 'unihub-workshop',
    featured: true,
    title: 'Unihub Workshop',
    motif: 'ticket',
    // Illustrative stock photo (Unsplash License), not a product screenshot.
    images: [
      {
        src: unihubWorkshop,
        kind: 'photo',
        alt: 'Students seated at tables in a classroom, listening to a presenter beside a projector screen.',
        caption: 'Illustrative photo of a student workshop, not a product screenshot. Photo by david jun on Unsplash.',
        creditUrl: 'https://unsplash.com/photos/people-listening-to-presenter-in-classroom-b-k28YDVJxU',
      },
    ],
    role: 'FullStack Developer',
    period: '04/2026 – 05/2026',
    team: 'Team of two',
    summary:
      'A university workshop platform where students register and pay for limited seats, staff check them in by QR code, and admins manage workshops, rooms and refunds.',
    headline: 'Prevents overselling with an atomic Redis seat counter, and delivers emails reliably through a transactional outbox.',
    keyPoints: ['Atomic Redis seat reservation', 'Redis token-bucket rate limiting', 'Transactional outbox over RabbitMQ'],
    highlights: [
      'Prevented overselling during registration rushes with an atomic Redis counter that reserves a seat before the registration is written and releases it if the database transaction fails.',
      'Protected registration from traffic spikes with a Redis token bucket in an atomic Lua script, backed by per-IP limits at the Nginx gateway (for example, 5 login attempts per minute).',
      'Made email notifications reliable with a transactional outbox: registration and refund emails are queued in the same transaction and delivered through RabbitMQ, so a broker outage delays them instead of losing them.',
      'Moved slow jobs off the request path: workers import student CSV files in batches of 100 with per-row error reports, and summarize PDFs of up to 50 MB with Vertex AI, retrying after 2, 4 and 8 seconds.',
      'Containerized the stack (web app, API, 4 workers, Redis, RabbitMQ and Nginx) with Docker Compose, and added Prometheus metrics with Grafana.',
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Nginx', 'Docker', 'Prometheus'],
    links: [{ label: 'Source code', url: 'https://github.com/AkiraTomori/unihub_workshop' }],
  },
  {
    slug: 'devops-yas-pipeline',
    title: 'DevOps-YAS Pipeline',
    role: 'DevOps Engineer',
    period: '03/2026 – 05/2026',
    summary:
      'A complete CI/CD pipeline that uses Jenkins for automated building and testing, and Argo CD for declarative GitOps deployments to Kubernetes.',
    stack: ['Jenkins', 'Docker', 'Kubernetes', 'Argo CD'],
    links: [
      { label: 'Jenkins pipeline', url: 'https://github.com/AkiraTomori/DevOps-YAS' },
      { label: 'Argo CD app', url: 'https://github.com/AkiraTomori/ArgoCD-Advanced' },
    ],
  },
  {
    slug: 'online-auction-platform',
    title: 'Online Auction Platform',
    role: 'FullStack Developer',
    period: '10/2025 – 01/2026',
    summary:
      'A full-stack web application for real-time online auctions with competitive bidding sessions and secure indexing.',
    stack: ['Node.js', 'Express.js', 'Handlebars', 'PostgreSQL'],
    links: [{ label: 'Source code', url: 'https://github.com/AkiraTomori/Online-Auction' }],
  },
  {
    slug: 'petcarex-platform',
    title: 'PetCareX Platform',
    role: 'Backend Developer',
    period: '10/2025 – 12/2025',
    summary:
      'A pet care clinic platform with a normalized database of 20 entities, medical history tracking and automated vaccination reminders.',
    stack: ['Node.js', 'SQL Server'],
    links: [{ label: 'Source code', url: 'https://github.com/AkiraTomori/PetCareX' }],
  },
  {
    slug: 'melody-dive',
    title: 'Melody Dive',
    role: 'Backend Developer',
    period: '10/2025 – 12/2025',
    summary:
      'A scalable RESTful API for online music streaming, with user authentication and playlist management.',
    stack: ['React', 'Node.js', 'FastAPI', 'PostgreSQL'],
    links: [{ label: 'Source code', url: 'https://github.com/quangdat2511/melody-dive' }],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);

export const getProject = (slug) => projects.find((project) => project.slug === slug);
