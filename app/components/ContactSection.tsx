'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactSection() {
	const [intent, setIntent] = useState<'project' | 'hire' | 'consulting'>('project');
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [details, setDetails] = useState('');
	const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
	const [errorMessage, setErrorMessage] = useState('');
	const [copiedEmail, setCopiedEmail] = useState(false);

	const handleCopyEmail = () => {
		navigator.clipboard.writeText('Hamzapervaiz276@gmail.com');
		setCopiedEmail(true);
		setTimeout(() => setCopiedEmail(false), 2500);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus('loading');
		setErrorMessage('');

		const intentLabel =
			intent === 'project'
				? 'New Project / Freelance Inquiry'
				: intent === 'hire'
				? 'Job Opportunity / Hiring Inquiry'
				: 'General Consulting Inquiry';

		const clientKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

		try {
			// If client key is available, submit directly from browser (bypasses serverless Cloudflare challenges)
			if (clientKey) {
				const response = await fetch('https://api.web3forms.com/submit', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Accept: 'application/json',
					},
					body: JSON.stringify({
						access_key: clientKey.trim(),
						name: name.trim(),
						email: email.trim(),
						subject: `[Portfolio Inquiry] ${intentLabel} from ${name.trim()}`,
						from_name: `${name.trim()} (Portfolio)`,
						message: `Inquiry Type: ${intentLabel}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\nProject / Job Details:\n${details.trim()}`,
					}),
				});

				const resultData = await response.json();

				if (response.ok && resultData.success) {
					setStatus('success');
					setName('');
					setEmail('');
					setDetails('');
					return;
				}
			}

			// Next.js API route fallback
			const res = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					name,
					email,
					intent,
					details,
				}),
			});

			const data = await res.json();

			if (res.ok && data.success) {
				setStatus('success');
				setName('');
				setEmail('');
				setDetails('');
			} else {
				setStatus('error');
				setErrorMessage(data.error || 'Something went wrong. Please try again or reach out directly.');
			}
		} catch (err) {
			console.error('Contact form submit error:', err);
			setStatus('error');
			setErrorMessage('Failed to send message. Please reach out directly to Hamzapervaiz276@gmail.com.');
		}
	};

	return (
		<section id="contact" className="py-16 md:py-24 px-4 sm:px-6 relative">
			<div className="max-w-5xl mx-auto">
				{/* Section Header */}
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4 }}
					className="text-center max-w-2xl mx-auto mb-12"
				>
					<h2 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
						Get in Touch
					</h2>
					<h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
						Have a project or product idea? Let&apos;s talk.
					</h3>
					<p className="text-gray-400 text-sm sm:text-base">
						Whether you need a senior full-stack engineer for a high-impact role or want to build a custom web app, SaaS MVP, or Odoo automation — I&apos;m here to help.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					{/* Left Column: Direct Communication Channels (5 cols on lg) */}
					<motion.div
						initial={{ opacity: 0, x: -15 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.4 }}
						className="lg:col-span-5 space-y-4"
					>
						{/* Email Card */}
						<div className="bg-gray-900/60 rounded-xl border border-gray-800 p-5">
							<div className="flex items-center justify-between mb-2">
								<span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
									Direct Email
								</span>
								<button
									onClick={handleCopyEmail}
									className="text-[11px] text-blue-400 hover:text-blue-300 font-medium transition-colors"
								>
									{copiedEmail ? '✓ Copied' : 'Copy Address'}
								</button>
							</div>
							<a
								href="mailto:Hamzapervaiz276@gmail.com"
								className="text-base sm:text-lg font-bold text-white hover:text-blue-400 transition-colors break-all block"
							>
								Hamzapervaiz276@gmail.com
							</a>
							<p className="text-xs text-gray-400 mt-1">
								Fast response within 24 hours
							</p>
						</div>

						{/* WhatsApp / Phone Card */}
						<div className="bg-gray-900/60 rounded-xl border border-gray-800 p-5">
							<span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
								Phone & WhatsApp
							</span>
							<a
								href="https://wa.me/923134714093?text=Hi%20Hamza%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity."
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-white hover:text-emerald-400 transition-colors"
							>
								<span>+92 313 4714093</span>
								<span className="text-xs font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
									WhatsApp ↗
								</span>
							</a>
							<p className="text-xs text-gray-400 mt-1">
								Location: Karachi, Pakistan (Remote Worldwide & Relocation)
							</p>
						</div>

						{/* Professional Profiles */}
						<div className="bg-gray-900/60 rounded-xl border border-gray-800 p-5">
							<span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">
								Profiles & Resume
							</span>
							<div className="flex flex-col gap-2.5">
								<a
									href="https://www.linkedin.com/in/hamzapervaiz-dev"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center justify-between p-2.5 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-sm text-gray-200 hover:text-white transition-colors"
								>
									<span className="flex items-center gap-2">
										<svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
											<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
										</svg>
										<span>LinkedIn Profile</span>
									</span>
									<span className="text-xs text-gray-400">View ↗</span>
								</a>

								<a
									href="https://github.com/Hamza-Bhai"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center justify-between p-2.5 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-sm text-gray-200 hover:text-white transition-colors"
								>
									<span className="flex items-center gap-2">
										<svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
											<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
										</svg>
										<span>GitHub Repositories</span>
									</span>
									<span className="text-xs text-gray-400">View ↗</span>
								</a>

								<a
									href="/Hamza-Resume.pdf"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center justify-between p-2.5 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-sm text-gray-200 hover:text-white transition-colors"
								>
									<span className="flex items-center gap-2">
										<svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
										</svg>
										<span>Download Resume (PDF)</span>
									</span>
									<span className="text-xs text-gray-400">Download ↗</span>
								</a>
							</div>
						</div>
					</motion.div>

					{/* Right Column: Direct Submission Form (7 cols on lg) */}
					<motion.div
						initial={{ opacity: 0, x: 15 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.4 }}
						className="lg:col-span-7 bg-gray-900/60 rounded-xl border border-gray-800 p-6 sm:p-8"
					>
						<form onSubmit={handleSubmit} className="space-y-5">
							<div>
								<label className="block text-xs font-semibold text-gray-300 uppercase tracking-wide mb-2">
									What are you looking for?
								</label>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
									<button
										type="button"
										onClick={() => setIntent('project')}
										className={`px-3.5 py-2.5 rounded-lg text-xs font-medium text-left border transition-all ${intent === 'project'
												? 'bg-blue-600/20 border-blue-500 text-white shadow-sm'
												: 'bg-gray-800/40 border-gray-800 text-gray-400 hover:text-gray-200'
											}`}
									>
										<div className="font-semibold text-white">🚀 Build a Project</div>
										<div className="text-[11px] text-gray-400">Custom web app, MVP, or Odoo</div>
									</button>

									<button
										type="button"
										onClick={() => setIntent('hire')}
										className={`px-3.5 py-2.5 rounded-lg text-xs font-medium text-left border transition-all ${intent === 'hire'
												? 'bg-purple-600/20 border-purple-500 text-white shadow-sm'
												: 'bg-gray-800/40 border-gray-800 text-gray-400 hover:text-gray-200'
											}`}
									>
										<div className="font-semibold text-white">💼 Hire for a Role</div>
										<div className="text-[11px] text-gray-400">Full Stack / Senior Engineer</div>
									</button>
								</div>
							</div>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div>
									<label htmlFor="contact-name" className="block text-xs font-semibold text-gray-300 uppercase tracking-wide mb-1.5">
										Your Name
									</label>
									<input
										id="contact-name"
										type="text"
										required
										value={name}
										onChange={(e) => setName(e.target.value)}
										placeholder="e.g. John Doe"
										className="w-full px-3.5 py-2 rounded-lg bg-gray-800/80 border border-gray-700 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
									/>
								</div>

								<div>
									<label htmlFor="contact-email" className="block text-xs font-semibold text-gray-300 uppercase tracking-wide mb-1.5">
										Your Email
									</label>
									<input
										id="contact-email"
										type="email"
										required
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										placeholder="e.g. john@company.com"
										className="w-full px-3.5 py-2 rounded-lg bg-gray-800/80 border border-gray-700 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
									/>
								</div>
							</div>

							<div>
								<label htmlFor="contact-details" className="block text-xs font-semibold text-gray-300 uppercase tracking-wide mb-1.5">
									Project Scope or Job Details
								</label>
								<textarea
									id="contact-details"
									required
									rows={4}
									value={details}
									onChange={(e) => setDetails(e.target.value)}
									placeholder={
										intent === 'project'
											? 'Briefly describe what you want to build, tech preferences, timeline, and goals...'
											: 'Share role details, engineering stack, team size, and requirements...'
									}
									className="w-full px-3.5 py-2 rounded-lg bg-gray-800/80 border border-gray-700 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
								/>
							</div>

							<button
								type="submit"
								disabled={status === 'loading'}
								className="w-full py-3 rounded-lg font-medium text-sm text-white bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 disabled:opacity-50"
							>
								{status === 'loading' ? (
									<>
										<svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
											<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
											<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
										</svg>
										<span>Sending Message...</span>
									</>
								) : (
									<>
										<span>Send Message to Hamza</span>
										<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
										</svg>
									</>
								)}
							</button>

							{status === 'success' && (
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center font-medium"
								>
									✓ Thank you! Your message has been sent successfully. Hamza will get back to you shortly.
								</motion.div>
							)}

							{status === 'error' && (
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs space-y-2 text-center"
								>
									<p>{errorMessage}</p>
									<div>
										<a
											href={`mailto:Hamzapervaiz276@gmail.com?subject=${encodeURIComponent(
												`[Portfolio Inquiry] ${intent === 'project' ? 'New Project Inquiry' : 'Job Opportunity'} from ${name || 'Portfolio Visitor'}`
											)}&body=${encodeURIComponent(details || '')}`}
											className="inline-block px-3 py-1.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-white font-medium border border-rose-500/40 transition-colors"
										>
											Open in Email Client ✉
										</a>
									</div>
								</motion.div>
							)}
						</form>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
