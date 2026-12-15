'use client';

import { motion } from 'framer-motion';

const experiences = [
	{
		company: 'Self-employed (Open Source)',
		role: 'Independent Software Developer',
		duration: 'Oct 2026 - Present',
		location: 'Remote',
		points: [
			'Built JhatPat, an offline WiFi file-sharing app: a Go server for Windows, macOS and Linux plus a native Android app in Kotlin and Jetpack Compose, with QR/PIN pairing, host approval and resumable large-file transfers.',
			'Built Raftaaro, a free download manager for Windows (Electron, TypeScript, yt-dlp) and Android (Kotlin, Jetpack Compose), with multi-part parallel downloads and pause/resume.',
			'Set up CI with automated tests and signed releases on GitHub Actions; available for freelance and contract work.',
		],
		coreTech: ['Go', 'Kotlin', 'Jetpack Compose', 'Electron', 'TypeScript', 'GitHub Actions'],
		color: 'teal',
	},
	{
		company: 'InfraNext',
		role: 'Full Stack Software Engineer',
		duration: 'Aug 2025 - Oct 2026',
		location: 'Full-time',
		points: [
			'Architected a Next.js Truck Management System (TMS) managing a fleet of 20+ trucks, with trip tracking and operational dashboards.',
			'Built a React Native Android Driver App from scratch for real-time field operations and API synchronization.',
			'Developed an Odoo enterprise eCommerce site, engineering 3 custom Odoo modules (Instagram Fetcher, Viva Wallet, Invoice Generator) to automate and extend ERP workflows.',
		],
		coreTech: ['Next.js', 'React Native', 'Odoo.sh', 'Python', 'Node.js', 'PostgreSQL'],
		color: 'blue',
	},
	{
		company: 'Brandigo',
		role: 'Lead Frontend Developer',
		duration: 'Jun 2023 - Apr 2025',
		location: 'Full-time',
		points: [
			'Architected a dual-platform laundry ecosystem: a scalable service portal using Angular and a customer order management system using Next.js.',
			'Boosted web performance by 40% via code-splitting and lazy loading, managing complex global state and REST API integrations using Redux Toolkit.',
			'Led frontend engineering efforts by mentoring junior developers, conducting code reviews, and collaborating with backend/QA teams for timely deliveries.',
		],
		coreTech: ['Next.js', 'Angular', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
		color: 'purple',
	},
	{
		company: 'Appiskey',
		role: 'Senior Frontend Developer',
		duration: 'Aug 2021 - May 2023',
		location: 'Full-time',
		points: [
			'Developed responsive UI components using React.js and Next.js, focusing on clean architecture and reusable design systems.',
			'Collaborated with backend teams to integrate RESTful APIs and troubleshoot complex full-stack issues.',
			'Played a key role in project planning, timeline estimation, and establishing frontend best practices.',
		],
		coreTech: ['React.js', 'Next.js', 'JavaScript', 'REST APIs', 'UI Architecture'],
		color: 'teal',
	},
	{
		company: 'Chhatt.com',
		role: 'Frontend Developer',
		duration: 'Nov 2020 - Jul 2021',
		location: 'Full-time',
		points: [
			'Developed React.js/Next.js features for a real estate platform, applying best practices in state management, component design, and performance optimization.',
			'Ensured code quality and on-time delivery through active code reviews and cross-team collaboration.',
		],
		coreTech: ['React.js', 'Next.js', 'State Management', 'Component Design'],
		color: 'blue',
	},
	{
		company: 'Digital Graphiks',
		role: 'Junior Frontend Developer',
		duration: 'Mar 2020 - Jun 2020',
		location: 'Full-time',
		points: [
			'Built responsive React.js web applications with modern UI libraries, ensuring high performance and cross-browser compatibility.',
			'Translated business requirements into clean, maintainable code through close collaboration with designers and backend developers.',
		],
		coreTech: ['React.js', 'CSS3', 'Modern UI', 'Cross-browser Testing'],
		color: 'purple',
	},
	{
		company: 'Summit Digital Development',
		role: 'Student Intern',
		duration: 'Apr 2019 - Jul 2019',
		location: 'Internship',
		points: [
			'Assisted the design and development team with UI/UX tasks for client web projects, gaining hands-on experience in frontend fundamentals (HTML5, CSS, JavaScript).',
			'Contributed to wireframing and basic UI implementation under senior developer guidance, building a strong foundation for a full-stack development career.',
		],
		coreTech: ['HTML5', 'CSS3', 'JavaScript', 'UI Wireframing'],
		color: 'teal',
	},
];

const colorClasses = {
	blue: {
		text: 'text-blue-400',
		dot: 'bg-blue-500',
		border: 'border-l-blue-500',
		badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
	},
	purple: {
		text: 'text-purple-400',
		dot: 'bg-purple-500',
		border: 'border-l-purple-500',
		badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
	},
	teal: {
		text: 'text-teal-400',
		dot: 'bg-teal-500',
		border: 'border-l-teal-500',
		badge: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
	},
};

export default function ExperienceSection() {
	return (
		<section id="experience" className="py-16 md:py-20 px-4 sm:px-6">
			<div className="max-w-4xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4 }}
					className="text-center max-w-2xl mx-auto mb-12"
				>
					<h2 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
						Career Trajectory
					</h2>
					<h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
						Work Experience
					</h3>
					<p className="text-gray-400 text-sm sm:text-base">
						6+ years of software engineering progression across enterprise platforms, high-scale startups, and product development teams.
					</p>
				</motion.div>

				<div className="space-y-6">
					{experiences.map((exp, index) => {
						const colors = colorClasses[exp.color as keyof typeof colorClasses];
						return (
							<motion.div
								key={`${exp.company}-${exp.role}`}
								initial={{ opacity: 0, y: 15 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.35, delay: index * 0.04 }}
								className={`bg-gray-900/50 rounded-xl border border-gray-800 p-6 md:p-7 border-l-4 ${colors.border} hover:border-gray-700 transition-colors`}
							>
								<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
									<div>
										<div className="flex items-center gap-2 flex-wrap">
											<h4 className={`text-lg sm:text-xl font-bold ${colors.text}`}>
												{exp.company}
											</h4>
											<span className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-300 font-medium">
												{exp.location}
											</span>
										</div>
										<p className="text-white font-medium text-sm sm:text-base mt-0.5">
											{exp.role}
										</p>
									</div>
									<span className="text-xs sm:text-sm text-gray-400 font-mono sm:text-right mt-1 sm:mt-0">
										{exp.duration}
									</span>
								</div>

								<ul className="space-y-2 mb-4">
									{exp.points.map((point, i) => (
										<li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
											<div className={`w-1.5 h-1.5 rounded-full ${colors.dot} mt-1.5 shrink-0`} />
											<span>{point}</span>
										</li>
									))}
								</ul>

								{exp.coreTech && (
									<div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-800/80">
										{exp.coreTech.map((tech) => (
											<span
												key={tech}
												className={`text-[11px] px-2 py-0.5 rounded border ${colors.badge}`}
											>
												{tech}
											</span>
										))}
									</div>
								)}
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
