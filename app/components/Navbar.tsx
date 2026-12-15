'use client';

import { useState } from 'react';

const links = [
	{ label: 'Home', href: '#home' },
	{ label: 'Services', href: '#services' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Experience', href: '#experience' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Certifications', href: '#certifications' },
	{ label: 'Contact', href: '#contact' },
];

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800/80">
			<nav className="max-w-6xl mx-auto px-4 sm:px-6" aria-label="Main Navigation">
				<div className="flex items-center justify-between h-16">
					<a
						href="#home"
						className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-1"
						aria-label="Hamza Pervaiz Home"
					>
						<span className="w-9 h-9 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 flex items-center justify-center font-bold text-white text-sm shadow-sm group-hover:scale-105 transition-transform">
							HP
						</span>
						<span className="font-semibold text-white tracking-tight hidden sm:inline-block">
							Hamza Pervaiz
						</span>
					</a>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-6">
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="text-sm text-gray-300 hover:text-white transition-colors py-1 hover:border-b-2 hover:border-blue-500"
							>
								{link.label}
							</a>
						))}
					</div>

					{/* Quick CTA & Mobile Toggle */}
					<div className="flex items-center gap-3">
						<a
							href="#contact"
							className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90 transition-opacity shadow-sm"
						>
							Let&apos;s Talk
						</a>

						<button
							className="md:hidden text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
							onClick={() => setIsOpen(!isOpen)}
							aria-label="Toggle menu"
							aria-expanded={isOpen}
						>
							<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								{isOpen ? (
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
								) : (
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
								)}
							</svg>
						</button>
					</div>
				</div>

				{/* Mobile Navigation Menu */}
				{isOpen && (
					<div className="md:hidden flex flex-col gap-1 pb-4 pt-2 border-t border-gray-800">
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setIsOpen(false)}
								className="text-sm font-medium text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-gray-900"
							>
								{link.label}
							</a>
						))}
						<a
							href="#contact"
							onClick={() => setIsOpen(false)}
							className="mt-2 text-center text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 rounded-lg"
						>
							Let&apos;s Work Together
						</a>
					</div>
				)}
			</nav>
		</header>
	);
}
