import {
	INVOICER_LINK,
	WSCHAT_LINK,
	MARTPRO_LINK,
	WISDOM_TCP_LINK,
	CLOUD_MESSAGING_LINK,
	MICROSERVICES_LINK,
	FURSA_LINK,
	OPTECHLS_LINK,
	FINANCE_TRACKER_LINK,
	CARD_APPLICATION_LINK,
	PAYNEXA_LINK,
	SOKOLINK_LINK,
	KESTREL_LINK,
	MICROLEND_LINK
} from '#lib/constants/links';

export type ProjectBadge = 'gallery' | 'productivity' | 'finance' | 'ecommerce' | null;

export interface Project {
	title: string;
	/** What the project is for. */
	scope: string;
	/** Optional longer note on how it was built. Leave empty to hide it. */
	story: string;
	stack: string[];
	link: string;
	badge: ProjectBadge;
	/** Screenshot path under /static, e.g. '/projects/name.png'. Leave empty for a letter tile. */
	image: string;
	imagePosition?: 'top' | 'center';
	featured?: boolean;
	muted?: boolean;
}

export const projects: Project[] = [
	{
		title: 'WSChat',
		scope:
			'A real-time communication platform built around Go and WebSockets, with user accounts and live messaging. Voice and video calling are part of the ongoing product work.',
		story:
			'Focused on dependable real-time delivery, connection management and a production-ready backend, with a typed web client and deployment workflow.',
		stack: ['Go', 'WebSockets', 'TypeScript', 'PostgreSQL', 'WebRTC'],
		link: WSCHAT_LINK,
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'Finance Tracker',
		scope:
			'A personal finance application for managing accounts, recording transactions and understanding spending through a clean dashboard.',
		story:
			'Built with a Go API and Svelte frontend, with PostgreSQL-backed persistence and a deployment setup designed for public access.',
		stack: ['Go', 'Svelte', 'TypeScript', 'PostgreSQL'],
		link: FINANCE_TRACKER_LINK,
		badge: 'finance',
		image: '',
		featured: true
	},
	{
		title: 'Fursa',
		scope:
			'A Kenya-focused jobs platform connecting job seekers with employers through vacancy discovery, applications and recruitment workflows.',
		story:
			'Designed around practical local hiring needs, with a Go backend, Svelte interface and persistent application data.',
		stack: ['Go', 'Svelte', 'TypeScript', 'PostgreSQL'],
		link: FURSA_LINK,
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'Inventra',
		scope:
			'A multi-branch inventory management API for products, stock movements, sales, branches and operational reporting.',
		story:
			'Built with Go and SQLite, with an emphasis on clear API boundaries and business workflows across multiple branches.',
		stack: ['Go', 'SQLite', 'REST API'],
		link: 'https://github.com/devnabibia/Inventra',
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'OptechLS',
		scope:
			'A lightweight shop and order-management application for maintaining product stock, tracking customer orders and notifying the shop owner.',
		story:
			'The interface is being refined with Svelte, with the focus on making everyday shop operations straightforward.',
		stack: ['Svelte', 'TypeScript', 'E-commerce'],
		link: OPTECHLS_LINK,
		badge: 'ecommerce',
		image: ''
	},
	{
		title: 'Invoicer',
		scope:
			'An invoicing tool for freelancers and small businesses, with M-Pesa payment links, automatic payment updates and SMS/email reminders.',
		story:
			'Built as a Go application with a Safaricom payment simulator so payment flows can be tested without live credentials.',
		stack: ['Go', 'M-Pesa', 'SMS', 'Email'],
		link: INVOICER_LINK,
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'MartPro',
		scope:
			'A point-of-sale and inventory system with barcode checkout, discounts, tax, multiple payment methods, low-stock alerts and sales reports.',
		story: '',
		stack: ['Go', 'React', 'TypeScript'],
		link: MARTPRO_LINK,
		badge: null,
		image: ''
	},
	{
		title: 'Wisdom TCP Server',
		scope:
			'A TCP server that uses Proof of Work (PoW) as a resource-cost mechanism to help protect access while serving random quotes.',
		story: '',
		stack: ['Go', 'TCP', 'Proof of Work'],
		link: WISDOM_TCP_LINK,
		badge: null,
		image: ''
	},
	{
		title: 'Cloud Messaging App',
		scope:
			'A cloud messaging application that uses Application Default Credentials (ADC) to access cloud services.',
		story: '',
		stack: ['Cloud Messaging', 'Application Default Credentials'],
		link: CLOUD_MESSAGING_LINK,
		badge: null,
		image: ''
	},
	{
		title: 'Microservices',
		scope:
			'A Go-based distributed-systems project exploring how an application can be divided into focused services with clear boundaries and service-to-service communication.',
		story:
			'Built as a hands-on study of microservice architecture, containerized development and the operational concerns involved in running multiple services.',
		stack: ['Go', 'Docker', 'Microservices', 'REST APIs'],
		link: MICROSERVICES_LINK,
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'Card Application',
		scope:
			'A card-management and transaction application for creating and managing cards, viewing card details and processing card transactions.',
		story:
			'Built with a Go backend and containerized supporting services, including Redis and MySQL, to explore reliable API and transaction workflows.',
		stack: ['Go', 'Redis', 'MySQL', 'Docker', 'REST API'],
		link: CARD_APPLICATION_LINK,
		badge: 'finance',
		image: '',
		featured: true
	},
	{
		title: 'PayNexa',
		scope:
			'A Rust-based payment orchestration and reconciliation API that models organisations, payment providers, invoices, payments and signed event records, with sandbox adapters for M-Pesa, Airtel and cards.',
		story:
			'Explores provider abstraction, idempotent payment requests and reconciliation workflows. The repository documents remaining production work, including live provider integrations and reliable webhook delivery.',
		stack: ['Rust', 'Axum', 'Tokio', 'PostgreSQL', 'REST API'],
		link: PAYNEXA_LINK,
		badge: 'finance',
		image: '',
		featured: true
	},
	{
		title: 'SokoLink',
		scope:
			'An agricultural logistics platform for matching farmers’ produce with buyers, transporters and cold-storage facilities before produce spoils.',
		story:
			'Combines a Go API, Rust matching engine and React dashboard. PostgreSQL is the source of truth, with NATS events and Redis geospatial indexing supporting dispatch workflows.',
		stack: ['Go', 'Rust', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'NATS'],
		link: SOKOLINK_LINK,
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'Kestrel',
		scope:
			'A security monitoring and threat-detection system that ingests server events, correlates suspicious activity into alerts and streams incidents to a live analyst dashboard.',
		story:
			'Uses a Go ingestion and correlation core, a Rust detection engine and a Go log shipper for sources such as nginx and SSH authentication logs.',
		stack: ['Go', 'Rust', 'React', 'TypeScript', 'SSE', 'Cybersecurity'],
		link: KESTREL_LINK,
		badge: null,
		image: '',
		featured: true
	},
	{
		title: 'MicroLend',
		scope:
			'A microfinance loan-management system for borrower onboarding, loan applications, approvals, disbursements, repayment schedules, arrears tracking and portfolio reporting.',
		story:
			'Built with a Go REST API and React frontend, with role-based workflows, audit trails and persistence adapters for PostgreSQL, Firestore and local development.',
		stack: ['Go', 'React', 'TypeScript', 'PostgreSQL', 'Firebase', 'REST API'],
		link: MICROLEND_LINK,
		badge: 'finance',
		image: '',
		featured: true
	}

];
