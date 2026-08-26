'use client';

import { motion } from 'framer-motion';

const certifications = [
	{
		title: 'Full Stack Web Developer',
		issuer: 'UIT (PANA CLOUD)',
		year: '2019',
	},
];

export default function CertificationsSection() {
	return (
		<section id="certifications" className="py-20 px-4">
			<div className="max-w-4xl mx-auto">
				<motion.h2
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="text-3xl font-bold mb-16 text-center"
				>
					Certifications
				</motion.h2>

				<div className="space-y-6">
					{certifications.map((cert) => (
						<motion.div
							key={cert.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							className="bg-gray-900/50 rounded-xl border border-gray-800 p-6 md:p-8 border-l-4 border-teal-500/30"
						>
							<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
								<div>
									<h3 className="text-xl font-bold text-teal-400">{cert.title}</h3>
									<p className="text-white font-medium">{cert.issuer}</p>
								</div>
								<span className="text-sm text-gray-500 whitespace-nowrap">{cert.year}</span>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
