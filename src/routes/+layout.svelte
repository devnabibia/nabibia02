<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { initTheme } from '#lib/stores/theme.svelte';
	import { GITHUB_LINK, SITE_URL, EMAIL, isLinkReady } from '#lib/constants/links';

	let { children } = $props();

	onMount(() => {
		initTheme();
	});

	const siteReady = isLinkReady(SITE_URL);
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Devnabibia',
		description: 'Independent software venture building practical digital products and custom software.',
		...(siteReady ? { url: SITE_URL } : {}),
		email: EMAIL,
		founder: {
			'@type': 'Person',
			name: 'Dennis Nangendo'
		},
		address: {
			'@type': 'PostalAddress',
			addressCountry: 'KE'
		},
		sameAs: [GITHUB_LINK]
	};
</script>

<svelte:head>
	<title>Devnabibia | Software for people building what’s next</title>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
	<meta
		name="description"
		content="Devnabibia builds practical software products and custom digital solutions for individuals, startups and businesses in Kenya and beyond."
	/>
	<meta name="keywords" content="Devnabibia, software development, custom software, backend engineering, Kenya, SaaS products" />
	<meta property="og:title" content="Devnabibia | Software for people building what’s next" />
	<meta
		property="og:description"
		content="Explore our software products and work with us on custom software, backend engineering and cloud solutions."
	/>
	<meta property="og:type" content="website" />
	{#if siteReady}
		<meta property="og:url" content={SITE_URL} />
		<link rel="canonical" href={SITE_URL} />
	{/if}
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="Devnabibia | Software for people building what’s next" />
	<meta
		name="twitter:description"
		content="Practical software products and custom digital solutions for businesses and people building what’s next."
	/>
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}<\\/script>`}
</svelte:head>

{@render children()}
