const skills = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Firebase', 'Figma'];

const About = () => {
	return (
		<section className="page about-page">
			<p className="eyebrow">About Me</p>
			<h1>Design-minded developer with product thinking.</h1>
			<p className="lead">
				I enjoy turning rough ideas into polished user interfaces. My workflow
				includes wireframe planning, visual hierarchy, responsive implementation,
				and performance tuning.
			</p>

			<div className="about-layout">
				<article className="panel">
					<h2>Core Skills</h2>
					<div className="chip-group">
						{skills.map((skill) => (
							<span key={skill} className="chip">
								{skill}
							</span>
						))}
					</div>
				</article>

				<article className="panel">
					<h2>Experience Snapshot</h2>
					<ul className="timeline">
						<li>
							<strong>2025 - Present</strong>
							<p>Freelance frontend projects for landing pages and web apps.</p>
						</li>
						<li>
							<strong>2024 - 2025</strong>
							<p>Built portfolio and analytics products with React ecosystem.</p>
						</li>
						<li>
							<strong>2023 - 2024</strong>
							<p>Focused on JavaScript fundamentals and UI implementation.</p>
						</li>
					</ul>
				</article>
			</div>
		</section>
	);
};

export default About;
