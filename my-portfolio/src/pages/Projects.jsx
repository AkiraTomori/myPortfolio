const Projects = () => {
    const myProjects = [
        {
            id: 1,
            title: 'Unihub Workshop',
            desc: 'A workshop management platform with role-based workflows, Redis-based seat reservation, and event-driven workers.',
            stack: 'ReactJS, NodeJS, ExpressJS, PostgreSQL, Redis',
        },
        {
            id: 2,
            title: 'Melody Dive',
            desc: 'A scalable RESTful API for online music streaming, featuring user authentication and playlist management.',
            stack: 'ReactJS, Node.JS, FastAPI, PostgreSQL',
        },
        {
            id: 3,
            title: 'Online Auction Platform',
            desc: 'A full-stack web application for real-time online auctions with competitive bidding sessions and secure indexing.',
            stack: 'Node.JS, ExpressJS, Handlebars, PostgreSQL',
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
                    <article key={project.id} className="flex flex-col border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
                        <h2 className="m-0 text-ink text-[1.3rem] font-display">{project.title}</h2>
                        <p className="mt-3 text-ink-soft leading-relaxed flex-grow">{project.desc}</p>
                        <span className="inline-block mt-6 text-[0.8rem] uppercase tracking-[0.1em] text-accent-ink font-semibold">{project.stack}</span>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Projects;