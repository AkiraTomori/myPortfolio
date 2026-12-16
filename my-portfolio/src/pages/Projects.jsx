const Projects = () => {
    const myProjects = [
        {
            id: 6,
            title: 'ScamShield Ops',
            badge: 'Top 100 · MoMo Tech Contest 2026 (Student Track)',
            period: '20/11/2026 - 11/12/2026 · Team ZeroDayDreamers',
            desc: 'An AI-assisted anti-scam platform with two interfaces on one risk engine: ScamShield lets anyone paste a suspicious Vietnamese message and get a risk assessment with reasons, while FraudOps turns user reports into structured cases for fintech staff to review and decide.',
            highlights: [
                'Explainable verdicts: the LLM extracts signals and writes explanations, while tested rules in code set the risk level. Every signal is labelled as a code check or an AI judgement.',
                'Privacy and safety: OTPs, passwords and card numbers are masked before storage or any LLM call, and suspicious URLs are checked for lookalike domains, punycode and shorteners without being opened.',
                'FraudOps workspace: staff login, case queue, decisions with a required reason, related cases linked by shared indicators, and staff-confirmed indicators that feed back into the engine.',
                'Measured on a small 26-case held-out set, run 3 times: 97% precision, 100% recall on clear scams, 4% false positives on legitimate lookalikes, and 2.4 s median latency (excluding network and database).',
                'Backed by 700+ automated tests, Playwright end-to-end flows and GitHub Actions CI, and deployed on Vercel with Supabase PostgreSQL.',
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
            desc: 'A travel planning web app for individuals and groups. Members build itineraries by hand or with an AI agent, and the backend checks every schedule against budgets, opening hours, travel times and rain forecasts before it is saved. My work so far:',
            highlights: [
                'Place discovery: search, filters and place details with maps, photos and opening hours, plus the backend for want-to-go lists and check-ins.',
                'Travel groups: group budgets, personal spending caps and invitation links, with a 20-member limit that holds under concurrent joins.',
                'Itinerary validation: per-person cost calculation, feasibility rules and hourly rain forecasts, with safe saves through revision checks, group locks and idempotency keys.',
                'AI Agent Mode: the agent proposes places and pauses until the user pins, removes and confirms them, then drafts an itinerary that the user reviews and edits before saving.',
                'Agent runtime: Gemini tool calling with schema checks, a limited number of repair attempts for failed drafts, and live run progress over Server-Sent Events.',
                'Moments and admin tools: the API for publishing, editing and withdrawing posts, and the admin screens for Agent Mode usage limits.',
                'AI-assisted development with human-in-the-loop (HITL): I build features with an AI coding agent (Claude Code) from written specs, review, change or reject its output, verify the results, and decide what gets merged.',
                'Currently working on: a reproducible evaluation command and test set for the agent, to measure and improve how reliably it produces valid plans.',
            ],
            stack: 'React, TypeScript, TanStack Query, Tailwind CSS, PostgreSQL, Gemini API, Go',
            links: [
                { title: 'Live Demo', url: 'https://tripmind-5bn.pages.dev' },
                { title: 'Source Code', url: 'https://github.com/phatnguyen975/tripmind' },
            ],
        },
        {
            id: 1,
            title: 'Unihub Workshop',
            period: '04/2026 - 05/2026 · Team of two',
            desc: 'A university workshop platform where students register and pay for limited seats, staff check them in by QR code, and admins manage workshops, rooms and refunds. Problems I worked on:',
            highlights: [
                'Overselling under load: an atomic Redis counter reserves each seat before the registration is written, and the seat is released if the database transaction fails.',
                'Registration spikes: a Redis token bucket, written as a Lua script so each check is atomic, works alongside per-IP limits at the Nginx gateway.',
                'Reliable notifications: registration and refund events are written to an outbox table in the same transaction, then sent through RabbitMQ to an email worker.',
                'Slow work off the request path: separate workers import student CSV files in batches with per-row error reports, and summarize uploaded PDFs with Vertex AI, retrying with exponential backoff.',
                'Refunds: refunding one payment, or every payment of a cancelled workshop, updates payments, registrations and registered counts in a single database transaction.',
                'Operations: the web app, API, four workers, Redis, RabbitMQ and Nginx run with Docker Compose, with Prometheus metrics available in Grafana.',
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