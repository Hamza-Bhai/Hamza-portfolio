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
	title: 'Hamza Pervaiz - Full Stack Software Engineer',
	description:
		'Full Stack Software Engineer with 5+ years of experience architecting scalable web, mobile, and enterprise ERP solutions. Proven track record of building production apps serving 50K+ users and delivering custom Odoo modules that automate business workflows.',
	keywords: [
		'Full Stack Software Engineer',
		'Software Engineer',
		'Frontend Development',
		'Backend Development',
		'React',
		'Next.js',
		'Angular',
		'React Native',
		'Node.js',
		'Python',
		'Odoo',
		'Enterprise ERP',
		'TypeScript',
		'Database Design',
		'API Development',
		'Cloud Solutions',
		'DevOps',
		'System Architecture',
		'Web Development',
		'Hamza Pervaiz',
	],
	authors: [{ name: 'Hamza Pervaiz' }],
	creator: 'Hamza Pervaiz',
	openGraph: {
		title: 'Hamza Pervaiz - Full Stack Software Engineer Portfolio',
		description:
			'Full Stack Software Engineer with 5+ years of experience architecting scalable web, mobile, and enterprise ERP solutions. Explore my projects and technical expertise across the entire development stack.',
		url: 'https://hamza-portfolio-blue.vercel.app/',
		siteName: 'Hamza Pervaiz - Portfolio',
		images: [
			{
				url: '/og-image.png',
				width: 1200,
				height: 630,
				alt: 'Hamza Pervaiz - Full Stack Software Engineer Portfolio',
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Hamza Pervaiz - Full Stack Software Engineer',
		description:
			'Full Stack Software Engineer with 5+ years of experience architecting scalable web, mobile, and enterprise ERP solutions.',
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

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
		</html>
	);
}
