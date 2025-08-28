import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
	title: 'GitHub README Stats - Beautiful Stats for Your Profile',
	description: 'Generate beautiful GitHub stats cards for your README profile. Showcase contributions, programming languages, trophies, and more with customizable themes.',
	keywords: ['github', 'readme', 'stats', 'profile', 'contributions', 'trophies', 'programming-languages'],
	authors: [{ name: 'Your Name' }],
	creator: 'Your Name',
	openGraph: {
		title: 'GitHub README Stats',
		description: 'Generate beautiful GitHub stats cards for your README profile',
		url: 'https://github-readme-stats.vercel.app',
		siteName: 'GitHub README Stats',
		images: [
			{
				url: '/og-image.png',
				width: 1200,
				height: 630,
				alt: 'GitHub README Stats',
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'GitHub README Stats',
		description: 'Generate beautiful GitHub stats cards for your README profile',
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
	verification: {
		google: 'your-google-verification-code',
	},
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en" className="scroll-smooth">
			<head>
				<link rel="icon" href="/favicon.ico" />
				<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
				<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
				<link rel="manifest" href="/site.webmanifest" />
				<meta name="theme-color" content="#3b82f6" />
			</head>
			<body className={`${inter.className} antialiased bg-gray-50 dark:bg-gray-900`}>
				<Providers>
					{children}
				</Providers>
			</body>
		</html>
	)
}
