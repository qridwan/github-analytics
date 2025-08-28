'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
	Users,
	TrendingUp,
	BarChart3,
	GitBranch,
	Star,
	Code,
	Calendar,
	Target,
	Award,
	Zap,
	ArrowUpRight,
	ArrowDownRight,
	Minus
} from 'lucide-react'

interface UserComparison {
	username: string
	avatar: string
	name: string
	totalRepos: number
	totalStars: number
	totalForks: number
	totalCommits: number
	followers: number
	following: number
	accountAge: number
	languages: Array<{ name: string; percentage: number }>
	monthlyContributions: Array<{ month: string; count: number }>
	topLanguages: Array<{ name: string; percentage: number; color: string }>
	activityScore: number
	influenceScore: number
	consistencyScore: number
}

interface ComparisonAnalyticsProps {
	usernames: string[]
	theme: string
}

export default function ComparisonAnalytics({ usernames, theme }: ComparisonAnalyticsProps) {
	const [comparisonData, setComparisonData] = useState<UserComparison[]>([])
	const [loading, setLoading] = useState(true)
	const [activeView, setActiveView] = useState('overview')
	const [sortBy, setSortBy] = useState('activityScore')

	useEffect(() => {
		if (usernames.length > 0) {
			fetchComparisonData(usernames)
		}
	}, [usernames])

	const fetchComparisonData = async (usernames: string[]) => {
		try {
			setLoading(true)
			// Simulate API call - replace with actual API endpoints
			const mockData: UserComparison[] = usernames.map((username, index) => ({
				username,
				avatar: `https://avatars.githubusercontent.com/${username}`,
				name: username,
				totalRepos: 30 + Math.floor(Math.random() * 50),
				totalStars: 100 + Math.floor(Math.random() * 1000),
				totalForks: 50 + Math.floor(Math.random() * 200),
				totalCommits: 500 + Math.floor(Math.random() * 5000),
				followers: 50 + Math.floor(Math.random() * 300),
				following: 30 + Math.floor(Math.random() * 150),
				accountAge: 1 + Math.floor(Math.random() * 5),
				languages: [
					{ name: 'TypeScript', percentage: 20 + Math.floor(Math.random() * 40) },
					{ name: 'JavaScript', percentage: 15 + Math.floor(Math.random() * 30) },
					{ name: 'Python', percentage: 10 + Math.floor(Math.random() * 25) },
					{ name: 'Go', percentage: 5 + Math.floor(Math.random() * 20) },
					{ name: 'Rust', percentage: 2 + Math.floor(Math.random() * 15) }
				],
				monthlyContributions: Array.from({ length: 12 }, (_, i) => ({
					month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
					count: 20 + Math.floor(Math.random() * 80)
				})),
				topLanguages: [
					{ name: 'TypeScript', percentage: 35, color: '#2b7489' },
					{ name: 'JavaScript', percentage: 25, color: '#f1e05a' },
					{ name: 'Python', percentage: 20, color: '#3572A5' },
					{ name: 'Go', percentage: 15, color: '#00ADD8' },
					{ name: 'Rust', percentage: 5, color: '#dea584' }
				],
				activityScore: 70 + Math.floor(Math.random() * 30),
				influenceScore: 60 + Math.floor(Math.random() * 40),
				consistencyScore: 65 + Math.floor(Math.random() * 35)
			}))

			setComparisonData(mockData)
		} catch (error) {
			console.error('Error fetching comparison data:', error)
		} finally {
			setLoading(false)
		}
	}

	const sortedData = [...comparisonData].sort((a, b) => {
		switch (sortBy) {
			case 'activityScore':
				return b.activityScore - a.activityScore
			case 'influenceScore':
				return b.influenceScore - a.influenceScore
			case 'consistencyScore':
				return b.consistencyScore - a.consistencyScore
			case 'totalStars':
				return b.totalStars - a.totalStars
			case 'totalRepos':
				return b.totalRepos - a.totalRepos
			default:
				return 0
		}
	})

	const views = [
		{ id: 'overview', name: 'Overview', icon: BarChart3 },
		{ id: 'metrics', name: 'Metrics', icon: TrendingUp },
		{ id: 'languages', name: 'Languages', icon: Code },
		{ id: 'activity', name: 'Activity', icon: Calendar },
		{ id: 'scores', name: 'Scores', icon: Target }
	]

	if (loading) {
		return (
			<div className="card">
				<div className="flex items-center justify-center h-64">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
				</div>
			</div>
		)
	}

	if (comparisonData.length === 0) {
		return (
			<div className="card">
				<div className="text-center py-12">
					<Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
					<h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
						No Users to Compare
					</h3>
					<p className="text-gray-600 dark:text-gray-400">
						Add GitHub usernames to start comparing their statistics
					</p>
				</div>
			</div>
		)
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="card">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-2xl font-bold text-gray-900 dark:text-white">
							User Comparison
						</h2>
						<p className="text-gray-600 dark:text-gray-400">
							Compare {comparisonData.length} GitHub users side by side
						</p>
					</div>
					<div className="flex items-center space-x-4">
						<select
							value={sortBy}
							onChange={(e) => setSortBy(e.target.value)}
							className="input-field w-48"
						>
							<option value="activityScore">Sort by Activity Score</option>
							<option value="influenceScore">Sort by Influence Score</option>
							<option value="consistencyScore">Sort by Consistency Score</option>
							<option value="totalStars">Sort by Total Stars</option>
							<option value="totalRepos">Sort by Total Repos</option>
						</select>
					</div>
				</div>

				{/* View Tabs */}
				<div className="border-b border-gray-200 dark:border-gray-700">
					<nav className="flex space-x-8">
						{views.map((view) => {
							const Icon = view.icon
							return (
								<button
									key={view.id}
									onClick={() => setActiveView(view.id)}
									className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeView === view.id
											? 'border-primary-500 text-primary-600 dark:text-primary-400'
											: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
										}`}
								>
									<Icon className="w-4 h-4" />
									<span>{view.name}</span>
								</button>
							)
						})}
					</nav>
				</div>
			</div>

			{/* Content */}
			<AnimatePresence mode="wait">
				<motion.div
					key={activeView}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.2 }}
				>
					{activeView === 'overview' && <OverviewView data={sortedData} />}
					{activeView === 'metrics' && <MetricsView data={sortedData} />}
					{activeView === 'languages' && <LanguagesView data={sortedData} />}
					{activeView === 'activity' && <ActivityView data={sortedData} />}
					{activeView === 'scores' && <ScoresView data={sortedData} />}
				</motion.div>
			</AnimatePresence>
		</div>
	)
}

// Overview View
function OverviewView({ data }: { data: UserComparison[] }) {
	return (
		<div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
			{data.map((user, index) => (
				<motion.div
					key={user.username}
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ delay: index * 0.1 }}
					className="card hover:shadow-lg transition-shadow"
				>
					<div className="flex items-center space-x-4 mb-4">
						<img
							src={user.avatar}
							alt={user.name}
							className="w-16 h-16 rounded-full border-2 border-gray-200 dark:border-gray-700"
						/>
						<div>
							<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
								{user.name}
							</h3>
							<p className="text-sm text-gray-600 dark:text-gray-400">
								@{user.username}
							</p>
							{index === 0 && (
								<div className="flex items-center space-x-1 mt-1">
									<Award className="w-4 h-4 text-yellow-500" />
									<span className="text-xs font-medium text-yellow-600 dark:text-yellow-400">
										Top Performer
									</span>
								</div>
							)}
						</div>
					</div>

					<div className="space-y-3">
						<div className="flex justify-between items-center">
							<span className="text-sm text-gray-600 dark:text-gray-400">Activity Score</span>
							<div className="flex items-center space-x-2">
								<div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
									<div
										className="bg-primary-500 h-2 rounded-full transition-all duration-500"
										style={{ width: `${user.activityScore}%` }}
									/>
								</div>
								<span className="text-sm font-medium text-gray-900 dark:text-white">
									{user.activityScore}%
								</span>
							</div>
						</div>

						<div className="flex justify-between items-center">
							<span className="text-sm text-gray-600 dark:text-gray-400">Influence Score</span>
							<div className="flex items-center space-x-2">
								<div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
									<div
										className="bg-green-500 h-2 rounded-full transition-all duration-500"
										style={{ width: `${user.influenceScore}%` }}
									/>
								</div>
								<span className="text-sm font-medium text-gray-900 dark:text-white">
									{user.influenceScore}%
								</span>
							</div>
						</div>

						<div className="flex justify-between items-center">
							<span className="text-sm text-gray-600 dark:text-gray-400">Consistency Score</span>
							<div className="flex items-center space-x-2">
								<div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
									<div
										className="bg-blue-500 h-2 rounded-full transition-all duration-500"
										style={{ width: `${user.consistencyScore}%` }}
									/>
								</div>
								<span className="text-sm font-medium text-gray-900 dark:text-white">
									{user.consistencyScore}%
								</span>
							</div>
						</div>
					</div>
				</motion.div>
			))}
		</div>
	)
}

// Metrics View
function MetricsView({ data }: { data: UserComparison[] }) {
	const metrics = [
		{ key: 'totalRepos', label: 'Total Repos', icon: GitBranch, color: 'text-blue-500' },
		{ key: 'totalStars', label: 'Total Stars', icon: Star, color: 'text-yellow-500' },
		{ key: 'totalForks', label: 'Total Forks', icon: GitBranch, color: 'text-green-500' },
		{ key: 'totalCommits', label: 'Total Commits', icon: Code, color: 'text-purple-500' },
		{ key: 'followers', label: 'Followers', icon: Users, color: 'text-pink-500' },
		{ key: 'following', label: 'Following', icon: Users, color: 'text-indigo-500' }
	]

	return (
		<div className="space-y-6">
			{metrics.map((metric) => {
				const Icon = metric.icon
				const maxValue = Math.max(...data.map(user => user[metric.key as keyof UserComparison] as number))

				return (
					<div key={metric.key} className="card">
						<div className="flex items-center space-x-3 mb-4">
							<Icon className={`w-6 h-6 ${metric.color}`} />
							<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
								{metric.label}
							</h3>
						</div>

						<div className="space-y-3">
							{data.map((user, index) => {
								const value = user[metric.key as keyof UserComparison] as number
								const percentage = (value / maxValue) * 100
								const isTop = value === maxValue

								return (
									<div key={user.username} className="flex items-center space-x-4">
										<div className="w-12 h-12 rounded-full overflow-hidden">
											<img
												src={user.avatar}
												alt={user.name}
												className="w-full h-full object-cover"
											/>
										</div>

										<div className="flex-1">
											<div className="flex items-center justify-between mb-1">
												<span className="text-sm font-medium text-gray-900 dark:text-white">
													{user.name}
												</span>
												<span className="text-sm font-bold text-gray-900 dark:text-white">
													{value.toLocaleString()}
												</span>
											</div>

											<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
												<div
													className={`h-2 rounded-full transition-all duration-500 ${isTop ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 'bg-primary-500'
														}`}
													style={{ width: `${percentage}%` }}
												/>
											</div>
										</div>

										{isTop && (
											<div className="flex items-center space-x-1">
												<Award className="w-4 h-4 text-yellow-500" />
												<span className="text-xs font-medium text-yellow-600 dark:text-yellow-400">
													Top
												</span>
											</div>
										)}
									</div>
								)
							})}
						</div>
					</div>
				)
			})}
		</div>
	)
}

// Languages View
function LanguagesView({ data }: { data: UserComparison[] }) {
	const allLanguages = new Set<string>()
	data.forEach(user => {
		user.topLanguages.forEach(lang => allLanguages.add(lang.name))
	})

	return (
		<div className="space-y-6">
			{Array.from(allLanguages).map((language) => (
				<div key={language} className="card">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						{language} Usage Comparison
					</h3>

					<div className="space-y-3">
						{data.map((user) => {
							const langData = user.topLanguages.find(lang => lang.name === language)
							const percentage = langData?.percentage || 0
							const color = langData?.color || '#6b7280'

							return (
								<div key={user.username} className="flex items-center space-x-4">
									<div className="w-12 h-12 rounded-full overflow-hidden">
										<img
											src={user.avatar}
											alt={user.name}
											className="w-full h-full object-cover"
										/>
									</div>

									<div className="flex-1">
										<div className="flex items-center justify-between mb-1">
											<span className="text-sm font-medium text-gray-900 dark:text-white">
												{user.name}
											</span>
											<span className="text-sm font-bold text-gray-900 dark:text-white">
												{percentage}%
											</span>
										</div>

										<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
											<div
												className="h-2 rounded-full transition-all duration-500"
												style={{
													width: `${percentage}%`,
													backgroundColor: color
												}}
											/>
										</div>
									</div>
								</div>
							)
						})}
					</div>
				</div>
			))}
		</div>
	)
}

// Activity View
function ActivityView({ data }: { data: UserComparison[] }) {
	return (
		<div className="space-y-6">
			<div className="card">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
					Monthly Contribution Comparison
				</h3>

				<div className="overflow-x-auto">
					<div className="min-w-max">
						<div className="grid grid-cols-12 gap-4 mb-4">
							{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
								<div key={month} className="text-center text-sm font-medium text-gray-600 dark:text-gray-400">
									{month}
								</div>
							))}
						</div>

						{data.map((user) => (
							<div key={user.username} className="grid grid-cols-12 gap-4 mb-4">
								<div className="flex items-center space-x-3">
									<img
										src={user.avatar}
										alt={user.name}
										className="w-8 h-8 rounded-full"
									/>
									<span className="text-sm font-medium text-gray-900 dark:text-white min-w-0 truncate">
										{user.name}
									</span>
								</div>

								{user.monthlyContributions.map((month, index) => (
									<div key={index} className="text-center">
										<div
											className="w-8 h-6 mx-auto rounded transition-all duration-300 hover:scale-110"
											style={{
												backgroundColor: `hsl(${200 + (month.count * 2)}, 70%, ${50 + (month.count * 0.5)}%)`
											}}
											title={`${month.month}: ${month.count} contributions`}
										/>
									</div>
								))}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

// Scores View
function ScoresView({ data }: { data: UserComparison[] }) {
	const scoreTypes = [
		{ key: 'activityScore', label: 'Activity Score', description: 'Based on commit frequency and consistency', color: 'from-blue-500 to-blue-600' },
		{ key: 'influenceScore', label: 'Influence Score', description: 'Based on stars, forks, and followers', color: 'from-green-500 to-green-600' },
		{ key: 'consistencyScore', label: 'Consistency Score', description: 'Based on regular contribution patterns', color: 'from-purple-500 to-purple-600' }
	]

	return (
		<div className="space-y-6">
			{scoreTypes.map((scoreType) => (
				<div key={scoreType.key} className="card">
					<div className="mb-4">
						<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
							{scoreType.label}
						</h3>
						<p className="text-sm text-gray-600 dark:text-gray-400">
							{scoreType.description}
						</p>
					</div>

					<div className="space-y-4">
						{data.map((user, index) => {
							const score = user[scoreType.key as keyof UserComparison] as number
							const isTop = score === Math.max(...data.map(u => u[scoreType.key as keyof UserComparison] as number))

							return (
								<motion.div
									key={user.username}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: index * 0.1 }}
									className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
								>
									<div className="flex items-center space-x-3 flex-1">
										<div className="w-10 h-10 rounded-full overflow-hidden">
											<img
												src={user.avatar}
												alt={user.name}
												className="w-full h-full object-cover"
											/>
										</div>

										<div>
											<h4 className="font-medium text-gray-900 dark:text-white">
												{user.name}
											</h4>
											<p className="text-sm text-gray-600 dark:text-gray-400">
												@{user.username}
											</p>
										</div>
									</div>

									<div className="flex items-center space-x-4">
										<div className="text-right">
											<div className="text-2xl font-bold text-gray-900 dark:text-white">
												{score}
											</div>
											<div className="text-sm text-gray-600 dark:text-gray-400">
												points
											</div>
										</div>

										<div className="w-24 h-24 relative">
											<svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
												<circle
													cx="50"
													cy="50"
													r="40"
													stroke="currentColor"
													strokeWidth="8"
													fill="transparent"
													className="text-gray-200 dark:text-gray-700"
												/>
												<circle
													cx="50"
													cy="50"
													r="40"
													stroke="currentColor"
													strokeWidth="8"
													fill="transparent"
													strokeDasharray={`${2 * Math.PI * 40}`}
													strokeDashoffset={`${2 * Math.PI * 40 * (1 - score / 100)}`}
													className={`text-transparent bg-gradient-to-r ${scoreType.color} bg-clip-text`}
													strokeLinecap="round"
												/>
											</svg>

											<div className="absolute inset-0 flex items-center justify-center">
												<span className="text-lg font-bold text-gray-900 dark:text-white">
													{score}%
												</span>
											</div>
										</div>

										{isTop && (
											<div className="flex items-center space-x-1">
												<Award className="w-6 h-6 text-yellow-500" />
												<span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
													Best
												</span>
											</div>
										)}
									</div>
								</motion.div>
							)
						})}
					</div>
				</div>
			))}
		</div>
	)
}
