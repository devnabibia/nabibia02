<script lang="ts">
	const products = [
		{ name: 'TouchIn', type: 'Business operations', description: 'Keep products, stock movements, branches and sales in one clear place. Built for retailers and growing businesses.', tags: ['Inventory', 'Multi-branch', 'Reporting'], href: 'https://github.com/devnabibia/TouchIn', status: 'Product in development', mark: 'TI', tone: 'blue' },
		{ name: 'WSChat', type: 'Team communication', description: 'A real-time messaging platform focused on dependable conversations, presence and modern team communication.', tags: ['Messaging', 'Real-time', 'Voice & video work'], href: 'https://github.com/devnabibia/wschat', status: 'Product in development', mark: 'WS', tone: 'violet' },
		{ name: 'Finance Tracker', type: 'Personal finance', description: 'Track accounts and transactions, understand spending and build better day-to-day money habits.', tags: ['Budgets', 'Transactions', 'Insights'], href: 'https://github.com/devnabibia/finance_tracker', status: 'Product in development', mark: 'FT', tone: 'green' },
		{ name: 'Fursa', type: 'Jobs & opportunity', description: 'A Kenya-focused platform designed to connect job seekers and employers through practical hiring workflows.', tags: ['Job discovery', 'Applications', 'Hiring'], href: 'https://github.com/devnabibia/Fursa', status: 'Product in development', mark: 'FU', tone: 'orange' },
		{ name: 'OptechLS', type: 'Commerce tools', description: 'A lightweight shop experience for product catalogues, orders and everyday merchant operations.', tags: ['Online shop', 'Orders', 'Products'], href: 'https://github.com/devnabibia/optechLs', status: 'Product in development', mark: 'OP', tone: 'pink' },
		{ name: 'Invoicer', type: 'Payments & invoicing', description: 'An invoicing concept for freelancers and small businesses, with payment workflows and customer reminders.', tags: ['Invoicing', 'M-Pesa workflows', 'Reminders'], href: 'https://github.com/devnabibia/invoicer', status: 'Project', mark: 'IN', tone: 'blue' }
	];

	const services = [
		{ number: '01', title: 'Custom software development', text: 'Web applications and internal tools shaped around the way your business actually works.' },
		{ number: '02', title: 'Backend & API engineering', text: 'Reliable services, integrations, databases and the systems that keep products running.' },
		{ number: '03', title: 'Cloud & deployment', text: 'Practical help deploying, connecting and maintaining applications in the cloud.' },
		{ number: '04', title: 'Technical consulting', text: 'Architecture reviews, troubleshooting and hands-on guidance for your next build.' }
	];
</script>

<svelte:head>
	<title>Devnabibia | Software for people building what’s next</title>
	<meta name="description" content="Devnabibia builds practical software products and custom digital solutions for individuals, startups and businesses in Kenya and beyond." />
	<meta property="og:title" content="Devnabibia | Software for people building what’s next" />
	<meta property="og:description" content="Explore our software products and work with us on custom software, backend engineering and cloud solutions." />
	<meta property="og:type" content="website" />
	<meta name="theme-color" content="#f7f8fa" />
</svelte:head>

<div class="site-shell">
	<header class="topbar">
		<a class="brand" href="#home" aria-label="Devnabibia home"><span class="brand-mark">D<span>.</span></span><span>devnabibia</span></a>
		<nav aria-label="Main navigation">
			<a href="#products">Products</a>
			<a href="#services">Services</a>
			<a href="#about">About</a>
			<a href="#contact">Contact</a>
		</nav>
		<a class="nav-cta" href="mailto:nangendodennis@gmail.com?subject=Devnabibia%20business%20enquiry">Talk to us <span>↗</span></a>
	</header>

	<main>
		<section class="hero" id="home">
			<div class="hero-copy">
				<div class="eyebrow"><span class="status-dot"></span> INDEPENDENT SOFTWARE STUDIO · KENYA</div>
				<h1>Software that moves <em>your work</em> forward.</h1>
				<p class="hero-lead">We build practical digital products and custom software that help people and businesses work smarter, serve customers better and grow with confidence.</p>
				<div class="hero-actions">
					<a class="button primary" href="#products">Explore our products <span>↘</span></a>
					<a class="button secondary" href="#contact">Discuss a project <span>↗</span></a>
				</div>
				<div class="hero-foot"><span>Built with purpose.</span><span>Designed for real-world problems.</span></div>
			</div>
			<div class="hero-visual" aria-label="Abstract illustration representing connected software products">
				<div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
				<div class="visual-label label-top">IDEAS → SYSTEMS</div>
				<div class="visual-core"><div class="core-logo">D<span>.</span></div><div class="core-caption">BUILD · CONNECT · GROW</div></div>
				<div class="float-card card-a"><span class="mini-icon blue">TI</span><span><b>TouchIn</b><small>Business operations</small></span><i>↗</i></div>
				<div class="float-card card-b"><span class="mini-icon violet">WS</span><span><b>WSChat</b><small>Team communication</small></span><i>↗</i></div>
				<div class="float-card card-c"><span class="mini-icon green">FT</span><span><b>Finance Tracker</b><small>Personal finance</small></span><i>↗</i></div>
				<div class="visual-label label-bottom">A GROWING SUITE OF PRODUCTS</div>
			</div>
		</section>

		<section class="trust-strip" aria-label="What we focus on">
			<span>PRODUCT THINKING</span><b></b><span>ENGINEERING</span><b></b><span>RELIABLE SYSTEMS</span><b></b><span>BUSINESS VALUE</span>
		</section>

		<section class="section products-section" id="products">
			<div class="section-heading">
				<div><div class="eyebrow">01 / OUR PRODUCTS</div><h2>Tools for the way<br /><em>work happens.</em></h2></div>
				<p>We create focused software for everyday challenges. Explore what we're building and talk to us about early access, a walkthrough or a product partnership.</p>
			</div>
			<div class="product-grid">
				{#each products as product}
					<article class="product-card">
						<div class="product-top"><span class="product-mark {product.tone}">{product.mark}</span><span class="product-type">{product.type}</span></div>
						<h3>{product.name}</h3>
						<p>{product.description}</p>
						<div class="tag-list">{#each product.tags as tag}<span>{tag}</span>{/each}</div>
						<div class="product-bottom"><span class="product-status"><i></i>{product.status}</span><a href={product.href} target="_blank" rel="noreferrer">Explore project <span>↗</span></a></div>
					</article>
				{/each}
			</div>
			<p class="section-note">Product availability and features vary by project. Contact us for a demonstration or current release information.</p>
		</section>

		<section class="services-section" id="services">
			<div class="section services-inner">
				<div class="section-heading light-heading">
					<div><div class="eyebrow">02 / WHAT WE DO</div><h2>From first idea<br />to <em>working software.</em></h2></div>
					<p>Need something beyond an off-the-shelf product? We work with you to understand the problem, shape the solution and deliver software with a clear purpose.</p>
				</div>
				<div class="service-list">
					{#each services as service}
						<div class="service-row"><span class="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><span class="service-arrow">↗</span></div>
					{/each}
				</div>
				<a class="button light-button" href="mailto:nangendodennis@gmail.com?subject=Custom%20software%20enquiry">Tell us what you need <span>↗</span></a>
			</div>
		</section>

		<section class="section about-section" id="about">
			<div class="about-kicker"><div class="eyebrow">03 / ABOUT DEVNABIBIA</div><div class="about-stamp">INDEPENDENT<br />BY DESIGN</div></div>
			<div class="about-content"><h2>Small enough to care.<br /><em>Technical enough to deliver.</em></h2><p>Devnabibia is an independent software venture founded by Dennis Nangendo, a software engineer based in Kenya. We bring product thinking and hands-on engineering together to build useful applications, dependable backend systems and digital tools that solve practical problems.</p><p>Our work spans business software, communication, finance, commerce and custom development. We believe good software should be understandable, dependable and valuable long after launch.</p><a class="text-link" href="https://github.com/devnabibia" target="_blank" rel="noreferrer">Explore our engineering work <span>↗</span></a></div>
		</section>

		<section class="contact-section" id="contact">
			<div class="section contact-inner">
				<div class="eyebrow">04 / START A CONVERSATION</div>
				<h2>Have a problem<br />worth <em>solving?</em></h2>
				<p>Tell us about your business, your idea or the workflow you'd like to improve. We'll get back to you to discuss a practical next step.</p>
				<div class="contact-actions"><a class="button primary" href="mailto:nangendodennis@gmail.com?subject=Let's%20work%20together">Email Devnabibia <span>↗</span></a><a class="contact-email" href="mailto:nangendodennis@gmail.com">nangendodennis@gmail.com</a></div>
				<div class="contact-meta"><span>Based in Kenya · Working globally</span><span>Custom software · Product enquiries · Partnerships</span></div>
			</div>
		</section>
	</main>

	<footer class="footer"><a class="brand footer-brand" href="#home"><span class="brand-mark">D<span>.</span></span><span>devnabibia</span></a><span>Software for people building what’s next.</span><div><a href="https://github.com/devnabibia" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://medium.com/@devnabibia" target="_blank" rel="noreferrer">Medium ↗</a><a href="mailto:nangendodennis@gmail.com">Email ↗</a></div><small>© {new Date().getFullYear()} Devnabibia. All rights reserved.</small></footer>
</div>

<style>
	:global(*){box-sizing:border-box} :global(html){scroll-behavior:smooth;scroll-padding-top:90px} :global(body){margin:0;background:#f7f8fa;color:#172235;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px} :global(a){color:inherit;text-decoration:none} .site-shell{--ink:#172235;--muted:#667386;--line:#e2e7ee;--blue:#315efb;--pale:#edf1f8;background:#f7f8fa;color:var(--ink);min-height:100vh} .topbar{height:82px;max-width:1240px;margin:auto;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)} .brand{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:750;letter-spacing:-.04em}.brand-mark{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:var(--ink);color:white;font-size:20px;font-weight:800}.brand-mark span,.core-logo span{color:#91a8ff}.topbar nav{display:flex;gap:34px;color:#657185;font-size:12px;font-weight:600}.topbar nav a:hover,.footer a:hover{color:var(--blue)}.nav-cta{font-size:12px;font-weight:700;border:1px solid #cfd7e3;border-radius:6px;padding:11px 16px}.nav-cta span{color:var(--blue);margin-left:8px}.hero{max-width:1240px;margin:auto;padding:96px 34px 88px;display:grid;grid-template-columns:1.03fr .97fr;gap:48px;align-items:center;min-height:590px}.eyebrow{font-size:10px;letter-spacing:.16em;font-weight:800;color:#52647f}.status-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#2ca879;margin-right:8px;box-shadow:0 0 0 4px #2ca8791c}.hero h1,.section-heading h2,.about-content h2,.contact-inner h2{font-size:clamp(46px,6vw,76px);line-height:1.02;letter-spacing:-.065em;margin:25px 0 22px;font-weight:760}.hero h1 em,.section-heading h2 em,.about-content h2 em,.contact-inner h2 em{font-family:Georgia,serif;font-weight:400;color:var(--blue)}.hero-lead{font-size:16px;line-height:1.8;color:var(--muted);max-width:540px}.hero-actions{display:flex;gap:12px;margin-top:32px;flex-wrap:wrap}.button{display:inline-flex;align-items:center;gap:22px;padding:15px 19px;border-radius:6px;font-size:12px;font-weight:750;transition:transform .2s,background .2s}.button:hover{transform:translateY(-2px)}.button.primary{background:var(--blue);color:white;box-shadow:0 9px 24px #315efb24}.button.primary:hover{background:#214ce4}.button.secondary{border:1px solid #d3dae5;background:white}.button span{font-size:16px}.hero-foot{display:flex;gap:22px;margin-top:54px;color:#8a95a5;font-size:10px;letter-spacing:.04em}.hero-visual{height:420px;position:relative;display:grid;place-items:center;background:radial-gradient(ellipse at center,#e8edfb 0%,#f0f3f9 45%,#f7f8fa 72%);border-radius:24px;overflow:hidden}.orbit{position:absolute;border:1px solid #cdd7f0;border-radius:50%;transform:rotate(-24deg)}.orbit-one{width:390px;height:210px}.orbit-two{width:470px;height:280px;transform:rotate(28deg)}.visual-core{width:145px;height:145px;border-radius:32px;background:#18253b;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 25px 55px #18253b35;z-index:1}.core-logo{font-size:64px;font-weight:800;letter-spacing:-.1em;color:white;line-height:1}.core-caption{font-size:7px;letter-spacing:.18em;color:#b8c5dd;margin-top:10px}.visual-label{position:absolute;font-size:8px;letter-spacing:.2em;color:#8593ac;font-weight:800}.label-top{top:32px;left:38px}.label-bottom{bottom:28px;right:34px}.float-card{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;background:#fff;padding:12px 14px;border:1px solid #e1e7f0;border-radius:10px;box-shadow:0 12px 32px #263b5c12;min-width:175px}.float-card b,.float-card small{display:block}.float-card b{font-size:10px}.float-card small{font-size:8px;color:#8490a1;margin-top:3px}.float-card i{margin-left:auto;color:#9ba8bb;font-style:normal}.mini-icon,.product-mark{display:grid;place-items:center;border-radius:8px;font-size:10px;font-weight:800;width:34px;height:34px}.blue{background:#e9efff;color:#315efb}.violet{background:#f0eaff;color:#7952d5}.green{background:#e4f6ee;color:#19875b}.orange{background:#fff0df;color:#c77b23}.pink{background:#ffebf0;color:#bd5573}.card-a{top:72px;right:18px}.card-b{left:8px;top:190px}.card-c{right:28px;bottom:65px}.trust-strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:flex;justify-content:center;align-items:center;gap:30px;padding:22px 20px;color:#8591a2;font-size:9px;letter-spacing:.17em;font-weight:800;flex-wrap:wrap}.trust-strip b{width:4px;height:4px;background:#9eabc0;border-radius:50%}.section{max-width:1172px;margin:auto;padding:110px 34px}.section-heading{display:flex;justify-content:space-between;align-items:end;gap:45px;margin-bottom:48px}.section-heading h2,.about-content h2,.contact-inner h2{font-size:clamp(40px,5vw,60px);margin:18px 0 0}.section-heading>p{max-width:370px;color:var(--muted);line-height:1.85;margin:0 0 7px;font-size:13px}.product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.product-card{background:white;border:1px solid var(--line);border-radius:11px;padding:24px;min-height:275px;display:flex;flex-direction:column;transition:transform .2s,border-color .2s,box-shadow .2s}.product-card:hover{transform:translateY(-4px);border-color:#bdcafa;box-shadow:0 16px 36px #263b5c0c}.product-top{display:flex;align-items:center;justify-content:space-between}.product-mark{width:40px;height:40px;font-size:11px}.product-type{font-size:9px;color:#8290a3;font-weight:650}.product-card h3{font-size:20px;letter-spacing:-.04em;margin:22px 0 8px}.product-card>p{color:var(--muted);font-size:11px;line-height:1.75;margin:0;min-height:58px}.tag-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:18px}.tag-list span{font-size:8px;padding:5px 7px;background:#f2f5f9;border-radius:4px;color:#65748b}.product-bottom{margin-top:auto;padding-top:22px;display:flex;justify-content:space-between;align-items:center;gap:8px}.product-status{font-size:8px;color:#8994a4}.product-status i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#d99b4b;margin-right:6px}.product-bottom a,.text-link{font-size:10px;color:var(--blue);font-weight:750}.product-bottom a span,.text-link span{margin-left:5px}.section-note{color:#929dad;font-size:10px;margin-top:20px}.services-section{background:#172235;color:#fff}.services-inner{padding-top:100px;padding-bottom:100px}.light-heading .eyebrow{color:#9db4ff}.light-heading h2{color:white}.light-heading h2 em{color:#9db4ff}.light-heading>p{color:#aab5c5}.service-list{border-top:1px solid #ffffff24;margin:44px 0 36px}.service-row{display:grid;grid-template-columns:55px 1fr 1fr 20px;align-items:center;gap:20px;padding:23px 0;border-bottom:1px solid #ffffff24}.service-number{font-size:10px;color:#91a8ff}.service-row h3{font-size:15px;margin:0;letter-spacing:-.02em}.service-row p{font-size:11px;line-height:1.7;color:#aab5c5;margin:0}.service-arrow{color:#91a8ff}.light-button{background:white;color:#172235}.light-button:hover{background:#eaf0ff}.about-section{display:grid;grid-template-columns:.65fr 1.35fr;gap:70px}.about-kicker{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}.about-stamp{border:1px solid #d9e0ea;border-radius:50%;width:100px;height:100px;display:grid;place-content:center;text-align:center;font-size:8px;letter-spacing:.15em;line-height:1.6;color:#7b8aa0;transform:rotate(-12deg)}.about-content h2{font-size:clamp(36px,4.5vw,54px);margin:0 0 27px}.about-content p{font-size:13px;line-height:1.9;color:var(--muted);max-width:690px}.text-link{display:inline-block;margin-top:16px}.contact-section{background:#eaf0fb}.contact-inner{padding-top:94px;padding-bottom:75px}.contact-inner .eyebrow{color:#526cae}.contact-inner h2{font-size:clamp(48px,6vw,72px)}.contact-inner>p{max-width:480px;color:#65738a;line-height:1.8;font-size:13px;margin:20px 0 28px}.contact-actions{display:flex;align-items:center;gap:24px;flex-wrap:wrap}.contact-email{font-size:11px;color:#53627a}.contact-meta{display:flex;justify-content:space-between;gap:20px;border-top:1px solid #d3ddec;margin-top:76px;padding-top:18px;color:#8190a6;font-size:9px}.footer{max-width:1240px;margin:auto;padding:26px 34px;display:flex;align-items:center;gap:22px;color:#8b96a6;font-size:9px}.footer-brand{color:var(--ink);font-size:13px}.footer-brand .brand-mark{width:28px;height:28px;font-size:16px}.footer>div{display:flex;gap:18px;margin-left:auto}.footer small{font-size:9px}
	@media(max-width:850px){.hero{grid-template-columns:1fr;padding-top:70px;gap:35px}.hero-visual{max-width:620px;width:100%;margin:auto}.product-grid{grid-template-columns:repeat(2,1fr)}.section-heading{align-items:start;flex-direction:column;gap:20px}.about-section{gap:35px}.footer{flex-wrap:wrap}.footer>div{margin-left:0}.footer small{width:100%}}
	@media(max-width:600px){.topbar{height:70px;padding:0 19px}.topbar nav{gap:14px;font-size:10px}.topbar nav a:nth-child(3){display:none}.nav-cta{padding:9px 10px;font-size:10px}.brand{font-size:14px}.brand-mark{width:30px;height:30px}.hero{padding:64px 21px 60px;min-height:auto}.hero h1{font-size:49px}.hero-lead{font-size:14px}.hero-foot{gap:12px;flex-wrap:wrap;margin-top:35px}.hero-visual{height:330px}.orbit-one{width:300px;height:170px}.orbit-two{width:350px;height:220px}.visual-core{width:115px;height:115px;border-radius:26px}.core-logo{font-size:52px}.float-card{min-width:145px;padding:9px}.card-a{right:5px;top:45px}.card-b{left:2px;top:155px}.card-c{right:5px;bottom:45px}.trust-strip{gap:12px;font-size:8px}.section{padding:76px 21px}.section-heading h2,.about-content h2{font-size:43px}.product-grid{grid-template-columns:1fr}.product-card{min-height:255px}.service-row{grid-template-columns:30px 1fr 15px;gap:12px}.service-row p{grid-column:2/3;grid-row:2;margin-top:-5px}.service-arrow{grid-column:3;grid-row:1}.services-inner{padding-top:75px;padding-bottom:75px}.about-section{grid-template-columns:1fr;gap:28px}.about-stamp{width:76px;height:76px}.about-content h2{margin-top:0}.contact-inner{padding-top:75px;padding-bottom:60px}.contact-meta{flex-direction:column;margin-top:55px}.footer{padding:24px 21px;gap:14px}.footer>span{width:100%;order:2}.footer>div{width:100%;order:3}.footer small{order:4}}
	@media(max-width:390px){.topbar nav{gap:10px}.topbar nav a:nth-child(2){display:none}.nav-cta{padding:8px}.hero h1{font-size:43px}.hero-visual{height:300px}.float-card{min-width:132px}.float-card small{font-size:7px}}
	@media(prefers-reduced-motion:reduce){:global(html){scroll-behavior:auto}.button,.product-card{transition:none}}
</style>
