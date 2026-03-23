const Projects = () => {
    const myProjects = [
        {
            id: 1,
            title: 'Auction Website',
            desc: 'A real-time bidding platform with role-based dashboard and analytics.',
            stack: 'React, Firebase, Tailwind',
        },
        {
            id: 2,
            title: 'Cloud Analytics App',
            desc: 'A data-driven interface for monitoring KPIs and generating reports.',
            stack: 'React, Chart.js, Node.js',
        },
        {
            id: 3,
            title: 'Personal Branding Site',
            desc: 'A conversion-focused personal website with storytelling layout.',
            stack: 'Vite, React Router, CSS',
        },
    ];

    return (
        <section className="page projects-page">
            <p className="eyebrow">Projects</p>
            <h1>Selected works and practical builds.</h1>
            <p className="lead">
                These projects show my approach to interface architecture, design
                consistency, and frontend engineering quality.
            </p>

            <div className="project-grid">
                {myProjects.map((project) => (
                    <article key={project.id} className="project-item">
                        <h2>{project.title}</h2>
                        <p>{project.desc}</p>
                        <span className="stack">{project.stack}</span>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Projects;