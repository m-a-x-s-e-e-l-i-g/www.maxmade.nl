// Complete projects portfolio data
export interface Project {
	name: string;
	displayName?: string;
	description: string;
	technologies: string[];
	topics: string[];
	stars?: number;
	license?: string;
	isFeatured?: boolean;
	liveUrl?: string;
	projectPage?: string;
	githubUrl?: string;
	brandImage?: string;
	previewImage?: string;
	previewImageAlt?: string;
	category: string;
}

export const projects: Project[] = [
	{
		name: 'bayer-drift',
		displayName: 'Bayer Drift',
		description:
			'Bayer glitch photography on the original Canon EOS M. Shift sensor colour samples into repeating patterns, false colour and beaded edges, with the effect saved directly in Canon CR2 RAW.',
		technologies: ['C', 'Magic Lantern'],
		topics: ['photography', 'canon-eos-m', 'magic-lantern', 'bayer-glitch', 'raw'],
		license: 'GPL-2.0-or-later',
		isFeatured: true,
		liveUrl: 'https://bayer-drift.netlify.app/',
		projectPage: '/projects/bayer-drift',
		stars: 1,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/bayer-drift',
		previewImage: '/images/projects/bayer-drift/city-small.webp',
		previewImageAlt:
			'City blocks with repeating colour interference, photographed with Bayer Drift on the Canon EOS M',
		category: 'Applications'
	},
	{
		name: 'open-taxi-data',
		displayName: 'Open Taxi Data',
		description:
			'A live map, public GeoJSON API, and community feed registry for taxis available for hire.',
		technologies: ['JavaScript', 'Node.js', 'MapLibre GL JS', 'GeoJSON'],
		topics: ['open-data', 'taxis', 'maps', 'geojson'],
		license: 'MIT',
		isFeatured: true,
		liveUrl: 'https://opentaxidata.org/',
		projectPage: '/projects/open-taxi-data',
		stars: 1,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/open-taxi-data',
		previewImage: '/images/projects/open-taxi-data/live-map.webp',
		previewImageAlt: 'Open Taxi Data map with yellow dots for available taxis in Singapore',
		category: 'Web'
	},
	{
		name: 'reticom',
		displayName: 'Reticom',
		description:
			'Team maps and push-to-talk for Android and Windows over a Reticulum network your team hosts. Explore the harbour map in the browser demo.',
		technologies: ['Reticulum', 'Python', 'FastAPI', 'MapLibre GL JS'],
		topics: ['reticulum', 'team-communication', 'offline-maps', 'push-to-talk'],
		license: 'CC BY-NC-ND 4.0',
		isFeatured: true,
		projectPage: '/projects/reticom',
		liveUrl: 'https://reticom.app/',
		stars: 3,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/Reticom',
		previewImage: '/images/projects/reticom/command-team-workspace.webp',
		previewImageAlt:
			'Reticom Command with team positions, an operator list, and push-to-talk controls',
		category: 'Applications'
	},
	{
		name: 'kaleido',
		displayName: 'Kaleido',
		description:
			'Kaleidoscope photography on the original Canon EOS M. Compose 4, 6 or 12 reflected segments in LiveView, adjust rotation and center, and capture the pattern in Canon CR2 RAW.',
		technologies: ['C', 'Magic Lantern', 'JavaScript'],
		topics: ['photography', 'canon-eos-m', 'magic-lantern', 'kaleidoscope', 'raw'],
		license: 'GPL-2.0-or-later',
		isFeatured: true,
		liveUrl: 'https://kaleido-eosm.netlify.app/',
		projectPage: '/projects/kaleido',
		stars: 1,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/kaleido',
		previewImage: '/images/projects/kaleido/kaleido-liveview-stonework.webp',
		category: 'Applications'
	},
	{
		name: 'mirror-worlds',
		displayName: 'Mirror Worlds',
		description:
			'Creative mirror effects for the original Canon EOS M. Compose reflections in LiveView and capture them directly in Canon CR2 RAW photos with Magic Lantern.',
		technologies: ['C', 'Magic Lantern', 'JavaScript'],
		topics: ['photography', 'canon-eos-m', 'magic-lantern', 'raw', 'mirror-effects'],
		license: 'GPL-2.0-or-later',
		isFeatured: true,
		liveUrl: 'https://mirror-worlds.netlify.app/',
		projectPage: '/projects/mirror-worlds',
		stars: 2,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/mirror-worlds',
		previewImage: '/images/projects/mirror-worlds/liveview.webp',
		category: 'Applications'
	},
	{
		name: 'MediaNav-to-Evolution-Upgrade',
		displayName: 'MediaNav MAXmade',
		description:
			'A complete firmware and application update for first-generation Renault and Dacia MediaNav systems, with a redesigned dark interface and improvements to Bluetooth, media, and navigation.',
		technologies: ['Windows CE', 'Firmware', 'Python'],
		topics: ['renault', 'dacia', 'medianav', 'firmware', 'automotive'],
		license: 'GPL-3.0',
		isFeatured: true,
		projectPage: '/projects/medianav-maxmade',
		stars: 55,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/MediaNav-to-Evolution-Upgrade',
		previewImage: '/images/projects/medianav/home-after.jpg',
		category: 'Applications'
	},
	{
		name: 'VeryFire',
		displayName: 'VeryFire.io',
		description:
			'Email verification service to validate addresses, check deliverability, and improve email marketing success rates.',
		technologies: ['Web Application', 'API', 'SaaS'],
		topics: ['email', 'verification', 'deliverability', 'marketing', 'saas'],
		isFeatured: true,
		liveUrl: 'https://www.veryfire.io',
		projectPage: '/projects/veryfire',
		brandImage: 'https://www.veryfire.io/favicon.png',
		category: 'Web'
	},
	{
		name: 'PKFR.nl',
		displayName: 'PKFR.nl',
		description:
			'Central hub for the Dutch parkour and freerunning community with spots, events, and community connections.',
		technologies: ['Svelte', 'SvelteKit'],
		topics: ['community', 'netherlands', 'parkour', 'freerunning', 'freerun'],
		stars: 3,
		license: 'GPL-3.0',
		isFeatured: true,
		liveUrl: 'https://www.pkfr.nl',
		projectPage: '/projects/pkfr',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/pkfr-nl',
		category: 'Web'
	},
	{
		name: 'jumpflix-tv',
		displayName: 'JUMPFLIX',
		description: 'Curated parkour & freerunning films, documentaries, and playlists.',
		technologies: ['Svelte', 'SvelteKit'],
		topics: ['streaming', 'video', 'tv', 'entertainment', 'parkour', 'freerunning'],
		stars: 3,
		license: 'GPL-3.0',
		isFeatured: true,
		liveUrl: 'https://www.jumpflix.tv',
		projectPage: '/projects/jumpflix-tv',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/jumpflix.tv',
		brandImage: '/images/projects/icons/jumpflix.png',
		category: 'Web'
	},
	{
		name: 'SessionGoals',
		displayName: 'SessionGoals',
		description:
			'Training companion for parkour and freerunning athletes to set goals, track sessions, and follow challenge lists.',
		technologies: ['Svelte', 'SvelteKit', 'Supabase'],
		topics: ['activity-tracker', 'freerunning', 'parkour', 'goals', 'training'],
		stars: 1,
		license: 'GPL-3.0',
		isFeatured: true,
		liveUrl: 'https://sessiongoals.com/',
		projectPage: '/projects/sessiongoals',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/SessionGoals',
		brandImage: '/images/projects/icons/sessiongoals.svg',
		category: 'Web'
	},
	{
		name: 'DMARC-hark',
		displayName: 'DMARC-hark',
		description:
			'DMARC monitoring workspace for cross-domain risk visibility, domain investigation, and live mailbox ingestion tracking.',
		technologies: ['Svelte', 'Python', 'ClickHouse', 'Docker'],
		topics: ['dmarc', 'email-security', 'domain-monitoring', 'clickhouse', 'incident-response'],
		license: 'MIT',
		isFeatured: true,
		projectPage: '/projects/dmarc-hark',
		stars: 1,
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/DMARC-hark',
		category: 'Applications'
	},
	{
		name: 'chronophoto',
		displayName: 'Chronophoto',
		description:
			'Turn a short action video into one layered motion photograph with fast, private processing on your own computer.',
		technologies: ['Python', 'PySide6', 'OpenCV'],
		topics: ['motion', 'photography', 'video-processing', 'photo-editing', 'desktop-app'],
		stars: 2,
		license: 'MIT',
		isFeatured: true,
		projectPage: '/projects/chronophoto',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/chronophoto',
		category: 'Applications'
	},
	{
		name: 'current-moon-phase-3d',
		displayName: 'Moon Phase 3D',
		description: 'Real-time 3D visualization of the current moon phase using Three.js.',
		technologies: ['Svelte', 'Three.js'],
		topics: ['threejs', 'space', 'moon', '3d', 'lunar', 'lunar-calendar'],
		stars: 1,
		license: 'GPL-3.0',
		liveUrl: 'https://moon-phase.netlify.app/',
		projectPage: '/projects/moon-phase-3d',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/current-moon-phase-3d',
		category: 'Web'
	},
	{
		name: 'renault-radio-code-generator',
		displayName: 'Renault Radio Code Generator',
		description:
			'Free, private radio unlock code generator with step-by-step guidance for compatible Renault and Dacia head units.',
		technologies: ['HTML', 'JavaScript'],
		topics: ['radio', 'generator', 'renault', 'dacia', 'automotive'],
		stars: 20,
		license: 'MIT',
		isFeatured: true,
		liveUrl: 'https://renault-dacia-radio-code-generator.netlify.app/',
		projectPage: '/projects/renault-radio-code-generator',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/renault-radio-code-generator',
		brandImage: 'https://renault-dacia-radio-code-generator.netlify.app/favicon.svg',
		category: 'Docs & Tools'
	},
	{
		name: 'LGU-file-Tools',
		displayName: 'LGU File Tools',
		description:
			'Utilities to convert and manipulate LGU firmware files for Renault/Dacia MediaNav systems.',
		technologies: ['Python'],
		topics: ['converter', 'renault', 'dacia', 'lgu', 'medianav', 'firmware'],
		stars: 8,
		license: 'MIT',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/LGU-file-tools',
		category: 'Docs & Tools'
	},
	{
		name: 'very-ssh',
		displayName: 'VerySSH',
		description:
			'A compact SSH launcher for Windows, macOS, and Linux. Filter saved hosts and open them in your terminal.',
		technologies: ['Tauri', 'Rust', 'React', 'TypeScript'],
		topics: ['ssh', 'openssh', 'desktop', 'productivity'],
		stars: 2,
		license: 'MIT',
		projectPage: '/projects/very-ssh',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/very-ssh',
		brandImage: '/images/projects/veryssh/icon.png',
		category: 'Applications'
	},
	{
		name: 'SSHKeychain',
		displayName: 'SSH Keychain Command Palette Extension',
		description: 'PowerToys Command Palette extension for quick SSH session management.',
		technologies: ['C#', 'Visual Studio'],
		topics: ['ssh', 'visual-studio', 'extension', 'development'],
		stars: 1,
		license: 'MIT',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/SSHKeychain',
		category: 'Applications'
	},
	{
		name: 'bluetube-youtube-tv-for-windows',
		displayName: 'BlueTube for Windows',
		description:
			'Unofficial YouTube TV client application designed specifically for Windows devices.',
		technologies: ['C#', 'WinUI3'],
		topics: ['youtube', 'uwp', 'smart-tv', 'tv', 'winui3', 'windows'],
		stars: 0,
		license: 'MIT',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/bluetube-youtube-tv-for-windows',
		category: 'Applications'
	},
	{
		name: 'project-infinitisphere',
		displayName: 'InfinitiSphere QR Generator',
		description:
			'A playful "covert" QR code generator with a spy mission theme for golf driving ranges.',
		technologies: ['Svelte'],
		topics: ['qrcode', 'svelte', 'qrcode-generator', 'golf', 'tracking'],
		stars: 0,
		license: 'MIT',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/project-infinitisphere',
		category: 'Web'
	},
	{
		name: 'common-email-domain-typos',
		displayName: 'Email Domain Typos List',
		description:
			'Comprehensive dataset of common email domain typos with suggested corrections for validation systems.',
		technologies: ['Data', 'Shell'],
		topics: ['list', 'spellcheck', 'email', 'domains', 'autocorrect', 'dataset'],
		stars: 5,
		license: 'GPL-3.0',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/common-email-domain-typos',
		category: 'Docs & Tools'
	},
	{
		name: 'automated-system-email-domains-list',
		displayName: 'Automated System Email Domains',
		description:
			'Comprehensive list of email domains used by automated systems for filtering and validation purposes.',
		technologies: ['Data'],
		topics: ['email', 'domains', 'automated', 'systems', 'filtering', 'validation'],
		stars: 0,
		license: 'GPL-3.0',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/automated-system-email-domains-list',
		category: 'Docs & Tools'
	},
	{
		name: 'konijn',
		displayName: 'Konijn Art Gallery',
		description: 'Digital art gallery showcasing creative works and artistic expressions.',
		technologies: ['Svelte', 'SvelteKit', 'Tree.js'],
		topics: ['art', 'gallery', 'creative', 'portfolio'],
		stars: 1,
		license: 'MIT',
		isFeatured: true,
		liveUrl: 'https://www.konine.art',
		projectPage: '/projects/konijn',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/konijn',
		category: 'Web'
	},
	{
		name: 'active-checker',
		displayName: 'Active Checker',
		description:
			'Interactive questionnaire tool to assess alignment with Imagineering principles and innovation pathways.',
		technologies: ['HTML'],
		topics: ['questionnaire', 'imagineers', 'innovation', 'assessment'],
		stars: 0,
		license: 'GPL-3.0',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/active-checker',
		category: 'Client Work'
	},
	{
		name: 'magento-2-docker-quickstart',
		displayName: 'Magento 2 Docker Quickstart',
		description: 'Docker-based setup for quickly spinning up Magento 2 development environments.',
		technologies: ['Docker', 'PHP'],
		topics: ['magento', 'docker', 'development', 'quickstart', 'e-commerce'],
		stars: 0,
		license: 'MIT',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/magento-2-docker-quickstart',
		category: 'Docs & Tools'
	},
	{
		name: 'shopware-6-abandoned-cart-plugin',
		displayName: 'Shopware 6 Abandoned Cart Plugin',
		description:
			'Professional Shopware 6 plugin that adds an API endpoint to retrieve abandoned shopping carts for automated recovery campaigns.',
		technologies: ['PHP', 'Shopware'],
		topics: ['shopware', 'shopware-plugin', 'shopware6', 'abandoned-cart', 'e-commerce', 'api'],
		stars: 3,
		license: 'MIT',
		githubUrl: 'https://github.com/mailcampaigns/shopware-6-abandoned-cart-plugin',
		category: 'Applications'
	},
	{
		name: 'shopware-6-cart-seeder',
		displayName: 'Shopware 6 Cart Seeder',
		description:
			'Development tool for generating realistic fake customers and shopping carts in Shopware 6 with configurable options.',
		technologies: ['PHP', 'Shopware'],
		topics: [
			'plugin',
			'shopping-cart',
			'shopware',
			'shopware-plugin',
			'cart',
			'shopware6',
			'development'
		],
		stars: 2,
		license: 'MIT',
		projectPage: '/projects/shopware-6-cart-seeder',
		githubUrl: 'https://github.com/m-a-x-s-e-e-l-i-g/shopware-6-cart-seeder',
		category: 'Applications'
	},
	{
		name: 'convoi-films-portfolio',
		displayName: 'Convoi Films Portfolio Website',
		description:
			'Professional portfolio website for video production company Convoi Films, featuring a content management system for showcasing video work and projects.',
		technologies: ['JavaScript', 'PHP', 'HTML5', 'jQuery'],
		topics: ['portfolio', 'video-production', 'cms', 'filmmaking', 'creative', 'videography'],
		liveUrl: 'https://www.convoifilms.nl',
		projectPage: '/projects/convoi-films',
		category: 'Client Work'
	},
	{
		name: 'parkour-culture',
		displayName: 'Parkour Culture Website',
		description:
			'Professional website for Parkour Culture, showcasing parkour and freerunning content, community, and culture.',
		technologies: ['Web Development'],
		topics: ['parkour', 'freerunning', 'culture', 'community', 'sports'],
		liveUrl: 'https://www.parkourculture.nl/',
		category: 'Client Work'
	}
];

export function getTechColor(tech: string): string {
	const colors: { [key: string]: string } = {
		Svelte: 'bg-orange-500',
		SvelteKit: 'bg-orange-600',
		JavaScript: 'bg-yellow-500',
		TypeScript: 'bg-blue-500',
		Python: 'bg-green-500',
		PySide6: 'bg-emerald-600',
		OpenCV: 'bg-blue-600',
		'C#': 'bg-purple-500',
		HTML: 'bg-orange-600',
		Shell: 'bg-gray-500',
		'Three.js': 'bg-black',
		WinUI3: 'bg-blue-600',
		'Web Application': 'bg-teal-500',
		API: 'bg-indigo-500',
		SaaS: 'bg-pink-500',
		GUI: 'bg-cyan-500',
		Data: 'bg-amber-500',
		Documentation: 'bg-slate-500',
		'Visual Studio': 'bg-purple-600',
		ClickHouse: 'bg-yellow-600',
		Docker: 'bg-blue-700',
		PHP: 'bg-indigo-600',
		Shopware: 'bg-blue-800',
		jQuery: 'bg-blue-400',
		HTML5: 'bg-orange-500'
	};
	return colors[tech] || 'bg-gray-600';
}
