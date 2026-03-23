import { Link } from 'react-router-dom';

const highlights = [
	{ title: '2 years', text: 'Building responsive web interfaces' },
	{ title: '3 projects', text: 'Personal, freelance and team products' },
	{ title: 'Main stacks', text: 'ReactJS, Node.js, Spring Boot' },
];

const Home = () => {
	return (
		<section className="page home-page">
			<div className="hero-grid">
				<div className="hero-copy">
					<p className="eyebrow">Personal Portfolio</p>
					<h1>Frontend Developer creating clean digital products.</h1>
					<p className="lead">
						I design and build modern web experiences with strong visual identity,
						smooth interactions, and practical user flow.
					</p>

					<div className="cta-row">
						<a className="btn btn-primary" href="mailto:hello.minhdev@gmail.com">
							Download CV
						</a>
						<Link className="btn btn-ghost" to="/projects">
							View Projects
						</Link>
					</div>
				</div>

				<aside className="hero-card" aria-label="Quick introduction">
					<p className="card-kicker">Now focusing on</p>
					<h2>React + Motion UI</h2>
					<p>
						Crafting product pages, dashboard interfaces and portfolio websites that
						balance aesthetics and speed.
					</p>
				</aside>
			</div>

			<div className="highlights">
				{highlights.map((item) => (
					<article key={item.title} className="highlight-card">
						<h3>{item.title}</h3>
						<p>{item.text}</p>
					</article>
				))}
			</div>
		</section>
	);
};

export default Home;
