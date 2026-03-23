const Projects = () => {
    const myProjects = [
        { id: 1, title: 'Dự án Website Đấu giá', desc: 'Sử dụng React và Firebase.' },
        { id: 2, title: 'Ứng dụng Cloud Analytics', desc: 'Phân tích dữ liệu thực tế.' },
    ];

    return (
        <div className="page-content">
            <h2>Technical Projects</h2>
            <div className="project-list">
                {myProjects.map(project => (
                    <div key={project.id} className="project-item">
                        <h3>{project.title}</h3>
                        <p>{project.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;