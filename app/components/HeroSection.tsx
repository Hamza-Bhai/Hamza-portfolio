'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const proofMetrics = [
	{
		value: '5+',
		unit: 'Years',
		label: 'Production Experience',
		desc: 'Web, Mobile & Enterprise ERP',
		color: 'from-blue-500 to-cyan-400',
	},
	{
		value: '50K+',
		unit: 'Users',
		label: 'Production Scale',
		desc: 'Served across live platforms',
		color: 'from-purple-500 to-indigo-400',
	},
	{
		value: '40%',
		unit: 'Boost',
		label: 'Performance Gain',
		desc: 'Via code-splitting & optimization',
		color: 'from-teal-400 to-emerald-400',
	},
	{
		value: '3+',
		unit: 'Modules',
		label: 'Custom Odoo Modules',
		desc: 'Payments, invoices & integrations',
		color: 'from-amber-400 to-orange-400',
	},
];

const capabilityLayers = [
	{
		id: 'frontend',
		title: 'Frontend & Web Apps',
		color: 'blue',
		borderActive: 'border-blue-500/50 bg-blue-500/10',
		textActive: 'text-blue-400',
		bulletColor: 'bg-blue-500',
		points: [
			'React.js, Next.js (App Router), TypeScript & Angular',
			'Production web apps serving 50K+ active users',
			'40% faster load times via code-splitting & caching',
			'Scalable design systems & responsive user experiences',
		],
	},
	{
		id: 'backend',
		title: 'Backend, APIs & Odoo',
		color: 'purple',
		borderActive: 'border-purple-500/50 bg-purple-500/10',
		textActive: 'text-purple-400',
		bulletColor: 'bg-purple-500',
		points: [
			'Node.js, Express, Python (FastAPI) & REST/GraphQL APIs',
			'3+ custom Odoo ERP modules (Viva Wallet, Invoicing, Feeds)',
			'PostgreSQL, MongoDB, NeonDB & relational schema design',
			'Reliable third-party integrations & payment gateways',
		],
	},
	{
		id: 'mobile-delivery',
		title: 'Mobile & System Delivery',
		color: 'teal',
		borderActive: 'border-teal-500/50 bg-teal-500/10',
		textActive: 'text-teal-400',
		bulletColor: 'bg-teal-500',
		points: [
			'React Native Android apps for real-time fleet operations',
			'End-to-end architecture from wireframe to deployment',
			'Mentored junior developers & conducted code reviews',
			'Collaborated with cross-functional QA & backend teams',
		],
	},
];

export default function HeroSection() {
	const [activeLayer, setActiveLayer] = useState<string | null>(null);

	return (
		<section id="home" className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
			{/* Subtle Background Pattern */}
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.07]" />
				<div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
				<div className="absolute top-1/3 left-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
			</div>

			<div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
				{/* Top Status Badge */}
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4 }}
					className="flex justify-center mb-6"
				>
					<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gray-900/90 border border-gray-800 text-xs text-gray-300">
						<span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
						<span>Available for Senior Roles & Selected Freelance Projects</span>
					</div>
				</motion.div>

				{/* Main Headline & Positioning */}
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="text-center max-w-3xl mx-auto mb-10"
				>
					<h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
						Hi, I&apos;m{' '}
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400">
							Hamza Pervaiz
						</span>
					</h1>

					<p className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-200 mb-4">
						Full Stack Software Engineer
					</p>

					{/* Core Focus Badges */}
					<div className="flex flex-wrap justify-center items-center gap-2 mb-6">
						<span className="px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-medium">
							React.js & Next.js
						</span>
						<span className="px-3 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs sm:text-sm font-medium">
							Node.js & TypeScript
						</span>
						<span className="px-3 py-1 rounded-md bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs sm:text-sm font-medium">
							React Native
						</span>
						<span className="px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-medium">
							Odoo ERP & Python
						</span>
						<span className="px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs sm:text-sm font-medium">
							SaaS & Business Automation
						</span>
					</div>

					<p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
						5+ years building scalable web applications, real-time fleet systems, and custom Odoo ERP solutions.
						I partner with growing businesses and engineering teams to build high-performance products that convert and scale.
					</p>

					{/* Primary Call-to-Action Buttons */}
					<div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-8">
						<a
							href="#contact"
							className="w-full sm:w-auto px-6 py-3 rounded-lg font-medium text-sm text-white bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 hover:opacity-95 transition-opacity shadow-lg shadow-blue-500/10 text-center"
						>
							Let&apos;s Work Together
						</a>
						<a
							href="#projects"
							className="w-full sm:w-auto px-6 py-3 rounded-lg font-medium text-sm text-gray-200 bg-gray-900 border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors text-center"
						>
							View My Work
						</a>
					</div>

					{/* Quick Links: Resume, GitHub, LinkedIn */}
					<div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-400">
						<a
							href="/Hamza-Resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
						>
							<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
								/>
							</svg>
							<span>Resume (PDF)</span>
						</a>
						<span className="text-gray-700">•</span>
						<a
							href="https://github.com/Hamza-Bhai"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 hover:text-purple-400 transition-colors"
						>
							<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
								<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
							</svg>
							<span>GitHub</span>
						</a>
						<span className="text-gray-700">•</span>
						<a
							href="https://www.linkedin.com/in/hamzapervaiz-dev"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 hover:text-teal-400 transition-colors"
						>
							<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
								<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
							</svg>
							<span>LinkedIn</span>
						</a>
					</div>
				</motion.div>

				{/* Proof & Impact Metrics Strip */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-12"
				>
					{proofMetrics.map((metric) => (
						<div
							key={metric.label}
							className="bg-gray-900/60 backdrop-blur-sm border border-gray-800/80 rounded-xl p-4 text-center hover:border-gray-700 transition-colors"
						>
							<div className={`text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${metric.color}`}>
								{metric.value}
							</div>
							<div className="text-xs sm:text-sm font-semibold text-white mt-1">
								{metric.label}
							</div>
							<div className="text-[11px] text-gray-400 mt-0.5 hidden sm:block">
								{metric.desc}
							</div>
						</div>
					))}
				</motion.div>

				{/* Interactive Core Capabilities */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.3 }}
					className="max-w-5xl mx-auto"
				>
					<div className="bg-gray-900/40 backdrop-blur-sm rounded-xl border border-gray-800 p-4 sm:p-6">
						<div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 text-center">
							Full-Stack Engineering Depth & Delivery Scope
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							{capabilityLayers.map((layer) => {
								const isActive = activeLayer === layer.id;
								return (
									<div
										key={layer.id}
										onMouseEnter={() => setActiveLayer(layer.id)}
										onMouseLeave={() => setActiveLayer(null)}
										className={`p-4 sm:p-5 rounded-lg border transition-all ${
											isActive ? layer.borderActive : 'bg-gray-800/40 border-gray-800 hover:border-gray-700'
										}`}
									>
										<h3 className={`text-base font-semibold mb-3 ${layer.textActive}`}>
											{layer.title}
										</h3>
										<ul className="space-y-2 text-xs sm:text-sm text-gray-300">
											{layer.points.map((pt, i) => (
												<li key={i} className="flex items-start gap-2">
													<div className={`w-1.5 h-1.5 rounded-full ${layer.bulletColor} mt-1.5 shrink-0`} />
													<span>{pt}</span>
												</li>
											))}
										</ul>
									</div>
								);
							})}
						</div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
