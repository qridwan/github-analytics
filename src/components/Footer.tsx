'use client'

import { motion } from 'framer-motion'
import { Github, Twitter, Mail, Heart } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
	const currentYear = new Date().getFullYear()

	return (
		<footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
			<div className="container mx-auto px-4 py-12">
				<div className="grid md:grid-cols-4 gap-8">
					{/* Brand Section */}
					<div className="md:col-span-2">
						<div className="flex items-center space-x-2 mb-4">
							<div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
								<Github className="w-5 h-5 text-white" />
							</div>
							<span className="text-xl font-bold text-gray-900 dark:text-white">
								GitHub Stats
							</span>
						</div>
						<p className="text-gray-600 dark:text-gray-300 mb-4 max-w-md">
							Transform your GitHub profile with stunning stat cards. Showcase contributions,
							programming languages, trophies, and more with customizable themes.
						</p>
						<div className="flex space-x-4">
							<motion.a
								href="https://github.com/qridwan/github-readme-stats"
								target="_blank"
								rel="noopener noreferrer"
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
								className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
							>
								<Github className="w-5 h-5" />
							</motion.a>
							<motion.a
								href="https://twitter.com/qridwan"
								target="_blank"
								rel="noopener noreferrer"
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
								className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
							>
								<Twitter className="w-5 h-5" />
							</motion.a>
							<motion.a
								href="mailto:404ridwan@gmail.com"
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
								className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-900 hover:text-green-600 dark:hover:text-green-400 transition-colors"
							>
								<Mail className="w-5 h-5" />
							</motion.a>
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="font-semibold text-gray-900 dark:text-white mb-4">
							Quick Links
						</h3>
						<ul className="space-y-2">
							<li>
								<Link
									href="/docs"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Documentation
								</Link>
							</li>
							<li>
								<Link
									href="/themes"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Themes
								</Link>
							</li>
							<li>
								<Link
									href="/api"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									API Reference
								</Link>
							</li>
							<li>
								<a
									href="https://github.com/qridwan/github-readme-stats/issues"
									target="_blank"
									rel="noopener noreferrer"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Report Issues
								</a>
							</li>
						</ul>
					</div>

					{/* Resources */}
					<div>
						<h3 className="font-semibold text-gray-900 dark:text-white mb-4">
							Resources
						</h3>
						<ul className="space-y-2">
							<li>
								<a
									href="https://github.com/anuraghazra/github-readme-stats"
									target="_blank"
									rel="noopener noreferrer"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Original Project
								</a>
							</li>
							<li>
								<a
									href="https://nextjs.org/"
									target="_blank"
									rel="noopener noreferrer"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Next.js
								</a>
							</li>
							<li>
								<a
									href="https://tailwindcss.com/"
									target="_blank"
									rel="noopener noreferrer"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Tailwind CSS
								</a>
							</li>
							<li>
								<a
									href="https://vercel.com/"
									target="_blank"
									rel="noopener noreferrer"
									className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
								>
									Deploy on Vercel
								</a>
							</li>
						</ul>
					</div>
				</div>

				{/* Bottom Section */}
				<div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8">
					<div className="flex flex-col md:flex-row justify-between items-center">
						<p className="text-gray-600 dark:text-gray-300 text-sm">
							© {currentYear} GitHub README Stats. Made with{' '}
							<Heart className="inline w-4 h-4 text-red-500" /> by{' '}
							<a
								href="https://github.com/qridwan"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary-600 dark:text-primary-400 hover:underline"
							>
								qridwan
							</a>
						</p>
						<div className="flex space-x-6 mt-4 md:mt-0">
							<Link
								href="/privacy"
								className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 text-sm transition-colors"
							>
								Privacy Policy
							</Link>
							<Link
								href="/terms"
								className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 text-sm transition-colors"
							>
								Terms of Service
							</Link>
							<Link
								href="/license"
								className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 text-sm transition-colors"
							>
								License
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}
