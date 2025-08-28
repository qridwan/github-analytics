'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Sun, Moon, Menu, X, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import AuthButton from './AuthButton'

export default function Header() {
	const [isDark, setIsDark] = useState(false)
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

	useEffect(() => {
		// Check for saved theme preference or default to system preference
		const savedTheme = localStorage.getItem('theme')
		const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

		if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
			setIsDark(true)
			document.documentElement.classList.add('dark')
		}
	}, [])

	const toggleTheme = () => {
		setIsDark(!isDark)
		if (isDark) {
			document.documentElement.classList.remove('dark')
			localStorage.setItem('theme', 'light')
		} else {
			document.documentElement.classList.add('dark')
			localStorage.setItem('theme', 'dark')
		}
	}

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen)
	}

	return (
		<header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link href="/" className="flex items-center space-x-2">
						<motion.div
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center"
						>
							<Github className="w-5 h-5 text-white" />
						</motion.div>
						<span className="text-xl font-bold text-gray-900 dark:text-white">
							GitHub Stats
						</span>
					</Link>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex items-center space-x-8">
						<Link
							href="/analytics"
							className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center space-x-2"
						>
							<BarChart3 className="w-4 h-4" />
							<span>Analytics</span>
						</Link>
						<Link
							href="/docs"
							className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
						>
							Documentation
						</Link>
						<Link
							href="/themes"
							className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
						>
							Themes
						</Link>
						<Link
							href="/api"
							className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
						>
							API
						</Link>
						<a
							href="https://github.com/qridwan/github-readme-stats"
							target="_blank"
							rel="noopener noreferrer"
							className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
						>
							GitHub
						</a>
					</nav>

					{/* Right Section */}
					<div className="flex items-center space-x-4">
						{/* Auth Button */}
						<AuthButton />

						{/* Theme Toggle */}
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							onClick={toggleTheme}
							className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
							aria-label="Toggle theme"
						>
							{isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
						</motion.button>

						{/* Mobile Menu Button */}
						<button
							onClick={toggleMobileMenu}
							className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
							aria-label="Toggle mobile menu"
						>
							{isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
						</button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: 'auto' }}
						exit={{ opacity: 0, height: 0 }}
						className="md:hidden border-t border-gray-200 dark:border-gray-700"
					>
						<nav className="py-4 space-y-2">
							<Link
								href="/analytics"
								className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center space-x-2"
								onClick={() => setIsMobileMenuOpen(false)}
							>
								<BarChart3 className="w-4 h-4" />
								<span>Analytics</span>
							</Link>
							<Link
								href="/docs"
								className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
								onClick={() => setIsMobileMenuOpen(false)}
							>
								Documentation
							</Link>
							<Link
								href="/themes"
								className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
								onClick={() => setIsMobileMenuOpen(false)}
							>
								Themes
							</Link>
							<Link
								href="/api"
								className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
								onClick={() => setIsMobileMenuOpen(false)}
							>
								API
							</Link>
							<a
								href="https://github.com/qridwan/github-readme-stats"
								target="_blank"
								rel="noopener noreferrer"
								className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
								onClick={() => setIsMobileMenuOpen(false)}
							>
								GitHub
							</a>
						</nav>
					</motion.div>
				)}
			</div>
		</header>
	)
}
