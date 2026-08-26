'use client';

import { useState } from 'react';

const links = [
	{ label: 'Home', href: '#home' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Experience', href: '#experience' },
	{ label: 'Certifications', href: '#certifications' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Contact', href: '#contact' },
];

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
			<div className="max-w-6xl mx-auto px-4">
				<div className="flex items-center justify-between h-16">
					<a href="#home" className="flex items-center gap-2">
						<span className="w-9 h-9 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 flex items-center justify-center font-bold text-white text-sm">
							HP
						</span>
					</a>

					<div className="hidden md:flex items-center gap-6">
						{links.map((link) => (
							<a key={link.href} href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
								{link.label}
							</a>
						))}
					</div>

					<button
						className="md:hidden text-gray-400 hover:text-white"
						onClick={() => setIsOpen(!isOpen)}
						aria-label="Toggle menu"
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

				{isOpen && (
					<div className="md:hidden flex flex-col gap-1 pb-4">
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setIsOpen(false)}
								className="text-sm text-gray-400 hover:text-white transition-colors px-2 py-2 rounded-lg hover:bg-gray-900"
							>
								{link.label}
							</a>
						))}
					</div>
				)}
			</div>
		</nav>
	);
}
