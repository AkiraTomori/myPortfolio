// Single source of truth for personal details shown across pages.

export const profile = {
  name: 'Minh Huy Thai',
  role: 'Software Engineer',
  focus: 'Backend & Full-stack Development',
  email: 'ThaiMinhHuy1407@gmail.com',
};

export const socials = [
  {
    id: 'email',
    label: 'Email',
    value: 'ThaiMinhHuy1407@gmail.com',
    href: 'mailto:ThaiMinhHuy1407@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/AkiraTomori',
    href: 'https://github.com/AkiraTomori',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/huy-thai-minh-b0b9953b1',
    href: 'https://www.linkedin.com/in/huy-thai-minh-b0b9953b1/',
  },
];

export const education = {
  degree: 'Bachelor of Information Technology',
  school: 'University of Science, VNU-HCM',
  period: 'Expected 12/2027',
};

export const awards = [
  {
    date: '12/2026',
    title: 'Top 100, MoMo Tech Contest 2026 (Student Track)',
    detail:
      'Team ZeroDayDreamers, with ScamShield Ops. Around 1,325 contestants in 600 teams took part.',
    projectSlug: 'scamshield-ops',
  },
];

export const focusAreas = [
  {
    title: 'Backend engineering',
    text: 'RESTful APIs, data modeling and workflows that stay correct under concurrent load.',
  },
  {
    title: 'Full-stack development',
    text: 'React interfaces built on top of the services behind them, end to end.',
  },
  {
    title: 'System architecture',
    text: 'Queues, caches and outbox patterns chosen for how a system fails, not only how it runs.',
  },
  {
    title: 'AI-powered applications',
    text: 'LLM features with guardrails, evaluation sets and tracing, so their behavior can be checked.',
  },
  {
    title: 'DevOps & reliability',
    text: 'CI/CD pipelines, containers, Kubernetes and observability with SLO alerts.',
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['C/C++', 'JavaScript', 'TypeScript', 'Python'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI'] },
  { title: 'Frontend', items: ['React'] },
  { title: 'Databases', items: ['PostgreSQL', 'SQL Server', 'MongoDB'] },
  { title: 'DevOps & Cloud', items: ['Docker', 'Kubernetes', 'AWS', 'GCP'] },
];

// Project experience, most recent first. Roles and dates as recorded on the original About page.
export const experience = [
  { period: '10/2026 – 01/2027 (expected)', role: 'FullStack Developer', slug: 'tripmind' },
  { period: '11/2026 – 12/2026', role: 'FullStack Developer', slug: 'scamshield-ops' },
  { period: '04/2026 – 05/2026', role: 'FullStack Developer', slug: 'unihub-workshop' },
  { period: '03/2026 – 05/2026', role: 'DevOps Engineer', slug: 'devops-yas-pipeline' },
  { period: '10/2025 – 01/2026', role: 'FullStack Developer', slug: 'online-auction-platform' },
  { period: '10/2025 – 12/2025', role: 'Backend Developer', slug: 'petcarex-platform' },
  { period: '10/2025 – 12/2025', role: 'Backend Developer', slug: 'melody-dive' },
];
