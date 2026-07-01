import { Link } from 'react-router-dom';

const highlights = [
	{ title: 'GPA', text: '3.65/4.00 - University of Science, VNU-HCM' },
	{ title: 'Experience', text: 'Backend & FullStack Development' },
	{ title: 'Main stacks', text: 'Node.js, React, PostgreSQL' },
];

const Home = () => {
	return (
		<section className="animate-fade-in-up">
			<div className="grid md:grid-cols-[1.4fr_1fr] gap-6 items-stretch">
				<div className="border border-line rounded-2xl bg-surface p-6 md:p-10 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
					<p className="inline-block mb-4 uppercase tracking-[0.15em] text-[0.8rem] font-semibold text-accent-ink">Personal Portfolio</p>
					<h1 className="m-0 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink tracking-tight">Fullstack Developer building robust system architectures.</h1>
					<p className="mt-5 max-w-[65ch] text-ink-soft leading-relaxed text-[1.1rem]">
						Junior IT student with a strong foundation in full-stack development, designing scalable RESTful APIs, and implementing concurrent workflows.
					</p>

					<div className="mt-8 flex flex-wrap gap-4">
						<a className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-all duration-300 bg-accent text-black hover:bg-accent-ink hover:-translate-y-0.5" href="mailto:ThaiMinhHuy1407@email.com">
							Download CV
						</a>
						<Link className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-all duration-300 text-ink border border-line hover:border-accent-ink hover:text-accent-ink" to="/projects">
							View Projects
						</Link>
					</div>
				</div>

				<aside className="border border-line rounded-2xl bg-gradient-to-br from-[#121212] to-[#1a1a1a] p-6 md:p-8 flex flex-col justify-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover" aria-label="Quick introduction">
					<p className="m-0 mb-3 uppercase tracking-[0.1em] text-[0.75rem] text-accent-ink">Passionate about</p>
					<h2 className="m-0 font-display text-[1.8rem] text-ink">System Stability & DevOps</h2>
					<p className="mt-4 text-ink-soft leading-relaxed">
						Eager to deepen expertise in DevOps automation, Cloud computing, and building scalable backend architectures.
					</p>
				</aside>
			</div>

			<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
				{highlights.map((item) => (
					<article key={item.title} className="border border-line rounded-2xl bg-surface p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
						<h3 className="m-0 font-display text-ink text-[1.3rem]">{item.title}</h3>
						<p className="mt-2 text-ink-soft leading-relaxed">{item.text}</p>
					</article>
				))}
			</div>
		</section>
	);
};

export default Home;
