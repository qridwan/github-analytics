'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Github, Star, Users, Code, Trophy, TrendingUp } from 'lucide-react'
import Header from '@/components/Header'
import StatPreview from '@/components/StatPreview'
import ThemeSelector from '@/components/ThemeSelector'
import Footer from '@/components/Footer'

export default function Home() {
	const [username, setUsername] = useState('')
	const [selectedTheme, setSelectedTheme] = useState('default')
	const [showPreview, setShowPreview] = useState(false)

	const handleGenerate = () => {
		if (username.trim()) {
			setShowPreview(true)
		}
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
			<Header />

			<main className="container mx-auto px-4 py-8">
				{/* Hero Section */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="text-center mb-16"
				>
					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6"
					>
						GitHub README Stats
						<span className="text-gradient block">Made Beautiful</span>
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8"
					>
						Transform your GitHub profile with stunning stat cards. Showcase contributions,
						programming languages, trophies, and more with customizable themes.
					</motion.p>

					{/* Feature Icons */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.6 }}
						className="flex justify-center items-center space-x-8 mb-12"
					>
						<div className="flex flex-col items-center space-y-2">
							<div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
								<TrendingUp className="w-6 h-6 text-primary-600 dark:text-primary-400" />
							</div>
							<span className="text-sm text-gray-600 dark:text-gray-400">Stats</span>
						</div>
						<div className="flex flex-col items-center space-y-2">
							<div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
								<Code className="w-6 h-6 text-green-600 dark:text-green-400" />
							</div>
							<span className="text-sm text-gray-600 dark:text-gray-400">Languages</span>
						</div>
						<div className="flex flex-col items-center space-y-2">
							<div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-full">
								<Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
							</div>
							<span className="text-sm text-gray-600 dark:text-gray-400">Trophies</span>
						</div>
						<div className="flex flex-col items-center space-y-2">
							<div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
								<Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
							</div>
							<span className="text-sm text-gray-600 dark:text-gray-400">Contributions</span>
						</div>
					</motion.div>
				</motion.div>

				{/* Main Content */}
				<div className="grid lg:grid-cols-2 gap-8 mb-16">
					{/* Left Column - Generator */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6, delay: 0.8 }}
						className="space-y-6"
					>
						<div className="card">
							<h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
								Generate Your Stats
							</h2>

							<div className="space-y-4">
								<div>
									<label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
										GitHub Username
									</label>
									<div className="relative">
										<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
										<input
											id="username"
											type="text"
											value={username}
											onChange={(e) => setUsername(e.target.value)}
											placeholder="Enter your GitHub username"
											className="input-field pl-10"
											onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
										/>
									</div>
								</div>

								<ThemeSelector
									selectedTheme={selectedTheme}
									onThemeChange={setSelectedTheme}
								/>

								<button
									onClick={handleGenerate}
									disabled={!username.trim()}
									className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Generate Stats
								</button>

								<div className="flex space-x-3">
									<a
										href="/analytics"
										className="btn-secondary flex-1 flex items-center justify-center space-x-2"
									>
										<TrendingUp className="w-4 h-4" />
										<span>Analytics Dashboard</span>
									</a>
								</div>
							</div>
						</div>

						{/* Quick Stats */}
						<div className="card">
							<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
								Quick Stats
							</h3>
							<div className="grid grid-cols-2 gap-4">
								<div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
									<div className="text-2xl font-bold text-primary-600">10K+</div>
									<div className="text-sm text-gray-600 dark:text-gray-400">Users</div>
								</div>
								<div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
									<div className="text-2xl font-bold text-green-600">50M+</div>
									<div className="text-sm text-gray-600 dark:text-gray-400">Cards Generated</div>
								</div>
							</div>
						</div>
					</motion.div>

					{/* Right Column - Preview */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6, delay: 1.0 }}
						className="space-y-6"
					>
						{showPreview && username ? (
							<StatPreview username={username} theme={selectedTheme} />
						) : (
							<div className="card h-full flex items-center justify-center">
								<div className="text-center text-gray-500 dark:text-gray-400">
									<Github className="w-16 h-16 mx-auto mb-4 opacity-50" />
									<p className="text-lg">Enter a username to see preview</p>
								</div>
							</div>
						)}
					</motion.div>
				</div>

				{/* Usage Examples */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 1.2 }}
					className="mb-16"
				>
					<h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
						Usage Examples
					</h2>

					<div className="grid md:grid-cols-3 gap-6">
						<div className="card">
							<h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
								Basic Stats
							</h3>
							<div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
								{`![GitHub Stats](https://github-readme-stats.vercel.app/api?username=YOUR_USERNAME&show_icons=true&theme=radical)`}
							</div>
						</div>

						<div className="card">
							<h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
								Top Languages
							</h3>
							<div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
								{`![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=YOUR_USERNAME&layout=compact&theme=dark)`}
							</div>
						</div>

						<div className="card">
							<h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
								Streak Stats
							</h3>
							<div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
								{`![GitHub Streak](https://github-readme-stats.vercel.app/api?username=YOUR_USERNAME&show_icons=true&theme=dark&hide_border=true&include_all_commits=true&count_private=true&show_icons=true&line_height=42)`}
							</div>
						</div>
					</div>
				</motion.div>
			</main>

			<Footer />
		</div>
	)
}
