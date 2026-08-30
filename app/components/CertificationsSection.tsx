'use client';

import { motion } from 'framer-motion';

const certifications = [
	{
		title: 'Full Stack Web Developer Certification',
		issuer: 'UIT (Pana Cloud)',
		year: '2019',
		description:
			'Comprehensive training in full-stack architecture, JavaScript, modern web application development, and cloud-native fundamentals.',
	},
];

export default function CertificationsSection() {
	return (
		<section id="certifications" className="py-16 md:py-20 px-4 sm:px-6">
			<div className="max-w-4xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4 }}
					className="text-center max-w-2xl mx-auto mb-10"
				>
					<h2 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
						Credentials
					</h2>
					<h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
						Certifications
					</h3>
				</motion.div>

				<div className="space-y-4">
					{certifications.map((cert) => (
						<motion.div
							key={cert.title}
							initial={{ opacity: 0, y: 15 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.35 }}
							className="bg-gray-900/50 rounded-xl border border-gray-800 p-6 md:p-7 border-l-4 border-l-teal-500 hover:border-gray-700 transition-colors"
						>
							<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
								<div>
									<h4 className="text-lg font-bold text-teal-400">{cert.title}</h4>
									<p className="text-white font-medium text-sm mt-0.5">{cert.issuer}</p>
								</div>
								<span className="text-xs sm:text-sm text-gray-400 font-mono">{cert.year}</span>
							</div>
							<p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
								{cert.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
