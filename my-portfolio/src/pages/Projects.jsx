const Projects = () => {
    const myProjects = [
        {
            id: 6,
            title: 'ScamShield Ops',
            badge: 'Top 100 · MoMo Tech Contest 2026 (Student Track)',
            period: '20/11/2026 - 11/12/2026 · Team ZeroDayDreamers',
            desc: 'An AI-assisted anti-scam platform: ScamShield lets anyone check a suspicious Vietnamese message, and FraudOps turns user reports into investigation cases for fintech staff.',
            highlights: [
                'Designed a risk engine where tested rules, not the LLM, set the verdict, and the LLM only extracts signals and explains them. On a 26-case held-out set run 3 times: 97% precision, 100% recall on clear scams, 4% false positives and 2.4 s median latency.',
                'Hardened the engine against prompt injection by treating instructions aimed at the AI as a risk signal: 8 of 9 injection runs were handled correctly, and the ninth was lost to a rate limit.',
                'Protected user data and safety: OTPs, passwords and card numbers are masked before storage or any LLM call, and suspicious URLs are checked for lookalike domains, punycode and shorteners without being opened.',
                'Built the FraudOps workspace that turns scattered reports into evidence-backed cases: staff decide with a required reason, related cases are linked by shared indicators, and confirmed indicators feed back into user warnings.',
                'Shipped with 700+ automated tests, Playwright end-to-end flows and GitHub Actions CI, deployed on Vercel with Supabase PostgreSQL.',
            ],
            stack: 'Next.js, React, TypeScript, PostgreSQL, Drizzle ORM, Groq LLM, Tailwind CSS',
            links: [
                { title: 'Live Demo', url: 'https://scam-shield-ops.vercel.app/' },
                { title: 'Source Code', url: 'https://github.com/AkiraTomori/ScamShield-Ops' },
            ],
        },
        {
            id: 7,
            title: 'TripMind',
            badge: 'In progress',
            period: '06/10/2026 - 08/01/2027 (expected) · Team of three',
            desc: 'A travel planning web app for individuals and groups. Members plan trips by hand or with an AI agent, and the backend checks every schedule against budgets, opening hours, travel times and weather before it is saved.',
            highlights: [
                'Built the AI agent workflow with human-in-the-loop checkpoints: Gemini proposes places and drafts the itinerary, the user confirms and edits each step, and the backend validates the plan before saving. On production, 18 test runs needed a median of 25.7 s of processing at about 0.0003 USD per plan.',
                'Built the evaluation command and 10 project-owned test cases, which gave the team a CI quality gate. Valid plans went from 1 of 12 in the first run to 12/12, with every tool call well-formed and p90 latency down from 67.7 s to 17-22 s across three repeat runs.',
                'Built the itinerary and group backend: per-person budgets and spending caps, opening hours, holidays and rain checks, with saves kept safe under concurrent edits by revision checks, group locks and idempotency keys.',
                'Added OpenTelemetry tracing and metrics for every agent run, with a Grafana Cloud dashboard and SLO alert that track reliability, quotas and model spend.',
                'Red-teamed another team\'s AI travel planner with 41 attacks in seven categories and found 4 that broke it, including a spending-cap bypass.',
                'Worked in a human-in-the-loop development process with an AI coding agent (Claude Code): I wrote the specs, reviewed, changed or rejected its output, and verified each change before merge.',
            ],
            stack: 'React, TypeScript, TanStack Query, Tailwind CSS, PostgreSQL, Gemini API, OpenTelemetry, Grafana, Go',
            links: [
                { title: 'Live Demo', url: 'https://tripmind-5bn.pages.dev' },
                { title: 'Source Code', url: 'https://github.com/phatnguyen975/tripmind' },
            ],
        },
        {
            id: 1,
            title: 'Unihub Workshop',
            period: '04/2026 - 05/2026 · Team of two',
            desc: 'A university workshop platform where students register and pay for limited seats, staff check them in by QR code, and admins manage workshops, rooms and refunds.',
            highlights: [
                'Prevented overselling during registration rushes with an atomic Redis counter that reserves a seat before the registration is written and releases it if the database transaction fails.',
                'Protected registration from traffic spikes with a Redis token bucket in an atomic Lua script, backed by per-IP limits at the Nginx gateway (for example, 5 login attempts per minute).',
                'Made email notifications reliable with a transactional outbox: registration and refund emails are queued in the same transaction and delivered through RabbitMQ, so a broker outage delays them instead of losing them.',
                'Moved slow jobs off the request path: workers import student CSV files in batches of 100 with per-row error reports, and summarize PDFs of up to 50 MB with Vertex AI, retrying after 2, 4 and 8 seconds.',
                'Containerized the stack (web app, API, 4 workers, Redis, RabbitMQ and Nginx) with Docker Compose, and added Prometheus metrics with Grafana.',
            ],
            stack: 'React, Node.js, Express, PostgreSQL, Redis, RabbitMQ, Nginx, Docker, Prometheus',
            links: [
                { title: 'Source Code', url: 'https://github.com/AkiraTomori/unihub_workshop' },
            ],
        },
        {
            id: 2,
            title: 'Melody Dive',
            desc: 'A scalable RESTful API for online music streaming, featuring user authentication and playlist management.',
            stack: 'ReactJS, Node.JS, FastAPI, PostgreSQL',
            link: 'https://github.com/quangdat2511/melody-dive',
        },
        {
            id: 3,
            title: 'Online Auction Platform',
            desc: 'A full-stack web application for real-time online auctions with competitive bidding sessions and secure indexing.',
            stack: 'Node.JS, ExpressJS, Handlebars, PostgreSQL',
            link: 'https://github.com/AkiraTomori/Online-Auction',
        },
        {
            id: 4,
            title: 'PetCareX Platform',
            desc: 'A pet care clinic platform featuring a comprehensive normalized database with 20 entities, medical history tracking, and automated vaccination reminders.',
            stack: 'Node.JS, SQL Server',
            link: 'https://github.com/AkiraTomori/PetCareX',
        },
        {
            id: 5,
            title: 'DevOps-YAS Pipeline',
            desc: 'A complete CI/CD pipeline integrating Jenkins for automated building and testing, alongside Argo CD for declarative GitOps Kubernetes deployments.',
            stack: 'Jenkins, Docker, Kubernetes, Argo CD',
            links: [
                { title: 'Jenkins Pipeline', url: 'https://github.com/AkiraTomori/DevOps-YAS' },
                { title: 'ArgoCD App', url: 'https://github.com/AkiraTomori/ArgoCD-Advanced' }
            ]
        },
    ];

    return (
        <section className="animate-fade-in-up">
            <p className="inline-block mb-4 uppercase tracking-[0.15em] text-[0.8rem] font-semibold text-accent-ink">Projects</p>
            <h1 className="m-0 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink tracking-tight">Selected works and practical builds.</h1>
            <p className="mt-5 max-w-[65ch] text-ink-soft leading-relaxed text-[1.1rem]">
                These projects show my approach to interface architecture, design
                consistency, and backend engineering quality.
            </p>

            <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
                {myProjects.map((project) => (
                    <article key={project.id} className={`${project.highlights ? 'col-span-full ' : ''}group flex flex-col border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover`}>
                        <div className="flex flex-wrap justify-between items-start gap-3">
                            <h2 className="m-0 text-ink text-[1.3rem] font-display transition-colors duration-200">{project.title}</h2>
                            {project.badge && (
                                <span className="px-3 py-1 bg-soft-tag border border-line rounded-full font-medium text-[0.85rem] text-accent-ink">{project.badge}</span>
                            )}
                        </div>
                        {project.period && <p className="mt-2 text-[0.9rem] text-ink-soft">{project.period}</p>}
                        <p className="mt-3 text-ink-soft leading-relaxed flex-grow">{project.desc}</p>
                        {project.highlights && (
                            <ul className="mt-4 pl-5 list-disc grid gap-2 text-ink-soft leading-relaxed marker:text-accent-ink">
                                {project.highlights.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                        )}
                        <span className="inline-block mt-6 mb-4 text-[0.8rem] uppercase tracking-[0.1em] text-accent-ink font-semibold">{project.stack}</span>

                        <div className="flex flex-wrap gap-3 mt-auto">
                            {project.links ? project.links.map(link => (
                                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-ink-soft hover:text-accent-ink transition-colors border border-line rounded-full px-3 py-1 hover:border-accent-ink">
                                    {link.title}
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                                </a>
                            )) : (
                                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-ink-soft hover:text-accent-ink transition-colors border border-line rounded-full px-3 py-1 hover:border-accent-ink">
                                    View Project
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Projects;