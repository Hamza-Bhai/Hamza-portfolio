'use client';

import { motion } from 'framer-motion';

const services = [
	{
		title: 'Custom Web Applications',
		category: 'Full Stack',
		description:
			'End-to-end full-stack web applications built with React.js, Next.js, Node.js, and modern databases, engineered for performance, security, and long-term maintainability.',
		deliverables: ['Custom architecture', 'Database schema design', 'Role-based authentication', 'Responsive UI'],
		badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
			</svg>
		),
	},
	{
		title: 'SaaS & MVP Development',
		category: 'Product Engineering',
		description:
			'Transforming product concepts into production-ready MVPs fast, incorporating secure authentication, payment processing, subscription management, and user dashboards.',
		deliverables: ['Rapid prototyping', 'Clean modular codebase', 'Third-party API wiring', 'Launch readiness'],
		badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
			</svg>
		),
	},
	{
		title: 'React & Next.js Development',
		category: 'Frontend Engineering',
		description:
			'High-performance, accessible frontend interfaces with React.js and Next.js (App Router), featuring optimal server-side rendering, client-side caching, and reusable design systems.',
		deliverables: ['Server-Side Rendering (SSR)', 'Reusable components', 'State management (Redux/Zustand)', 'Tailwind CSS styling'],
		badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
			</svg>
		),
	},
	{
		title: 'Business Dashboards & Internal Tools',
		category: 'Operations & Fleet',
		description:
			'Real-time operational dashboards, trip dispatching systems, telemetry views, and internal administrative tooling that eliminate spreadsheet chaos and automate manual workflows.',
		deliverables: ['Real-time data feeds', 'Live tracking dashboards', 'Reporting & analytics', 'Admin permissions'],
		badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
			</svg>
		),
	},
	{
		title: 'Odoo Customization & Automation',
		category: 'Enterprise ERP',
		description:
			'Custom Python module development for Odoo ERP (Odoo.sh & on-premise), extending standard business workflows, payment gateways, automated invoicing, and third-party data feeds.',
		deliverables: ['Custom Odoo modules', 'Payment provider integrations', 'Automated invoice generation', 'ERP workflow tuning'],
		badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7zm0 4h16M8 4v4m8-4v4" />
			</svg>
		),
	},
	{
		title: 'React Native Mobile Applications',
		category: 'Mobile',
		description:
			'Cross-platform Android and iOS mobile applications designed for field teams and mobile users, featuring real-time API synchronization, background updates, and intuitive touch UX.',
		deliverables: ['Android & iOS apps', 'Real-time API sync', 'Field driver interfaces', 'Offline resilience'],
		badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
			</svg>
		),
	},
	{
		title: 'API Integrations & Backend Services',
		category: 'Backend & APIs',
		description:
			'Robust REST and GraphQL API services connecting databases, third-party payment gateways, CRM systems, webhooks, and external microservices with consistent response times.',
		deliverables: ['REST / GraphQL APIs', 'Third-party webhooks', 'Payment gateway wiring', 'Data validation (Zod)'],
		badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
			</svg>
		),
	},
	{
		title: 'Performance Optimization & Code Audits',
		category: 'Optimization',
		description:
			'Systematic performance audits, code-splitting, bundle reduction, and rendering optimization to achieve up to 40% faster load times and improved Core Web Vitals.',
		deliverables: ['Bundle size reduction', 'Code-splitting & lazy load', 'Core Web Vitals tuning', 'Architecture refactoring'],
		badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
		icon: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
			</svg>
		),
	},
];

export default function ServicesSection() {
	return (
		<section id="services" className="py-16 md:py-20 px-4 sm:px-6">
			<div className="max-w-6xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4 }}
					className="text-center max-w-2xl mx-auto mb-12"
				>
					<h2 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
						Services & Expertise
					</h2>
					<h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
						What I Can Help You Build
					</h3>
					<p className="text-gray-400 text-sm sm:text-base">
						Engineering reliable, high-performance web, mobile, and ERP solutions tailored for businesses, SaaS founders, and engineering teams.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
					{services.map((service, index) => (
						<motion.div
							key={service.title}
							initial={{ opacity: 0, y: 15 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.35, delay: index * 0.04 }}
							className="bg-gray-900/50 rounded-xl border border-gray-800/90 p-5 flex flex-col justify-between hover:border-gray-700 transition-colors"
						>
							<div>
								<div className="flex items-center justify-between mb-3">
									<span className="p-2 rounded-lg bg-gray-800 text-gray-200">
										{service.icon}
									</span>
									<span className={`text-[11px] font-medium px-2 py-0.5 rounded border ${service.badgeColor}`}>
										{service.category}
									</span>
								</div>

								<h4 className="text-base font-semibold text-white mb-2">
									{service.title}
								</h4>

								<p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
									{service.description}
								</p>
							</div>

							<div className="pt-3 border-t border-gray-800/80">
								<ul className="space-y-1 text-[11px] text-gray-400">
									{service.deliverables.map((item, i) => (
										<li key={i} className="flex items-center gap-1.5">
											<span className="text-teal-400 font-bold">✓</span>
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>
						</motion.div>
					))}
				</div>

				{/* Section CTA banner */}
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mt-10 p-5 rounded-xl bg-gray-900/40 border border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
				>
					<div>
						<p className="text-sm font-semibold text-white">Need a specific technical solution or system architecture?</p>
						<p className="text-xs text-gray-400 mt-0.5">Let&apos;s evaluate your requirements and scope a high-impact solution.</p>
					</div>
					<a
						href="#contact"
						className="px-5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition-opacity whitespace-nowrap"
					>
						Discuss Your Project
					</a>
				</motion.div>
			</div>
		</section>
	);
}
