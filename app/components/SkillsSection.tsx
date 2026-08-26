'use client';

import { motion } from 'framer-motion';

const skillCategories = [
	{
		title: 'Frontend',
		color: 'blue',
		skills: ['HTML5', 'CSS3', 'Bootstrap 5', 'Tailwind CSS', 'Material-UI', 'JavaScript', 'React.js', 'Next.js', 'React Native', 'TypeScript', 'GSAP'],
	},
	{
		title: 'State & Forms',
		color: 'purple',
		skills: ['Redux', 'Redux Toolkit', 'Zustand', 'TanStack Query', 'React Hook Form', 'Zod', 'Yup'],
	},
	{
		title: 'Backend',
		color: 'teal',
		skills: ['Node.js', 'Python', 'RESTful APIs'],
	},
	{
		title: 'Databases',
		color: 'blue',
		skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'NeonDB', 'Supabase', 'Redis'],
	},
	{
		title: 'Enterprise & Tools',
		color: 'purple',
		skills: ['Odoo (Custom Module Development)', 'Git', 'AWS', 'Vercel', 'Railway', 'Docker', 'Sentry'],
	},
	{
		title: 'ORM/ODM',
		color: 'teal',
		skills: ['Drizzle', 'Prisma', 'Mongoose'],
	},
	{
		title: 'API',
		color: 'blue',
		skills: ['REST API', 'GraphQL'],
	},
	{
		title: 'Languages',
		color: 'purple',
		skills: ['Urdu', 'English'],
	},
];

const colorClasses = {
	blue: 'bg-blue-500/10 text-blue-400',
	purple: 'bg-purple-500/10 text-purple-400',
	teal: 'bg-teal-500/10 text-teal-400',
};

export default function SkillsSection() {
	return (
		<section id="skills" className="py-20 px-4">
			<div className="max-w-5xl mx-auto">
				<motion.h2
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="text-3xl font-bold mb-16 text-center"
				>
					Skills
				</motion.h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{skillCategories.map((category, index) => (
						<motion.div
							key={category.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.05 }}
							className="bg-gray-900/50 rounded-xl border border-gray-800 p-6"
						>
							<h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">{category.title}</h3>
							<div className="flex flex-wrap gap-2">
								{category.skills.map((skill) => (
									<span
										key={skill}
										className={`px-3 py-1.5 rounded-full text-xs md:text-sm ${colorClasses[category.color as keyof typeof colorClasses]}`}
									>
										{skill}
									</span>
								))}
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
