export interface Article {
	title: string;
	publication: string;
	description: string;
	url: string;
	date: string;
}

export const articles: Article[] = [
	{
		title: 'Implementing WebSockets in Golang: Real-Time Communication for Modern Applications',
		publication: 'Medium',
		description: 'Building real-time communication with Go WebSockets, including connections and message broadcasting.',
		url: 'https://medium.com/@devnabibia/implementing-websockets-in-golang-real-time-communication-for-modern-applications-aaa1e5e45e72',
		date: 'Jan 2025'
	},
	{
		title: 'Fetching dynamically structured data in a CMS with GraphQL',
		publication: 'Medium',
		description: 'Exploring GraphQL data fetching with a CMS and ways to handle dynamically structured content.',
		url: 'https://medium.com/@devnabibia/fetching-dynamically-structured-data-in-a-cms-with-graphql-0180d7c95bdd',
		date: 'Mar 2024'
	},
	{
		title: 'Building an OTP Verification System with Node.js and MongoDB',
		publication: 'Medium',
		description: 'A step-by-step walkthrough of adding one-time password verification to a Node.js application.',
		url: 'https://medium.com/@devnabibia/building-an-otp-verification-system-with-node-js-and-mongodb-675c3e424cf1',
		date: 'Feb 2024'
	},
	{
		title: 'Authentication and Authorization concepts you must know',
		publication: 'Medium',
		description: 'A practical introduction to identity, access control, SSO, OAuth 2.0 and JWTs.',
		url: 'https://medium.com/@devnabibia/authentication-and-authorization-concepts-you-must-know-38bd9c367ec0',
		date: 'Jan 2024'
	},
	{
		title: 'How to use Git and GitHub while working with teams',
		publication: 'Medium',
		description: 'Team workflows for branching, feature development, and collaborating with Git and GitHub.',
		url: 'https://medium.com/@devnabibia/how-to-use-git-and-github-while-working-with-teams-d8dbe18cbb86',
		date: 'Feb 2024'
	},
	{
		title: 'My Journey in Tech: From Hello World to a Backend Engineer!',
		publication: 'Medium',
		description: 'A personal account of learning software development and finding a focus in backend engineering.',
		url: 'https://medium.com/@devnabibia/my-journey-in-tech-from-hello-world-to-a-backend-engineer-d6b258b34484',
		date: 'Jan 2024'
	}
];
