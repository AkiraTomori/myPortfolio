const skills = [
	'C/C++', 'JavaScript', 'TypeScript', 'Python',
	'Node.JS', 'ExpressJS', 'FastAPI', 'ReactJS',
	'PostgreSQL', 'SQL Server', 'MongoDB',
	'Docker', 'Kubernetes', 'AWS', 'GCP'
];

const About = () => {
	return (
		<section className="animate-fade-in-up">
			<p className="inline-block mb-4 uppercase tracking-[0.15em] text-[0.8rem] font-semibold text-accent-ink">About Me</p>
			<h1 className="m-0 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink tracking-tight">Passionate about system stability & Cloud computing.</h1>
			<p className="mt-5 max-w-[65ch] text-ink-soft leading-relaxed text-[1.1rem]">
				I enjoy turning complex requirements into scalable backend architectures and seamless full-stack applications. My workflow involves RESTful API design, database modeling, and DevOps automation.
			</p>

			<div className="mt-8 grid md:grid-cols-2 gap-6">
				<article className="border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
					<h2 className="m-0 font-display text-[1.5rem] text-ink">Core Skills</h2>
					<div className="mt-5 flex flex-wrap gap-2.5">
						{skills.map((skill) => (
							<span key={skill} className="px-3 py-1.5 bg-soft-tag border border-line rounded-full font-medium text-[0.9rem] text-accent-ink transition-colors duration-200 hover:border-accent-ink">
								{skill}
							</span>
						))}
					</div>
				</article>

				<article className="border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
					<h2 className="m-0 font-display text-[1.5rem] text-ink">Experience Snapshot</h2>
					<ul className="mt-6 p-0 list-none grid gap-6">
						<li>
							<strong className="block text-ink font-semibold">10/2026 - 01/2027 (expected)</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">FullStack Developer</strong> at TripMind.</p>
						</li>
						<li>
							<strong className="block text-ink font-semibold">11/2026 - 12/2026</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">FullStack Developer</strong> at ScamShield Ops.</p>
						</li>
						<li>
							<strong className="block text-ink font-semibold">04/2026 - 05/2026</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">FullStack Developer</strong> at Unihub Workshop.</p>
						</li>
						<li>
							<strong className="block text-ink font-semibold">03/2026 - 05/2026</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">DevOps Engineer</strong> at DevOps-YAS Pipeline.</p>
						</li>
						<li>
							<strong className="block text-ink font-semibold">10/2025 - 01/2026</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">FullStack Developer</strong> at Online Auction Platform.</p>
						</li>
						<li>
							<strong className="block text-ink font-semibold">10/2025 - 12/2025</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">Backend Developer</strong> at PetCareX Platform.</p>
						</li>
						<li>
							<strong className="block text-ink font-semibold">10/2025 - 12/2025</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">Backend Developer</strong> at Melody Dive.</p>
						</li>
					</ul>
				</article>

				<article className="border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
					<h2 className="m-0 font-display text-[1.5rem] text-ink">Education</h2>
					<ul className="mt-6 p-0 list-none grid gap-6">
						<li>
							<strong className="block text-ink font-semibold">Expected 12/2027</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">Bachelor of Information Technology</strong><br />University of Science, VNU-HCM (GPA: 3.65/4.00).</p>
						</li>
					</ul>
				</article>

				<article className="border border-line rounded-2xl bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover">
					<h2 className="m-0 font-display text-[1.5rem] text-ink">Awards</h2>
					<ul className="mt-6 p-0 list-none grid gap-6">
						<li>
							<strong className="block text-ink font-semibold">12/2026</strong>
							<p className="mt-1.5 text-ink-soft leading-relaxed"><strong className="text-ink font-semibold">Top 100, MoMo Tech Contest 2026 (Student Track)</strong><br />Team ZeroDayDreamers, with ScamShield Ops. Around 1,325 contestants in 600 teams took part.</p>
						</li>
					</ul>
				</article>
			</div>
		</section>
	);
};

export default About;
