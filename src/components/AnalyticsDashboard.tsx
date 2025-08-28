'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
	BarChart3,
	TrendingUp,
	Calendar,
	Code,
	Star,
	GitBranch,
	Users,
	Activity,
	Download,
	Eye,
	Heart,
	Zap
} from 'lucide-react'

interface AnalyticsData {
	username: string
	totalRepos: number
	totalStars: number
	totalForks: number
	totalCommits: number
	followers: number
	following: number
	accountAge: number
	languages: Array<{ name: string; percentage: number; color: string }>
	monthlyContributions: Array<{ month: string; count: number }>
	topRepos: Array<{ name: string; stars: number; forks: number; language: string }>
	activityHeatmap: Array<Array<{ date: string; count: number; level: number }>>
}

interface AnalyticsDashboardProps {
	username: string
	theme: string
}

export default function AnalyticsDashboard({ username, theme }: AnalyticsDashboardProps) {
	const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
	const [loading, setLoading] = useState(true)
	const [activeTab, setActiveTab] = useState('overview')

	useEffect(() => {
		if (username) {
			fetchAnalyticsData(username)
		}
	}, [username])

	const fetchAnalyticsData = async (username: string) => {
		try {
			setLoading(true)
			// Simulate API call - replace with actual API endpoints
			const mockData: AnalyticsData = {
				username,
				totalRepos: 45,
				totalStars: 1234,
				totalForks: 567,
				totalCommits: 8901,
				followers: 234,
				following: 123,
				accountAge: 3,
				languages: [
					{ name: 'TypeScript', percentage: 35, color: '#2b7489' },
					{ name: 'JavaScript', percentage: 25, color: '#f1e05a' },
					{ name: 'Python', percentage: 20, color: '#3572A5' },
					{ name: 'Go', percentage: 15, color: '#00ADD8' },
					{ name: 'Rust', percentage: 5, color: '#dea584' }
				],
				monthlyContributions: [
					{ month: 'Jan', count: 45 },
					{ month: 'Feb', count: 52 },
					{ month: 'Mar', count: 38 },
					{ month: 'Apr', count: 67 },
					{ month: 'May', count: 89 },
					{ month: 'Jun', count: 76 },
					{ month: 'Jul', count: 94 },
					{ month: 'Aug', count: 81 },
					{ month: 'Sep', count: 73 },
					{ month: 'Oct', count: 88 },
					{ month: 'Nov', count: 95 },
					{ month: 'Dec', count: 102 }
				],
				topRepos: [
					{ name: 'awesome-project', stars: 456, forks: 89, language: 'TypeScript' },
					{ name: 'utility-library', stars: 234, forks: 45, language: 'JavaScript' },
					{ name: 'api-server', stars: 189, forks: 34, language: 'Go' },
					{ name: 'data-processor', stars: 156, forks: 23, language: 'Python' },
					{ name: 'cli-tool', stars: 123, forks: 18, language: 'Rust' }
				],
				activityHeatmap: generateMockHeatmap()
			}

			setAnalyticsData(mockData)
		} catch (error) {
			console.error('Error fetching analytics:', error)
		} finally {
			setLoading(false)
		}
	}

	const generateMockHeatmap = () => {
		const heatmap = []
		for (let week = 0; week < 52; week++) {
			const weekData = []
			for (let day = 0; day < 7; day++) {
				const count = Math.floor(Math.random() * 10)
				const level = count === 0 ? 0 : Math.min(Math.floor(count / 2) + 1, 4)
				weekData.push({
					date: `2024-W${week}-D${day}`,
					count,
					level
				})
			}
			heatmap.push(weekData)
		}
		return heatmap
	}

	if (loading) {
		return (
			<div className="card">
				<div className="flex items-center justify-center h-64">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
				</div>
			</div>
		)
	}

	if (!analyticsData) {
		return null
	}

	const tabs = [
		{ id: 'overview', name: 'Overview', icon: BarChart3 },
		{ id: 'contributions', name: 'Contributions', icon: Calendar },
		{ id: 'languages', name: 'Languages', icon: Code },
		{ id: 'repositories', name: 'Repositories', icon: GitBranch },
		{ id: 'activity', name: 'Activity', icon: Activity }
	]

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="card">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-2xl font-bold text-gray-900 dark:text-white">
							Analytics Dashboard
						</h2>
						<p className="text-gray-600 dark:text-gray-400">
							Comprehensive insights for @{analyticsData.username}
						</p>
					</div>
					<div className="flex space-x-2">
						<button className="btn-secondary flex items-center space-x-2">
							<Download className="w-4 h-4" />
							<span>Export</span>
						</button>
						<button className="btn-secondary flex items-center space-x-2">
							<Eye className="w-4 h-4" />
							<span>Share</span>
						</button>
					</div>
				</div>

				{/* Key Metrics */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
					<MetricCard
						title="Total Repos"
						value={analyticsData.totalRepos}
						icon={GitBranch}
						trend="+12%"
						trendUp={true}
					/>
					<MetricCard
						title="Total Stars"
						value={analyticsData.totalStars}
						icon={Star}
						trend="+8%"
						trendUp={true}
					/>
					<MetricCard
						title="Total Forks"
						value={analyticsData.totalForks}
						icon={GitBranch}
						trend="+15%"
						trendUp={true}
					/>
					<MetricCard
						title="Followers"
						value={analyticsData.followers}
						icon={Users}
						trend="+5%"
						trendUp={true}
					/>
				</div>
			</div>

			{/* Tabs */}
			<div className="card">
				<div className="border-b border-gray-200 dark:border-gray-700">
					<nav className="flex space-x-8">
						{tabs.map((tab) => {
							const Icon = tab.icon
							return (
								<button
									key={tab.id}
									onClick={() => setActiveTab(tab.id)}
									className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id
										? 'border-primary-500 text-primary-600 dark:text-primary-400'
										: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
										}`}
								>
									<Icon className="w-4 h-4" />
									<span>{tab.name}</span>
								</button>
							)
						})}
					</nav>
				</div>

				{/* Tab Content */}
				<div className="py-6">
					{activeTab === 'overview' && <OverviewTab data={analyticsData} />}
					{activeTab === 'contributions' && <ContributionsTab data={analyticsData} />}
					{activeTab === 'languages' && <LanguagesTab data={analyticsData} />}
					{activeTab === 'repositories' && <RepositoriesTab data={analyticsData} />}
					{activeTab === 'activity' && <ActivityTab data={analyticsData} />}
				</div>
			</div>
		</div>
	)
}

// Metric Card Component
function MetricCard({ title, value, icon: Icon, trend, trendUp }: {
	title: string
	value: number
	icon: any
	trend: string
	trendUp: boolean
}) {
	return (
		<motion.div
			whileHover={{ scale: 1.02 }}
			className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"
		>
			<div className="flex items-center justify-between">
				<div>
					<p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
					<p className="text-2xl font-bold text-gray-900 dark:text-white">
						{value.toLocaleString()}
					</p>
				</div>
				<div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
					<Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
				</div>
			</div>
			<div className="mt-2 flex items-center space-x-1">
				<TrendingUp className={`w-4 h-4 ${trendUp ? 'text-green-500' : 'text-red-500'}`} />
				<span className={`text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
					{trend}
				</span>
			</div>
		</motion.div>
	)
}

// Overview Tab
function OverviewTab({ data }: { data: AnalyticsData }) {
	return (
		<div className="space-y-6">
			<div className="grid md:grid-cols-2 gap-6">
				{/* Account Summary */}
				<div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Account Summary
					</h3>
					<div className="space-y-3">
						<div className="flex justify-between">
							<span className="text-gray-600 dark:text-gray-400">Account Age</span>
							<span className="font-medium text-gray-900 dark:text-white">{data.accountAge} years</span>
						</div>
						<div className="flex justify-between">
							<span className="text-gray-600 dark:text-gray-400">Total Commits</span>
							<span className="font-medium text-gray-900 dark:text-white">{data.totalCommits.toLocaleString()}</span>
						</div>
						<div className="flex justify-between">
							<span className="text-gray-600 dark:text-gray-400">Following</span>
							<span className="font-medium text-gray-900 dark:text-white">{data.following}</span>
						</div>
					</div>
				</div>

				{/* Quick Stats */}
				<div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Quick Stats
					</h3>
					<div className="space-y-3">
						<div className="flex items-center space-x-2">
							<Zap className="w-4 h-4 text-green-600" />
							<span className="text-sm text-gray-600 dark:text-gray-400">Most Active Month</span>
						</div>
						<div className="text-2xl font-bold text-gray-900 dark:text-white">December</div>
						<div className="text-sm text-gray-600 dark:text-gray-400">102 contributions</div>
					</div>
				</div>
			</div>
		</div>
	)
}

// Contributions Tab
function ContributionsTab({ data }: { data: AnalyticsData }) {
	return (
		<div className="space-y-6">
			<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
				Monthly Contribution Trends
			</h3>
			<div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
				<div className="flex items-end justify-between h-32">
					{data.monthlyContributions.map((month, index) => (
						<div key={month.month} className="flex flex-col items-center space-y-2">
							<div
								className="w-8 bg-primary-500 rounded-t transition-all duration-300 hover:bg-primary-600"
								style={{ height: `${(month.count / 102) * 100}%` }}
							/>
							<span className="text-xs text-gray-600 dark:text-gray-400">{month.month}</span>
							<span className="text-xs font-medium text-gray-900 dark:text-white">{month.count}</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

// Languages Tab
function LanguagesTab({ data }: { data: AnalyticsData }) {
	return (
		<div className="space-y-6">
			<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
				Programming Language Distribution
			</h3>
			<div className="space-y-4">
				{data.languages.map((lang, index) => (
					<div key={lang.name} className="flex items-center space-x-4">
						<div className="w-4 h-4 rounded" style={{ backgroundColor: lang.color }} />
						<span className="flex-1 text-sm font-medium text-gray-900 dark:text-white">
							{lang.name}
						</span>
						<div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
							<div
								className="h-2 rounded-full transition-all duration-500"
								style={{
									width: `${lang.percentage}%`,
									backgroundColor: lang.color
								}}
							/>
						</div>
						<span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-12 text-right">
							{lang.percentage}%
						</span>
					</div>
				))}
			</div>
		</div>
	)
}

// Repositories Tab
function RepositoriesTab({ data }: { data: AnalyticsData }) {
	return (
		<div className="space-y-6">
			{/* Top Repositories */}
			<div className="card">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
					Top Repositories
				</h3>
				<div className="space-y-4">
					{data.topRepos.map((repo, index) => (
						<div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
							<div className="flex-1">
								<h4 className="font-medium text-gray-900 dark:text-white">{repo.name}</h4>
								<p className="text-sm text-gray-600 dark:text-gray-400">Repository description</p>
								<div className="flex items-center space-x-4 mt-2">
									<span className="text-xs text-gray-500 dark:text-gray-400">
										{repo.language || 'Unknown'}
									</span>
									<span className="text-xs text-gray-500 dark:text-gray-400">
										Original
									</span>
								</div>
							</div>
							<div className="flex items-center space-x-4 text-sm">
								<div className="flex items-center space-x-1">
									<Star className="w-4 h-4 text-yellow-500" />
									<span className="text-gray-900 dark:text-white">{repo.stars}</span>
								</div>
								<div className="flex items-center space-x-1">
									<GitBranch className="w-4 h-4 text-blue-500" />
									<span className="text-gray-900 dark:text-white">{repo.forks}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

// Activity Tab
function ActivityTab({ data }: { data: AnalyticsData }) {
	// Flatten the heatmap data for display
	const flattenedActivity = data.activityHeatmap.flat().slice(-20).reverse()

	return (
		<div className="space-y-6">
			{/* Recent Activity */}
			<div className="card">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
					Recent Activity
				</h3>
				<div className="space-y-4">
					{flattenedActivity.map((contrib, index) => (
						<div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
							<div className={`w-3 h-3 rounded-full ${contrib.level === 0 ? 'bg-gray-200 dark:bg-gray-700' :
								contrib.level === 1 ? 'bg-green-300 dark:bg-green-700' :
									contrib.level === 2 ? 'bg-green-500 dark:bg-green-500' :
										contrib.level === 3 ? 'bg-green-700 dark:bg-green-300' :
											'bg-green-900 dark:bg-green-100'
								}`} />
							<span className="text-sm text-gray-600 dark:text-gray-400">
								{contrib.date}
							</span>
							<span className="text-sm font-medium text-gray-900 dark:text-white">
								{contrib.count} contribution{contrib.count !== 1 ? 's' : ''}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
