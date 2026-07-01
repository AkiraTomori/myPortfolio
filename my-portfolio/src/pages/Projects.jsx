const Projects = () => {
    const myProjects = [
        {
            id: 1,
            title: 'Unihub Workshop',
            desc: 'A workshop management platform with role-based workflows, Redis-based seat reservation, and event-driven workers.',
            stack: 'ReactJS, NodeJS, ExpressJS, PostgreSQL, Redis',
            link: 'https://github.com/AkiraTomori/unihub_workshop',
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
                    <article key={project.id} className="group flex flex-col border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
                        <div className="flex justify-between items-start">
                            <h2 className="m-0 text-ink text-[1.3rem] font-display transition-colors duration-200">{project.title}</h2>
                        </div>
                        <p className="mt-3 text-ink-soft leading-relaxed flex-grow">{project.desc}</p>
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