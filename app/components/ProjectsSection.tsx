'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

type ProjectCategory = 'all' | 'professional' | 'freelance' | 'personal';

interface ProjectLink {
	label: string;
	url: string;
}

interface Project {
	id: string;
	title: string;
	category: 'professional' | 'freelance' | 'personal';
	categoryLabel: string;
	badgeColor: string;
	image?: string;
	link?: string;
	linkText?: string;
	links?: ProjectLink[];
	isCaseStudy?: boolean;
	challenge?: string;
	whatIBuilt: string;
	roleContribution?: string;
	resultImpact: string;
	techStack: {
		frontend?: string[];
		backend?: string[];
		enterpriseOrOther?: string[];
	};
}

const projects: Project[] = [
	{
		id: 'tms-fleet',
		title: 'TMS — Truck Management System & Driver App',
		category: 'professional',
		categoryLabel: 'Professional / Company Project — InfraNext',
		badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
		image: '/tms.webp',
		link: 'https://app.infratms.com/sign-in',
		linkText: 'Visit Live TMS Portal',
		isCaseStudy: true,
		challenge:
			'Logistics dispatchers and drivers suffered from fragmented communication, manual paper trip logs, and a lack of real-time operational status updates during freight operations.',
		whatIBuilt:
			'Developed the Next.js dispatching and fleet management web application for a fleet of 20+ trucks, with telemetry dashboards, and built the dedicated React Native Android Driver mobile application from scratch for real-time trip execution.',
		roleContribution:
			'Full Stack Engineer (Frontend & Mobile Lead) — led the Next.js web application architecture, dispatch dashboards, and the React Native driver app, collaborating with backend engineers for REST API integrations.',
		resultImpact:
			'Delivered end-to-end trip status visibility, paperless driver workflows, and synchronized field operations with live dispatch dashboards.',
		techStack: {
			frontend: ['Next.js', 'React.js', 'Tailwind CSS', 'TypeScript'],
			backend: ['Node.js', 'RESTful APIs', 'Real-time sync'],
			enterpriseOrOther: ['React Native (Android)', 'Fleet Telemetry', 'Role-based Access'],
		},
	},
	{
		id: 'trex-odoo',
		title: 'T-Rex WaterTrucks — Enterprise eCommerce & Odoo ERP',
		category: 'professional',
		categoryLabel: 'Professional / Company Project — InfraNext',
		badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
		image: '/trex.png',
		link: 'https://www.trexwatertrucks.com.au/',
		linkText: 'Visit Live Platform',
		isCaseStudy: true,
		challenge:
			'Australian water truck enterprise required a unified online storefront tied directly to back-office Odoo ERP with customized payment processing and automated invoicing workflows.',
		whatIBuilt:
			'Developed an enterprise eCommerce platform on Odoo.sh, authoring 3 custom Python modules: Viva Wallet payment gateway integration, dynamic Instagram post fetcher, and an automated invoice generator.',
		roleContribution:
			'Full Stack Engineer (eCommerce & Odoo Modules) — responsible for Odoo.sh eCommerce deployment, custom Python module engineering, ERP workflow customization, and payment integration within the engineering team.',
		resultImpact:
			'Automated the order-to-invoice lifecycle, enabled seamless online customer payments, and embedded live social proof directly into the storefront.',
		techStack: {
			frontend: ['Odoo eCommerce', 'XML Views', 'Custom QWeb Templates'],
			backend: ['Python', 'PostgreSQL', 'Odoo.sh Environment'],
			enterpriseOrOther: ['Viva Wallet Provider', 'Automated Invoicing', 'Instagram Module'],
		},
	},
	{
		id: 'bynext-love2laundry',
		title: 'ByNext & Love2Laundry — Multi-City Platform Ecosystem',
		category: 'professional',
		categoryLabel: 'Professional / Company Project — Brandigo',
		badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
		image: '/bynext.png',
		links: [
			{ label: 'Visit ByNext Portal', url: 'https://bynext.co/' },
			{ label: 'Visit Order.Love2Laundry', url: 'https://order.love2laundry.com/' },
		],
		isCaseStudy: true,
		challenge:
			'Legacy laundry ordering systems faced checkout friction and performance bottlenecks when handling multi-city laundry and dry-cleaning services across US and UK markets.',
		whatIBuilt:
			'Re-engineered frontend architecture for the dual-platform laundry ecosystem: built the customer ordering platform (order.love2laundry.com) using Next.js and the service portal (bynext.co) using Angular.',
		roleContribution:
			'Lead Frontend Developer — headed frontend architecture, state management with Redux Toolkit, REST API integrations, performance tuning, and mentored junior developers across cross-functional sprints.',
		resultImpact:
			'Boosted web performance by 40% through code-splitting, lazy loading, and optimized state management; supported platforms serving 50K+ active users.',
		techStack: {
			frontend: ['Next.js', 'Angular', 'Redux Toolkit', 'Tailwind CSS'],
			backend: ['RESTful APIs', 'Axios Client', 'Firebase Auth'],
			enterpriseOrOther: ['Smartlook Analytics', 'Google Analytics', 'Freshchat Integration'],
		},
	},
	{
		id: 'wdc-agency',
		title: 'WDC — Website Design Company Showcase',
		category: 'freelance',
		categoryLabel: 'Freelance / Client Project',
		badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
		image: '/wdc.png',
		link: 'https://wdc123.netlify.app/',
		linkText: 'Visit Live Site',
		isCaseStudy: true,
		challenge:
			'A digital web agency required a clean, modern, and animated portfolio website to showcase their service tiers and attract international clients.',
		whatIBuilt:
			'Designed and developed a responsive, lightweight marketing website featuring interactive components, service breakdowns, and lead capture touchpoints.',
		roleContribution:
			'Freelance Frontend Developer & UI Designer — independently delivered complete design, code, responsive layout, micro-interactions, and production deployment.',
		resultImpact:
			'Delivered an interactive, high-performance agency website that elevated brand credibility and client inquiries.',
		techStack: {
			frontend: ['HTML5', 'CSS3 / Modern Layouts', 'Vanilla JavaScript'],
			backend: ['Static hosting / Netlify deployment'],
			enterpriseOrOther: ['Micro-animations', 'Cross-browser compatibility', 'Lead capture UX'],
		},
	},
	{
		id: 'offersjustforme',
		title: 'OffersJustForMe — Deals & Coupon Platform',
		category: 'freelance',
		categoryLabel: 'Freelance / Client Project',
		badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
		image: '/offersjustforme.png',
		link: 'https://offersjustforme.netlify.app/',
		linkText: 'View Live Site',
		challenge:
			'High-volume affiliate marketing platform needed high-speed page loading for SEO deal rankings combined with a private management panel and dynamic blog publishing.',
		whatIBuilt:
			'Built the consumer deals platform using Next.js Server-Side Rendering (SSR), created a dedicated React.js admin portal, and integrated a Laravel backend with a WordPress blog via GraphQL.',
		roleContribution:
			'Full Stack Engineer (Client Delivery) — engineered the Next.js SSR frontend, React admin dashboard, and GraphQL blog integration.',
		resultImpact:
			'Achieved sub-second dynamic page loads, seamless CMS synchronization, and SEO-ready server-rendered deal discovery pages.',
		techStack: {
			frontend: ['Next.js (SSR)', 'React.js Admin Panel', 'Tailwind CSS'],
			backend: ['Laravel (APIs)', 'MySQL Database', 'GraphQL APIs'],
			enterpriseOrOther: ['WordPress Headless Blog', 'High-speed API caching'],
		},
	},
	{
		id: 'jhatpat',
		title: 'JhatPat — Offline WiFi File Sharing',
		category: 'personal',
		categoryLabel: 'Open Source Project',
		badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
		image: '/jhatpat.webp',
		link: 'https://github.com/Hamza-Bhai/jhatpat',
		linkText: 'View on GitHub',
		challenge:
			'Moving a big video or folder between a phone and a laptop usually needs mobile data, a cable, or uploading to the cloud first.',
		whatIBuilt:
			'A private file server that runs on a laptop (Windows, macOS, Linux) or an Android phone. Others scan a QR code or enter a PIN in their browser and send photos, videos, folders, text and links both ways, with nothing to install and no internet, cloud or account.',
		roleContribution:
			'Sole Creator — built the Go server with an embedded web UI, the native Android app in Kotlin and Jetpack Compose (hotspot, Share to JhatPat, save to Gallery), host approval and rate-limited PINs, and a "Network Doctor" that explains connection problems.',
		resultImpact:
			'Streams large files without loading them into RAM, resumes interrupted uploads, and ships signed releases through CI with automated tests on GitHub Actions. Open source (MIT).',
		techStack: {
			frontend: ['Embedded Web UI', 'Jetpack Compose'],
			backend: ['Go', 'Kotlin (Android)'],
			enterpriseOrOther: ['GitHub Actions CI', 'QR / PIN Pairing', 'Resumable Uploads'],
		},
	},
	{
		id: 'raftaaro',
		title: 'Raftaaro — Download Manager (Windows & Android)',
		category: 'personal',
		categoryLabel: 'Open Source Project',
		badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
		image: '/raftaaro.webp',
		links: [
			{ label: 'Android on GitHub', url: 'https://github.com/Hamza-Bhai/Raftaaro-Android' },
			{ label: 'Windows on GitHub', url: 'https://github.com/Hamza-Bhai/Raftaaro-Downloader' },
		],
		challenge:
			'Free download managers are often slow, full of ads, or lock features like video downloads behind paid upgrades.',
		whatIBuilt:
			'A free download manager for Windows and Android that splits files into up to 16 parts for parallel downloads, pauses and resumes, and saves videos and audio from YouTube, Instagram, Facebook and TikTok in the real available qualities.',
		roleContribution:
			'Sole Creator — built the Windows app with Electron, TypeScript and yt-dlp plus a Chrome extension, and the Android app in Kotlin and Jetpack Compose with Share-to-download support.',
		resultImpact:
			'No ads, no tracking and no account; handles playlists and channels, and resumes after a dropped connection or a phone restart.',
		techStack: {
			frontend: ['Electron', 'TypeScript', 'Jetpack Compose'],
			backend: ['yt-dlp', 'Kotlin (Android)'],
			enterpriseOrOther: ['Chrome Extension', 'Multi-part Downloads'],
		},
	},
	{
		id: 'videogen',
		title: 'VideoGen — AI Video Factory',
		category: 'personal',
		categoryLabel: 'Personal Project',
		badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
		image: '/videogen.png',
		isCaseStudy: true,
		challenge:
			'Creating high-retention short-form video content manually required jumping between separate tools for scriptwriting, image generation, voiceover synthesis, and video editing.',
		whatIBuilt:
			'Engineered an automated end-to-end video factory: React 18 & Zustand frontend communicating with a Python FastAPI backend that renders MP4s via FFmpeg with synchronized karaoke captions, transitions, and Edge TTS narration.',
		roleContribution:
			'Sole Creator & Architect — designed and built the frontend UI, FastAPI backend orchestrator, AI prompt pipeline, and the FFmpeg media rendering engine.',
		resultImpact:
			'Automated full-scale short-form video production from text prompt to rendered MP4 with synchronized subtitles in just minutes.',
		techStack: {
			frontend: ['React 18', 'Zustand', 'Tailwind CSS v4', 'Axios'],
			backend: ['Python (FastAPI)', 'FFmpeg Media Engine', 'Playwright'],
			enterpriseOrOther: ['Edge TTS / Kokoro TTS', 'AI Generation Pipeline', 'Karaoke Subtitles'],
		},
	},
	{
		id: 'wireframe-to-code',
		title: 'WireframeToCode — AI Wireframe-to-Code Converter',
		category: 'personal',
		categoryLabel: 'Personal Project',
		badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
		image: '/wireframe.png',
		link: 'https://wireframe-to-code-zeta.vercel.app/',
		linkText: 'Try Live App',
		challenge:
			'Converting UI mockups and whiteboard wireframe sketches into clean React markup requires tedious manual boilerplate coding.',
		whatIBuilt:
			'An AI-powered web tool built with Next.js 15 App Router that takes wireframe screenshots and produces production-ready React (JSX) and Tailwind CSS components.',
		roleContribution:
			'Sole Creator & Architect — integrated Next.js 15, NeonDB with Drizzle ORM, Cloudinary image upload, and OpenRouter AI vision models.',
		resultImpact:
			'Significantly cuts UI setup time by generating structured, styled React components directly from visual wireframes.',
		techStack: {
			frontend: ['Next.js 15 (App Router)', 'React.js', 'Tailwind CSS', 'Cloudinary'],
			backend: ['Node.js', 'NeonDB (PostgreSQL)', 'Drizzle ORM'],
			enterpriseOrOther: ['OpenRouter AI Models', 'CodeSandbox Integration'],
		},
	},
	{
		id: 'resumetry',
		title: 'Resumetry — Real-Time Resume Builder',
		category: 'personal',
		categoryLabel: 'Personal Project',
		badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
		image: '/resumetry-buildet.png',
		link: 'https://resumetry-fe-next15.vercel.app/',
		linkText: 'View Live Builder',
		challenge:
			'Traditional resume builders are often rigid, slow, and lack instant visual feedback or modern schema-driven validation.',
		whatIBuilt:
			'A full-stack resume builder allowing users to create professional, ATS-optimized resumes with real-time live preview, modular section editing, and Cloudinary asset management.',
		roleContribution:
			'Sole Creator & Architect — built the Next.js frontend with TanStack Query and Zustand, and implemented the Node.js/Express backend with MongoDB and Zod validation.',
		resultImpact:
			'Delivered an intuitive, responsive resume creation tool with instant client-side preview, schema validation, and PDF export.',
		techStack: {
			frontend: ['Next.js', 'React Query', 'Zustand', 'Tailwind CSS'],
			backend: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
			enterpriseOrOther: ['Zod Schema Validation', 'Cloudinary Media'],
		},
	},
];

export default function ProjectsSection() {
	const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

	const filteredProjects = projects.filter((project) => {
		if (activeFilter === 'all') return true;
		return project.category === activeFilter;
	});

	return (
		<section id="projects" className="py-16 md:py-20 px-4 sm:px-6">
			<div className="max-w-6xl mx-auto">
				{/* Section Header */}
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4 }}
					className="text-center max-w-2xl mx-auto mb-10"
				>
					<h2 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
						Featured Work & Case Studies
					</h2>
					<h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
						Projects & Proven Results
					</h3>
					<p className="text-gray-400 text-sm sm:text-base">
						A curated selection of professional company systems, freelance client platforms, and standalone full-stack SaaS products.
					</p>
				</motion.div>

				{/* Filter Tabs */}
				<div className="flex flex-wrap justify-center items-center gap-2 mb-12">
					{[
						{ key: 'all', label: 'All Projects' },
						{ key: 'professional', label: 'Professional / Company' },
						{ key: 'freelance', label: 'Freelance / Client' },
						{ key: 'personal', label: 'Personal / SaaS' },
					].map((tab) => {
						const isSelected = activeFilter === tab.key;
						return (
							<button
								key={tab.key}
								onClick={() => setActiveFilter(tab.key as ProjectCategory)}
								className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
									isSelected
										? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
										: 'bg-gray-900/80 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
								}`}
							>
								{tab.label}
							</button>
						);
					})}
				</div>

				{/* Projects Grid */}
				<div className="space-y-12">
					<AnimatePresence mode="popLayout">
						{filteredProjects.map((project) => (
							<motion.article
								key={project.id}
								layout
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.95 }}
								transition={{ duration: 0.35 }}
								className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800/90 hover:border-gray-700 transition-colors"
							>
								<div className="p-6 sm:p-8">
									<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
										{/* Left Content Area (7 cols on lg) */}
										<div className="lg:col-span-7 space-y-5">
											{/* Top Category Badge */}
											<div className="flex items-center gap-2">
												<span className={`text-xs font-medium px-2.5 py-0.5 rounded border ${project.badgeColor}`}>
													{project.categoryLabel}
												</span>
												{project.isCaseStudy && (
													<span className="text-[11px] font-semibold text-gray-400 bg-gray-800/80 px-2 py-0.5 rounded">
														Case Study Format
													</span>
												)}
											</div>

											{/* Project Title */}
											<h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
												{project.title}
											</h4>

											{/* Problem / Challenge */}
											{project.challenge && (
												<div>
													<span className="text-xs font-semibold text-gray-300 uppercase tracking-wide block mb-1">
														Problem / Challenge
													</span>
													<p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
														{project.challenge}
													</p>
												</div>
											)}

											{/* Solution & Technical Implementation */}
											<div>
												<span className="text-xs font-semibold text-blue-400 uppercase tracking-wide block mb-1">
													Solution & Technical Implementation
												</span>
												<p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-2.5">
													{project.whatIBuilt}
												</p>
												{project.roleContribution && (
													<div className="bg-blue-950/30 rounded-lg p-2.5 border border-blue-500/20">
														<span className="text-[11px] font-semibold text-blue-400 uppercase tracking-wider block mb-0.5">
															My Role & Contribution
														</span>
														<p className="text-xs text-gray-300 leading-relaxed">
															{project.roleContribution}
														</p>
													</div>
												)}
											</div>

											{/* Result / Business Impact */}
											<div className="bg-gray-950/60 rounded-lg p-3.5 border border-gray-800/80">
												<span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5 mb-1">
													<span>✓</span> Result & Impact
												</span>
												<p className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed">
													{project.resultImpact}
												</p>
											</div>

											{/* Tech Stack Pills */}
											<div>
												<span className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
													Technologies
												</span>
												<div className="flex flex-wrap gap-1.5">
													{project.techStack.frontend?.map((tech) => (
														<span key={tech} className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
															{tech}
														</span>
													))}
													{project.techStack.backend?.map((tech) => (
														<span key={tech} className="px-2.5 py-1 rounded bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">
															{tech}
														</span>
													))}
													{project.techStack.enterpriseOrOther?.map((tech) => (
														<span key={tech} className="px-2.5 py-1 rounded bg-teal-500/10 text-teal-400 text-xs font-medium border border-teal-500/20">
															{tech}
														</span>
													))}
												</div>
											</div>

											{/* Live Link Button(s) */}
											{(project.links || project.link) && (
												<div className="pt-2 flex flex-wrap gap-2.5">
													{project.links ? (
														project.links.map((l) => (
															<a
																key={l.url}
																href={l.url}
																target="_blank"
																rel="noopener noreferrer"
																className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-gray-800 hover:bg-gray-700 px-3.5 py-2 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
															>
																<span>{l.label}</span>
																<svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																	<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
																</svg>
															</a>
														))
													) : (
														<a
															href={project.link}
															target="_blank"
															rel="noopener noreferrer"
															className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
														>
															<span>{project.linkText || 'View Live Project'}</span>
															<svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
															</svg>
														</a>
													)}
												</div>
											)}
										</div>

										{/* Right Media / Preview Area (5 cols on lg) */}
										<div className="lg:col-span-5 flex flex-col justify-center items-center">
											<div className="w-full bg-black/40 rounded-xl overflow-hidden border border-gray-800 p-2 sm:p-3 relative group">
												<div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-gray-950 flex items-center justify-center">
													{project.image ? (
														<Image
															src={project.image}
															alt={project.title}
															fill
															sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
															className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
														/>
													) : (
														<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-950/60 via-gray-950 to-purple-950/60 p-6 text-center">
															<span className="text-2xl sm:text-3xl font-bold text-white">
																{project.title.split(' — ')[0]}
															</span>
															<span className="text-xs sm:text-sm text-gray-400">Open source · GitHub</span>
														</div>
													)}
												</div>
												{(project.links?.[0]?.url || project.link) && (
													<a
														href={project.links?.[0]?.url || project.link}
														target="_blank"
														rel="noopener noreferrer"
														className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"
													>
														<span className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold shadow-lg">
															Open Live Demo ↗
														</span>
													</a>
												)}
											</div>
										</div>
									</div>
								</div>
							</motion.article>
						))}
					</AnimatePresence>
				</div>
			</div>
		</section>
	);
}
