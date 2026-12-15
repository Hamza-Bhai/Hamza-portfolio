import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	metadataBase: new URL('https://hamza-portfolio-blue.vercel.app'),
	title: 'Hamza Pervaiz | Full Stack Software Engineer | React, Next.js, Node.js & Odoo',
	description:
		'Full Stack Software Engineer with 6+ years of experience building high-performance web applications, SaaS products, real-time fleet systems, and custom Odoo ERP solutions.',
	keywords: [
		'Hamza Pervaiz',
		'Full Stack Software Engineer',
		'Senior Frontend Developer',
		'React.js Developer',
		'Next.js Developer',
		'Node.js Developer',
		'React Native Developer',
		'Odoo Developer',
		'Python Developer',
		'TypeScript',
		'SaaS Development',
		'Business Automation',
	],
	authors: [{ name: 'Hamza Pervaiz', url: 'https://hamza-portfolio-blue.vercel.app' }],
	creator: 'Hamza Pervaiz',
	openGraph: {
		title: 'Hamza Pervaiz | Full Stack Software Engineer',
		description:
			'6+ years building production applications serving 50K+ users, scalable SaaS MVPs, real-time fleet systems, and custom Odoo ERP modules.',
		url: 'https://hamza-portfolio-blue.vercel.app/',
		siteName: 'Hamza Pervaiz Portfolio',
		images: [
			{
				url: '/og-image.png',
				width: 1200,
				height: 630,
				alt: 'Hamza Pervaiz - Full Stack Software Engineer',
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Hamza Pervaiz | Full Stack Software Engineer',
		description:
			'6+ years building production web apps, mobile systems, and custom Odoo ERP workflows. React, Next.js, Node.js, Python.',
		images: ['/og-image.png'],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

const jsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: 'Hamza Pervaiz',
	jobTitle: 'Full Stack Software Engineer',
	url: 'https://hamza-portfolio-blue.vercel.app',
	sameAs: [
		'https://github.com/Hamza-Bhai',
		'https://www.linkedin.com/in/hamzapervaiz-dev',
	],
	knowsAbout: [
		'React.js',
		'Next.js',
		'Node.js',
		'TypeScript',
		'React Native',
		'Python',
		'Odoo ERP',
		'SaaS Development',
		'Business Automation',
		'RESTful APIs',
	],
	description:
		'Full Stack Software Engineer with 6+ years of experience architecting scalable web, mobile, and enterprise ERP solutions.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</head>
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`} suppressHydrationWarning>
				{children}
			</body>
		</html>
	);
}
