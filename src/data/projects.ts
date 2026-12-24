// One step of a BPMN-style process diagram.
export type FlowStep =
	| { type: 'start'; label: string }
	| { type: 'task'; label: string }
	| { type: 'gateway'; label: string; otherwise?: string }
	| { type: 'end'; label: string };

export interface Project {
	id: string;
	title: string;
	subtitle: string;
	summary: string;
	problem: string;
	solution: string;
	role: string;
	built: string[];
	architecture: { label: string; value: string }[];
	stack: string[];
	tradeoffs?: string;
	tests?: string;
	deployment?: string;
	security?: string;
	results?: string;
	codeNote: string;
	process?: { title: string; steps: FlowStep[] };
	// What kind of build it was, shown in the case study's facts column.
	kind: string;
	// Two or three figures for the top of the case study and the project cards.
	highlights?: { value: string; label: string }[];
	// A screenshot saved in public/projects/ (for example projects/bar-pos.png), shown on the
	// cards and the case study. Blur any real client data first.
	image?: { src: string; alt: string };
	color: string;
	featured: boolean;
}

export const projects: Project[] = [
	{
		id: 'plant-maintenance-management-system',
		title: 'Plant Maintenance and Asset Management',
		subtitle: 'Industrial Operations · Maintenance Planning · Fixed Assets · SAP Business One',
		summary:
			'One system for maintenance planning, spare parts and fixed assets, synced with SAP Business One through a dedicated integration gateway.',
		problem:
			'A gas company was planning maintenance, controlling spare parts and accounting for fixed assets across separate tools. Jobs were hard to trace back to equipment, and nobody could see which assets were worth keeping.',
		solution:
			'A maintenance and asset platform that takes a maintenance need from notification to a verified, closed work order, controls spare parts, runs the fixed asset register and scores each asset on cost and value. A separate gateway service keeps it in step with SAP Business One.',
		role:
			'I built the application and the SAP integration gateway as a developer at DBS Devoted Business Solutions, and I ran the rollout to the client.',
		built: [
			'Maintenance notifications for planned, corrective and emergency work, converted into work orders through a controlled flow.',
			'Technician assignment, task execution with actual hours, and supervisor verification before a work order closes.',
			'Spare parts control from request through approval, issue, return and receipt.',
			'Recurring planned-maintenance work orders generated automatically.',
			'A fixed asset register with acquisitions, accounting periods and depreciation, plus asset scorecards that weigh revenue, maintenance cost, depreciation and use.',
			'A FastAPI gateway that turns business commands from the app into SAP Business One Service Layer calls, for customers, sites, items and stock balances.',
		],
		architecture: [
			{ label: 'Application', value: 'Laravel 12 with Blade and Tailwind CSS 4, database-backed sessions, cache and queues' },
			{ label: 'Database', value: 'PostgreSQL 17 as the only supported database' },
			{ label: 'Integration', value: 'Encrypted outbox and inbox in the app, plus a FastAPI gateway with durable, idempotent commands' },
			{ label: 'ERP', value: 'SAP Business One Service Layer for business partners, items and inventory' },
		],
		stack: ['Laravel 12', 'PostgreSQL 17', 'Tailwind CSS 4', 'Python 3.13', 'FastAPI', 'SQLAlchemy', 'SAP Business One'],
		tradeoffs:
			'I chose an outbox and inbox over direct SAP calls, so a slow or offline SAP server never blocks work on the floor. The cost is eventual consistency and a sync monitor to watch. When SAP and the app both change a record, SAP wins and both versions are kept for review. The app sends business commands to the gateway and never talks to SAP directly, so all SAP knowledge lives in one service.',
		tests:
			'More than 400 automated test cases in the application, covering the work order flow, planner scheduling, spare parts, SAP sync, role access, record visibility and administrator MFA. The gateway has 86 pytest tests, and CI checks formatting, linting and tests on every push.',
		deployment:
			"The application runs on the client's Windows Server with IIS. A production check command confirms PostgreSQL 17, the database login's privileges, HTTPS and the app key before go-live, and a dependency audit runs before activation. Gateway migrations run as an explicit deploy step.",
		security:
			"Seven fixed roles, from system administrator to viewer, with an editable permission matrix and separation-of-duties rules that can't be bypassed. Administrators sign in with multi-factor authentication. No default users or passwords are ever seeded, and SAP credentials live only in the server's secret store. Every gateway command carries an idempotency key, so a retry never posts twice.",
		codeNote: 'Client work. The code is private, and I can walk you through it on request.',
		process: {
			title: 'Work order process',
			steps: [
				{ type: 'start', label: 'Maintenance need' },
				{ type: 'task', label: 'Submit notification' },
				{ type: 'gateway', label: 'Valid request?', otherwise: 'No: rejected' },
				{ type: 'task', label: 'Convert to planned work order' },
				{ type: 'task', label: 'Assign technicians and tasks' },
				{ type: 'task', label: 'Execute tasks and record hours' },
				{ type: 'gateway', label: 'Work verified?', otherwise: 'No: back to technician' },
				{ type: 'end', label: 'Work order closed' },
			],
		},
		kind: 'Web app and SAP integration gateway',
		highlights: [
			{ value: '400+', label: 'automated tests in the app' },
			{ value: '86', label: 'gateway tests' },
			{ value: '7', label: 'fixed user roles' },
		],
		color: 'var(--color-caramel)',
		featured: true,
	},
	{
		id: 'bar-pos',
		title: 'Bar POS',
		subtitle: 'Hospitality · Point of Sale · Offline-First',
		summary:
			'A branch-first point of sale for Zimbabwean bars, with a Windows app that keeps taking cash sales when the connection drops.',
		problem:
			'Bars in Zimbabwe need a till that keeps selling when the connection drops, with stock and cash that still add up at the end of a shift.',
		solution:
			'A point of sale with catalogue and pricing, stock receipts, USD cash checkout, sales history, staff accounts and cashier shifts. A Windows app stores offline cash sales safely on the terminal and syncs them to the branch when the connection returns.',
		role: 'I built it across the API, the browser app and the Windows app.',
		built: [
			'Catalogue and pricing, stock receipts, USD cash checkout, sales history and receipt printing.',
			'Staff accounts and cashier shifts.',
			'A Windows app that keeps taking cash sales offline and syncs them to the branch when the connection is back.',
		],
		architecture: [
			{ label: 'Backend', value: 'Laravel 13 modular monolith with PostgreSQL 17 and Sanctum cookie sessions' },
			{ label: 'Frontend', value: 'One React 19 and TypeScript app for the browser and the Windows terminal' },
			{ label: 'Desktop', value: 'Tauri 2 Windows app with SQLite and full write durability' },
			{ label: 'Repo', value: 'pnpm monorepo with api, web and desktop apps, and six architecture decision records' },
		],
		stack: ['Laravel 13', 'React 19', 'TypeScript', 'Tauri 2', 'PostgreSQL 17', 'SQLite', 'TanStack Query', 'Playwright'],
		tradeoffs:
			'A modular monolith rather than microservices, and durable events rather than full event sourcing. Offline mode covers cash sales only, and each offline sale, its outbox entry and the cart are written in one transaction.',
		tests:
			'67 API feature tests, including trading, concurrency, staff shifts and offline sync, plus 12 Playwright browser tests. GitHub Actions runs backend tests, frontend checks, browser tests and a native durability check and build on every push.',
		deployment:
			'Development builds so far: an unsigned Windows installer, and Laravel Herd for local work. Network deployment across terminals and signed installers are the next phases.',
		security:
			'Terminals are enrolled with a single-use code from a manager and get hashed device credentials. Offline cashiers work under signed four-hour leases, and Windows DPAPI encrypts sensitive local data.',
		codeNote: 'The code is private, and I can walk you through it on request.',
		process: {
			title: 'Cash sale process',
			steps: [
				{ type: 'start', label: 'Shift open' },
				{ type: 'task', label: 'Ring up items' },
				{ type: 'task', label: 'Take cash payment' },
				{ type: 'task', label: 'Save sale and outbox entry together' },
				{ type: 'gateway', label: 'Connected?', otherwise: 'No: keep on terminal and retry' },
				{ type: 'task', label: 'Sync sale to the branch' },
				{ type: 'end', label: 'Sale recorded' },
			],
		},
		kind: 'API, browser app and Windows app',
		highlights: [
			{ value: '67', label: 'API feature tests' },
			{ value: '12', label: 'browser tests' },
			{ value: '4 h', label: 'signed offline cashier lease' },
		],
		color: 'var(--color-sienna)',
		featured: true,
	},
	{
		id: 'procurement-purchase-to-pay-platform',
		title: 'Procurement and Purchase-to-Pay Platform',
		subtitle: 'Procurement Operations · Approvals · Auditability',
		summary:
			'Purchase requests, approvals, purchase orders, border updates, goods receipt and invoices in one auditable document chain.',
		problem:
			'Businesses that buy through spreadsheets and email get slow approvals, weak traceability and little shared view between procurement, logistics and finance. Imported goods add another gap: nobody can see where an order stands at the border.',
		solution:
			'A role-based purchase-to-pay platform where every document links to the one before it, from purchase request to approval, purchase order, border agent updates, goods receipt and purchase invoice.',
		role: 'I wrote the UX and role documentation, then built the platform.',
		built: [
			'Purchase requests that move from draft to submitted to approved or rejected.',
			'Conversion of approved requests into purchase orders.',
			'Border agent updates on imported purchase orders.',
			'Goods receipt against the order, then purchase invoices.',
			'A linked document chain with stored documents and an audit trail.',
			'Master data for suppliers, products, warehouses, branches, departments, projects and tax codes.',
		],
		architecture: [
			{ label: 'Backend', value: 'Laravel 12 organised by procurement, finance, master data and admin' },
			{ label: 'Frontend', value: 'Inertia and React dashboards for each team' },
			{ label: 'Governance', value: 'A policy class per document type, section-level access and an audit trail' },
			{ label: 'Documents', value: 'Linked chain from request to invoice, with stored files' },
		],
		stack: ['Laravel 12', 'Inertia', 'React', 'Pest', 'Policy-Based Access', 'Audit Logging'],
		tests:
			'75 Pest test cases covering the purchase request flow, conversion to purchase orders, the border update flow, the full document chain, section access and currency settings. GitHub Actions runs the tests and linting on every push.',
		security:
			'Policies control who can act on purchase requests, purchase orders, goods receipts, invoices and users. Section-level access limits what each team sees, and every step lands in the audit trail.',
		codeNote: 'Client work. The code is private, and I can walk you through it on request.',
		process: {
			title: 'Purchase-to-pay process',
			steps: [
				{ type: 'start', label: 'Need to buy' },
				{ type: 'task', label: 'Raise purchase request' },
				{ type: 'gateway', label: 'Approved?', otherwise: 'No: rejected' },
				{ type: 'task', label: 'Convert to purchase order' },
				{ type: 'task', label: 'Border agent updates' },
				{ type: 'task', label: 'Receive goods' },
				{ type: 'task', label: 'Process purchase invoice' },
				{ type: 'end', label: 'Order complete' },
			],
		},
		kind: 'Web platform',
		highlights: [
			{ value: '75', label: 'Pest test cases' },
			{ value: '6', label: 'linked document stages' },
		],
		color: 'var(--color-caramel)',
		featured: false,
	},
	{
		id: 'inventory-sales-management',
		title: 'Inventory and Sales Management',
		subtitle: 'Stock Control · Purchasing · Sales · SAP-Ready',
		summary:
			'Stock across warehouses, purchasing, sales orders and invoices, with an SAP Business One seam built in from the start.',
		problem:
			'Growing distributors need stock, purchasing and sales in one place, with a clear path to SAP Business One later.',
		solution:
			'An inventory and sales system covering products, multiple warehouses, stock movements and transfers, purchase orders, sales orders, invoices and reports, with an API for other systems.',
		role: 'I designed and built it.',
		built: [
			'Products, suppliers, customers and multiple warehouses.',
			'Stock levels, stock movements and transfers between warehouses.',
			'Purchase orders, sales orders and invoices.',
			'Reports, and an API with Sanctum tokens.',
		],
		architecture: [
			{ label: 'Backend', value: 'Laravel 13 with an API secured by Sanctum tokens' },
			{ label: 'Frontend', value: 'Inertia and React' },
			{ label: 'Integration', value: 'SAP behind an interface, with a null adapter today' },
			{ label: 'Data', value: 'Optional SAP columns already on the relevant tables' },
		],
		stack: ['Laravel 13', 'Inertia', 'React', 'Sanctum', 'Pest'],
		tradeoffs:
			'Building the SAP seam in from the start means a real SAP adapter can plug in later without changing the schema or the business code. Until then, the system runs on its own.',
		tests:
			'103 Pest test cases covering stock control, sales, procurement, products, reports, warehouses, the SAP bridge and API tokens. GitHub Actions runs the tests and linting on every push.',
		security: 'API access uses Sanctum tokens, and the tests check token authentication.',
		codeNote: 'The code is private, and I can walk you through it on request.',
		process: {
			title: 'Stock flow',
			steps: [
				{ type: 'start', label: 'Stock needed' },
				{ type: 'task', label: 'Raise purchase order' },
				{ type: 'task', label: 'Receive into warehouse' },
				{ type: 'gateway', label: 'Right warehouse?', otherwise: 'No: transfer stock' },
				{ type: 'task', label: 'Fulfil sales order' },
				{ type: 'task', label: 'Issue invoice' },
				{ type: 'end', label: 'Sale complete' },
			],
		},
		kind: 'Web app and API',
		highlights: [
			{ value: '103', label: 'Pest test cases' },
		],
		color: 'var(--color-taupe)',
		featured: false,
	},
	{
		id: 'fleet-management',
		title: 'Fleet Management',
		subtitle: 'Vehicles · Drivers · Bookings · Maintenance',
		summary:
			'A dashboard for vehicles, drivers, bookings, maintenance, fuel and expenses, with a versioned API contract for each area.',
		problem:
			'Fleet operators juggle vehicles, drivers, bookings, maintenance, fuel and expenses across separate records.',
		solution:
			'A dashboard covering vehicles and their documents, drivers, customers, bookings, maintenance, fuel, expenses, tracking, users and reports, each backed by a versioned API route.',
		role: 'I designed and built it.',
		built: [
			'Feature modules for vehicles, vehicle documents, drivers, customers, bookings, maintenance, fuel, expenses, tracking, users and reports.',
			'Versioned API routes under /api/v1 for each area.',
			'A mock mode with built-in data, so every screen runs without a backend.',
		],
		architecture: [
			{ label: 'Framework', value: 'Next.js 16 App Router with React 19 and TypeScript' },
			{ label: 'Data', value: 'TanStack Query and Axios, switchable between mock and real API' },
			{ label: 'UI', value: 'Tailwind CSS 4, shadcn/ui and Radix' },
			{ label: 'Auth and forms', value: 'NextAuth v5, React Hook Form and Zod' },
		],
		stack: ['Next.js 16', 'React 19', 'TypeScript', 'TanStack Query', 'NextAuth', 'Vitest'],
		tradeoffs:
			'One setting switches the app between built-in mock data and the real API, so every screen could be built and demonstrated before the backend existed.',
		tests: '39 Vitest tests on the server layer, plus a test that checks the API route contracts.',
		security: 'Sign-in through NextAuth v5.',
		codeNote: 'The code is private, and I can walk you through it on request.',
		process: {
			title: 'Booking flow',
			steps: [
				{ type: 'start', label: 'Booking request' },
				{ type: 'task', label: 'Assign vehicle and driver' },
				{ type: 'task', label: 'Track the trip' },
				{ type: 'task', label: 'Log fuel and expenses' },
				{ type: 'gateway', label: 'Service due?', otherwise: 'Yes: schedule maintenance' },
				{ type: 'end', label: 'Vehicle available' },
			],
		},
		kind: 'Dashboard',
		highlights: [
			{ value: '39', label: 'Vitest tests' },
			{ value: '11', label: 'feature modules' },
		],
		color: 'var(--color-sienna)',
		featured: false,
	},
	{
		id: 'legal-case-management-system',
		title: 'Legal Case Management System',
		subtitle: 'Law Firm Operations · Case Tracking · Secure Access',
		summary:
			'Cases, clients, documents, schedules and billing in one role-based platform for legal teams.',
		problem:
			'Law firms often manage cases, clients, documents, schedules, and billing across separate systems, which slows down daily work and limits visibility into team workload, revenue, and performance.',
		solution:
			'A role-based legal case management platform that centralizes case tracking, client records, document workflows, scheduling, billing, and reporting in one dashboard, with secure authentication and two-factor authentication support for legal teams.',
		role: 'I designed, built and deployed it.',
		built: [
			'Case tracking and client records.',
			'Document workflows tied to each case.',
			'Scheduling, billing and reporting in one dashboard.',
		],
		architecture: [
			{ label: 'Access', value: 'Role-based permissions with secure authentication and 2FA support' },
			{ label: 'Operations', value: 'Unified dashboard for cases, clients, schedules, and daily legal workflows' },
			{ label: 'Documents', value: 'Centralized document handling and case-related workflow tracking' },
			{ label: 'Reporting', value: 'Billing, revenue, workload, and performance visibility in one system' },
		],
		stack: ['Laravel', 'Next.js', 'ASP.NET Core', 'Role-Based Access', '2FA'],
		security: 'Role-based permissions, secure authentication and two-factor authentication.',
		codeNote: 'The code lives in a private organisation repository, and I can walk you through it on request.',
		kind: 'Web platform',
		color: 'var(--color-taupe)',
		featured: false,
	},
];
