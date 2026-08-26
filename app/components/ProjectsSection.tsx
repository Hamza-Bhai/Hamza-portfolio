'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation'
export default function ProjectsSection() {
	const router = useRouter()
	return (
		<section id="projects" className="py-20 px-4">
			<div className="max-w-6xl mx-auto">
				<motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold mb-16 text-center">
					Full Stack Projects
				</motion.h2>

				<div className="space-y-16">
					{/* T-Rex WaterTrucks - Enterprise eCommerce Platform (Odoo) */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">T-Rex WaterTrucks - Enterprise eCommerce Platform (Odoo)</h3>
										<p className="text-gray-400">
											Built an enterprise eCommerce platform on Odoo for T-Rex WaterTrucks (Australia), including 3 custom modules: Instagram Post Fetcher, Viva Wallet Payment Provider, and an automated Invoice Generator.
										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Platform</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Odoo.sh</li>
												<li>• Enterprise ERP</li>
												<li>• eCommerce</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Custom Modules</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Instagram Post Fetcher</li>
												<li>• Viva Wallet Payment Provider</li>
												<li>• Automated Invoice Generator</li>
											</ul>
										</div>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/trex.png" alt="T-Rex WaterTrucks" width={500} height={200} onClick={() => { router.push('https://www.trexwatertrucks.com.au/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					{/*  order.love2laundry.com */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">Order.love2laundry - Laundry Order Management System</h3>
										<p className="text-gray-400">
											Order.love2laundry is a laundry order management system that allows users to place orders, track their status, and manage deliveries in real time.
										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Next.js</li>
												<li>• Tailwind CSS</li>
												<li>• Redux Toolkit</li>
												<li>• Axios</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Integrations & Analytics</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Freshchat</li>
												<li>• Smartlook Client</li>
												<li>• Firebase</li>
												<li>• Google Analytics</li>
											</ul>
										</div>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/love2laundry.png" alt="lovetolaundry" width={500} height={200} onClick={() => { router.push('https://order.love2laundry.com/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					{/* ByNext */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">ByNext - Laundry & Dry Cleaning Platform (Frontend Architecture)</h3>
										<p className="text-gray-400">
											Led frontend architecture for ByNext&apos;s dual-platform laundry ecosystem (bynext.co & order.love2laundry.com), building a fast, responsive customer ordering experience.
										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Angular</li>
												<li>• Redux Toolkit</li>
												<li>• REST APIs</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Highlights</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• 40% faster load times</li>
												<li>• Code-splitting & lazy loading</li>
												<li>• Dual-platform service portal</li>
											</ul>
										</div>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/bynext.png" alt="ByNext" width={500} height={200} onClick={() => { router.push('https://bynext.co/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					{/* VideoGen - AI Video Factory */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">VideoGen - AI Video Factory</h3>
										<p className="text-gray-400">
											A full-stack platform automating end-to-end short-form video creation — from AI-generated scripts and images to rendered videos with captions and voiceover. Integrates AI content pipelines (Perchance for text/images, Edge TTS for multi-language narration) with karaoke-style captions, custom transitions, and film grain effects via an FFmpeg rendering engine.
										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• React 18</li>
												<li>• Zustand</li>
												<li>• Axios</li>
												<li>• Tailwind CSS v4</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Backend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Python (FastAPI)</li>
												<li>• FFmpeg</li>
												<li>• Edge TTS / Kokoro TTS</li>
												<li>• Playwright</li>
											</ul>
										</div>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center">
									<Image src="/videogen.png" alt="VideoGen" width={500} height={200} />
								</div>
							</div>
						</div>
					</motion.div>
					{/*  Resumetry */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">Resumetry - Resume Builder</h3>
										<p className="text-gray-400">
											Resumetry is a resume builder that allows users to create a professional resume in minutes and share it with potential employers.
										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Next.js</li>
												<li>• React.js</li>
												<li>• React Query</li>
												<li>• Tailwind CSS</li>
												<li>• Zustand</li>
												<li>• Zod</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Backend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Node.js</li>
												<li>• Express.js</li>
												<li>• MongoDB</li>
												<li>• Mongoose</li>
												<li>• Zod</li>
												<li>• Cloudinary</li>
											</ul>
										</div>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/resumetry-buildet.png" alt="resumetry" width={500} height={200} onClick={() => { router.push('https://resumetry-fe-next15.vercel.app/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					{/* WireframeToCode */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">WireframeToCode - AI Wireframe-to-Code Converter</h3>
										<p className="text-gray-400">
											WireframeToCode is an AI-powered app that converts wireframe images into
											clean React (JSX) and Tailwind CSS code, built with Next.js 15 App Router to
											streamline UI development.

										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Next.js</li>
												<li>• Axios</li>
												<li>• Cloudinary</li>
												<li>• CodeSandbox</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Backend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Node.js</li>
												<li>• NeonDB</li>
												<li>• Drizzle-ORM</li>
												<li>• OpenRouter for (AI Model)</li>
											</ul>
										</div>
									</div>

									{/* <div className="space-y-3">
										<h4 className="text-sm font-semibold text-teal-400">Performance Metrics</h4>
										<ul className="space-y-2 text-sm text-gray-400">
											<li>• 1M+ Events/Minute Processing</li>
											<li>• Sub-second Query Response</li>
											<li>• 99.99% Data Accuracy</li>
										</ul>
									</div> */}
								</div>

								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/wireframe.png" alt="wireframe" width={500} height={200} onClick={() => { router.push('https://wireframe-to-code-zeta.vercel.app/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					{/* Offersjustforme */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">Offersjustforme - Affiliate Marketing Website</h3>
										<p className="text-gray-400">
											Offersjustforme built an affiliate-based coupon and deals platform using Next.js
											13, with a custom React.js admin panel and a Laravel 7 backend for secure API
											communication. Integrated a WordPress-powered blog via GraphQL for dynamic
											content rendering.
										</p>
									</div>

									<div className="grid grid-cols-2 gap-6">
										<div>
											<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Next.js for (SSR)</li>
												<li>• React.js for (Admin Panel)</li>
												<li>• GraphQL for (APIs)</li>
												<li>• WordPress for (Blogs)</li>
											</ul>
										</div>
										<div>
											<h4 className="text-sm font-semibold text-purple-400 mb-3">Backend Tech Stack</h4>
											<ul className="space-y-2 text-sm text-gray-400">
												<li>• Laravel 7 for (APIs)</li>
												<li>• MySQL for (Database)</li>
												<li>• Secure APIs communication</li>
												<li>• 300ms Average API Response Time</li>
											</ul>
										</div>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/offersjustforme.png" alt="Offersjustforme" width={500} height={200} onClick={() => { router.push('https://offersjustforme.netlify.app/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					{/* WDC */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
					>
						<div className="p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
								<div className="space-y-6">
									<div>
										<h3 className="text-2xl font-bold mb-4">WDC Website Design Company (Freelance UI Design)</h3>
										<p className="text-gray-400">
											Freelance UI design project for a web design agency - a modern, animated marketing site built to showcase their services.
										</p>
									</div>

									<div>
										<h4 className="text-sm font-semibold text-blue-400 mb-3">Frontend Tech Stack</h4>
										<ul className="space-y-2 text-sm text-gray-400">
											<li>• HTML5</li>
											<li>• CSS3</li>
											<li>• JavaScript</li>
										</ul>
									</div>
								</div>
								<div className="bg-black/30 rounded-xl flex justify-center cursor-pointer">
									<Image src="/wdc.png" alt="WDC Website Design Company" width={500} height={200} onClick={() => { router.push('https://wdc123.netlify.app/') }} />
								</div>
							</div>
						</div>
					</motion.div>
					</div>
			</div>
		</section>
	);
}
