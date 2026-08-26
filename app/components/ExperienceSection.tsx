'use client';

import { motion } from 'framer-motion';

const experiences = [
	{
		company: 'InfraNext',
		role: 'Full Stack Software Engineer',
		duration: 'Aug 2025 - Present',
		points: [
			'Architected a Next.js Truck Management System (TMS) featuring fleet management, trip tracking, and operational dashboards.',
			'Built a React Native Android Driver App from scratch for real-time field operations and API synchronization.',
			'Developed an Odoo enterprise eCommerce site, engineering 3 custom Odoo modules (Instagram Fetcher, Viva Wallet, Invoice Generator) to automate and extend ERP workflows.',
		],
		color: 'blue',
	},
	{
		company: 'Brandigo',
		role: 'Lead Frontend Developer',
		duration: 'Jun 2023 - Apr 2025',
		points: [
			'Architected a dual-platform laundry ecosystem: a scalable service portal using Angular and a customer order management system using Next.js.',
			'Boosted web performance by 40% via code-splitting and lazy loading, managing complex global state and REST API integrations using Redux Toolkit.',
			'Led frontend engineering efforts by mentoring junior developers, conducting code reviews, and collaborating with backend/QA teams for timely deliveries.',
		],
		color: 'purple',
	},
	{
		company: 'Appiskey',
		role: 'Senior Frontend Developer',
		duration: 'Aug 2021 - May 2023',
		points: [
			'Developed responsive UI components using React.js and Next.js, focusing on clean architecture and reusable design systems.',
			'Collaborated with backend teams to integrate RESTful APIs and troubleshoot complex full-stack issues.',
			'Played a key role in project planning, timeline estimation, and establishing frontend best practices.',
		],
		color: 'teal',
	},
	{
		company: 'Chhatt.com',
		role: 'Frontend Developer',
		duration: 'Nov 2020 - Jul 2021',
		points: [
			'Developed React.js/Next.js features for a real estate platform, applying best practices in state management, component design, and performance optimization.',
			'Ensured code quality and on-time delivery through active code reviews and cross-team collaboration.',
		],
		color: 'blue',
	},
	{
		company: 'Digital Graphiks',
		role: 'Junior Frontend Developer',
		duration: 'Mar 2020 - Jun 2020',
		points: [
			'Built responsive React.js web applications with modern UI libraries, ensuring high performance and cross-browser compatibility.',
			'Translated business requirements into clean, maintainable code through close collaboration with designers and backend developers.',
		],
		color: 'purple',
	},
	{
		company: 'Summit Digital Development',
		role: 'Student Intern',
		duration: 'Apr 2019 - Jul 2019',
		points: [
			'Assisted the design and development team with UI/UX tasks for client web projects, gaining hands-on experience in frontend fundamentals (HTML5, CSS, JavaScript).',
			'Contributed to wireframing and basic UI implementation under senior developer guidance, building a strong foundation for a full-stack development career.',
		],
		color: 'teal',
	},
];

const colorClasses = {
	blue: { text: 'text-blue-400', dot: 'bg-blue-500', border: 'border-blue-500/30' },
	purple: { text: 'text-purple-400', dot: 'bg-purple-500', border: 'border-purple-500/30' },
	teal: { text: 'text-teal-400', dot: 'bg-teal-500', border: 'border-teal-500/30' },
};

export default function ExperienceSection() {
	return (
		<section id="experience" className="py-20 px-4">
			<div className="max-w-4xl mx-auto">
				<motion.h2
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="text-3xl font-bold mb-16 text-center"
				>
					Work Experience
				</motion.h2>

				<div className="space-y-8">
					{experiences.map((exp, index) => {
						const colors = colorClasses[exp.color as keyof typeof colorClasses];
						return (
							<motion.div
								key={exp.company}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.05 }}
								className={`bg-gray-900/50 rounded-xl border border-gray-800 p-6 md:p-8 border-l-4 ${colors.border}`}
							>
								<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-1">
									<div>
										<h3 className={`text-xl font-bold ${colors.text}`}>{exp.company}</h3>
										<p className="text-white font-medium">{exp.role}</p>
									</div>
									<span className="text-sm text-gray-500 whitespace-nowrap">{exp.duration}</span>
								</div>
								<ul className="space-y-2">
									{exp.points.map((point, i) => (
										<li key={i} className="flex gap-2 text-sm text-gray-400">
											<div className={`w-1.5 h-1.5 rounded-full ${colors.dot} mt-1.5 shrink-0`} />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</motion.div>
						);
					})}
				</div>

			</div>
		</section>
	);
}
