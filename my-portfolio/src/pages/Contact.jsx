const Contact = () => {
	return (
		<section className="animate-fade-in-up">
			<p className="inline-block mb-4 uppercase tracking-[0.15em] text-[0.8rem] font-semibold text-accent-ink">Contact</p>
			<h1 className="m-0 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink tracking-tight">Lets build something useful together.</h1>
			<p className="mt-5 max-w-[65ch] text-ink-soft leading-relaxed text-[1.1rem]">
				Available for freelance collaboration, internships, and product-focused
				frontend roles.
			</p>

			<div className="mt-10 max-w-2xl">
				<div className="border border-line rounded-2xl bg-gradient-to-br from-[#121212] to-[#1a1a1a] p-8 md:p-12 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover flex flex-col gap-6">
					<h2 className="m-0 font-display text-[2rem] text-ink">Reach me directly</h2>
					<div className="flex flex-col gap-5 mt-2">
						<a className="flex items-center gap-4 text-ink-soft text-[1.15rem] hover:text-accent-ink transition-colors duration-200" href="mailto:ThaiMinhHuy1407@email.com">
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
							ThaiMinhHuy1407@email.com
						</a>
						<a className="flex items-center gap-4 text-ink-soft text-[1.15rem] hover:text-accent-ink transition-colors duration-200" href="https://github.com/AkiraTomori" target="_blank" rel="noreferrer">
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
							github.com/AkiraTomori
						</a>
						<a className="flex items-center gap-4 text-ink-soft text-[1.15rem] hover:text-accent-ink transition-colors duration-200" href="https://www.linkedin.com/in/huy-thai-minh-b0b9953b1/" target="_blank" rel="noreferrer">
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
							linkedin.com/in/huy-thai-minh-b0b9953b1
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
