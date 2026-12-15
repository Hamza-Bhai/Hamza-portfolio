'use client';

import { motion } from 'framer-motion';

const skillCategories = [
	{
		title: 'Frontend Engineering',
		desc: 'Modern web applications & design systems',
		color: 'blue',
		skills: [
			'React.js',
			'Next.js (App Router)',
			'TypeScript',
			'JavaScript (ES6+)',
			'Angular',
			'Tailwind CSS',
			'Redux Toolkit',
			'Zustand',
			'TanStack Query',
			'HTML5 / CSS3',
		],
	},
	{
		title: 'Backend & APIs',
		desc: 'Scalable services & data communication',
		color: 'purple',
		skills: [
			'Node.js',
			'Express.js',
			'Python',
			'FastAPI',
			'Go',
			'RESTful APIs',
			'GraphQL',
			'Zod Validation',
			'Axios',
			'Authentication (JWT / Session)',
		],
	},
	{
		title: 'Enterprise & ERP (Odoo)',
		desc: 'ERP workflows & custom business automation',
		color: 'amber',
		skills: [
			'Odoo (Custom Modules)',
			'Odoo.sh',
			'Payment Provider Integrations',
			'Automated Invoicing',
			'QWeb Templates & XML Views',
			'Business Workflows',
		],
	},
	{
		title: 'Mobile & Desktop Apps',
		desc: 'Cross-platform, native Android & desktop apps',
		color: 'teal',
		skills: [
			'React Native',
			'Kotlin',
			'Jetpack Compose',
			'Android Development',
			'Electron (Desktop)',
			'Mobile API Sync',
			'Offline Resilience',
			'Field Operations UI',
		],
	},
	{
		title: 'Databases & ORMs',
		desc: 'Relational, NoSQL & cloud data layers',
		color: 'indigo',
		skills: [
			'PostgreSQL',
			'MongoDB',
			'MySQL',
			'NeonDB',
			'Supabase',
			'Firebase',
			'Redis',
			'Drizzle ORM',
			'Prisma',
			'Mongoose',
		],
	},
	{
		title: 'Cloud, DevOps & Tooling',
		desc: 'Deployment, monitoring & CI/CD tools',
		color: 'rose',
		skills: [
			'Git / GitHub',
			'GitHub Actions (CI/CD)',
			'Jest (Unit Testing)',
			'Agile / Scrum',
			'Jira',
			'Vercel',
			'Docker',
			'AWS',
			'Railway',
			'Postman',
			'Sentry',
			'FFmpeg',
		],
	},
];

const categoryColors = {
	blue: {
		border: 'border-blue-500/20',
		header: 'text-blue-400',
		badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20 hover:border-blue-500/40',
	},
	purple: {
		border: 'border-purple-500/20',
		header: 'text-purple-400',
		badge: 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:border-purple-500/40',
	},
	amber: {
		border: 'border-amber-500/20',
		header: 'text-amber-400',
		badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:border-amber-500/40',
	},
	teal: {
		border: 'border-teal-500/20',
		header: 'text-teal-400',
		badge: 'bg-teal-500/10 text-teal-300 border-teal-500/20 hover:border-teal-500/40',
	},
	indigo: {
		border: 'border-indigo-500/20',
		header: 'text-indigo-400',
		badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20 hover:border-indigo-500/40',
	},
	rose: {
		border: 'border-rose-500/20',
		header: 'text-rose-400',
		badge: 'bg-rose-500/10 text-rose-300 border-rose-500/20 hover:border-rose-500/40',
	},
};

export default function SkillsSection() {
	return (
		<section id="skills" className="py-16 md:py-20 px-4 sm:px-6">
			<div className="max-w-6xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4 }}
					className="text-center max-w-2xl mx-auto mb-12"
				>
					<h2 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
						Technical Stack
					</h2>
					<h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
						Skills & Technologies
					</h3>
					<p className="text-gray-400 text-sm sm:text-base">
						Proficiencies across modern frontend frameworks, backend runtimes, enterprise ERP systems, and cloud infrastructure.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
					{skillCategories.map((category, index) => {
						const colorConfig = categoryColors[category.color as keyof typeof categoryColors];
						return (
							<motion.div
								key={category.title}
								initial={{ opacity: 0, y: 15 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.35, delay: index * 0.04 }}
								className={`bg-gray-900/50 rounded-xl border ${colorConfig.border} p-5 hover:border-gray-700 transition-colors flex flex-col justify-between`}
							>
								<div>
									<div className="mb-3">
										<h4 className={`text-base font-semibold ${colorConfig.header}`}>
											{category.title}
										</h4>
										<p className="text-xs text-gray-400 mt-0.5">
											{category.desc}
										</p>
									</div>

									<div className="flex flex-wrap gap-1.5 pt-2">
										{category.skills.map((skill) => (
											<span
												key={skill}
												className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${colorConfig.badge}`}
											>
												{skill}
											</span>
										))}
									</div>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
