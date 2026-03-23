const Contact = () => {
	return (
		<section className="page contact-page">
			<p className="eyebrow">Contact</p>
			<h1>Lets build something useful together.</h1>
			<p className="lead">
				Available for freelance collaboration, internships, and product-focused
				frontend roles.
			</p>

			<div className="contact-layout">
				<div className="panel contact-links">
					<h2>Reach me directly</h2>
					<a href="mailto:hello.minhdev@gmail.com">hello.minhdev@gmail.com</a>
					<a href="https://github.com" target="_blank" rel="noreferrer">
						github.com/minhdev
					</a>
					<a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
						linkedin.com/in/minhdev
					</a>
				</div>

				<form className="panel contact-form" onSubmit={(event) => event.preventDefault()}>
					<h2>Quick Message</h2>
					<label htmlFor="name">Name</label>
					<input id="name" type="text" placeholder="Your name" />

					<label htmlFor="email">Email</label>
					<input id="email" type="email" placeholder="your@email.com" />

					<label htmlFor="message">Message</label>
					<textarea id="message" rows="5" placeholder="Tell me about your idea..." />

					<button type="submit" className="btn btn-primary">
						Send Message
					</button>
				</form>
			</div>
		</section>
	);
};

export default Contact;
