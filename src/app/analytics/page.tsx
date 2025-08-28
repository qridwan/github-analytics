'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import AnalyticsNavigation from '@/components/AnalyticsNavigation'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import ComparisonAnalytics from '@/components/ComparisonAnalytics'
import InsightsRecommendations from '@/components/InsightsRecommendations'
import StatPreview from '@/components/StatPreview'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useGitHubData } from '@/hooks/useGitHubData'
import {
	BarChart3,
	TrendingUp,
	Users,
	Lightbulb,
	Settings,
	Download,
	Share2,
	RefreshCw,
	Calendar,
	Clock
} from 'lucide-react'

interface AnalyticsPageProps {
	searchParams: { username?: string }
}

export default function AnalyticsPage({ searchParams }: AnalyticsPageProps) {
	const { data: session } = useSession()
	const { analytics, loading, error, refreshAnalytics } = useGitHubData()
	const [username, setUsername] = useState(session?.username || searchParams.username || '')
	const [activeSection, setActiveSection] = useState('overview')
	const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
	const [searchQuery, setSearchQuery] = useState('')
	const [selectedFilters, setSelectedFilters] = useState<string[]>([])
	const [comparisonUsers, setComparisonUsers] = useState<string[]>([])
	const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

	useEffect(() => {
		if (session?.username) {
			setUsername(session.username)
		} else if (searchParams.username) {
			setUsername(searchParams.username)
		}
	}, [session?.username, searchParams.username])

	const handleRefresh = () => {
		setLastUpdated(new Date())
		if (analytics) {
			refreshAnalytics()
		}
	}

	const handleAddComparisonUser = (newUsername: string) => {
		if (newUsername && !comparisonUsers.includes(newUsername)) {
			setComparisonUsers([...comparisonUsers, newUsername])
		}
	}

	const handleRemoveComparisonUser = (usernameToRemove: string) => {
		setComparisonUsers(comparisonUsers.filter(u => u !== usernameToRemove))
	}

	const renderSection = () => {
		switch (activeSection) {
			case 'overview':
				return (
					<div className="space-y-6">
						{/* Quick Stats Overview */}
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
							<QuickStatCard
								title="Total Repositories"
								value={analytics?.stats.totalRepos.toString() || '0'}
								change="+12%"
								changeType="positive"
								icon={BarChart3}
								description="Public repositories"
							/>
							<QuickStatCard
								title="Total Stars"
								value={analytics?.stats.totalStars.toLocaleString() || '0'}
								change="+8%"
								changeType="positive"
								icon={TrendingUp}
								description="Repository stars"
							/>
							<QuickStatCard
								title="Total Forks"
								value={analytics?.stats.totalForks.toLocaleString() || '0'}
								change="+15%"
								changeType="positive"
								icon={Users}
								description="Repository forks"
							/>
							<QuickStatCard
								title="Contributions"
								value={analytics?.stats.totalCommits.toLocaleString() || '0'}
								change="+23%"
								changeType="positive"
								icon={Calendar}
								description="This year"
							/>
						</div>

						{/* Recent Activity */}
						<div className="card">
							<div className="flex items-center justify-between mb-6">
								<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
									Recent Activity
								</h3>
								<button className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
									View all
								</button>
							</div>
							<div className="space-y-4">
								{analytics?.contributions.slice(-5).reverse().map((contrib, index) => (
									<div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
										<div className={`w-3 h-3 rounded-full ${contrib.level === 0 ? 'bg-gray-200 dark:bg-gray-700' :
												contrib.level === 1 ? 'bg-green-300 dark:bg-green-700' :
													contrib.level === 2 ? 'bg-green-500 dark:bg-green-500' :
														contrib.level === 3 ? 'bg-green-700 dark:bg-green-300' :
															'bg-green-900 dark:bg-green-100'
											}`} />
										<span className="text-sm text-gray-600 dark:text-gray-400">
											{new Date(contrib.date).toLocaleDateString()}
										</span>
										<span className="text-sm font-medium text-gray-900 dark:text-white">
											{contrib.count} contribution{contrib.count !== 1 ? 's' : ''}
										</span>
									</div>
								))}
							</div>
						</div>

						{/* Quick Actions */}
						<div className="card">
							<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
								Quick Actions
							</h3>
							<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
								<QuickActionButton
									icon={Download}
									label="Export Data"
									onClick={() => { }}
								/>
								<QuickActionButton
									icon={Share2}
									label="Share Profile"
									onClick={() => { }}
								/>
								<QuickActionButton
									icon={RefreshCw}
									label="Refresh"
									onClick={handleRefresh}
								/>
								<QuickActionButton
									icon={Settings}
									label="Settings"
									onClick={() => { }}
								/>
							</div>
						</div>
					</div>
				)
			case 'analytics':
				return <AnalyticsDashboard username={username} theme="default" />
			case 'comparison':
				return (
					<ComparisonAnalytics
						usernames={[username, ...comparisonUsers]}
						theme="default"
					/>
				)
			case 'insights':
				return (
					<InsightsRecommendations
						username={username}
						theme="default"
						analyticsData={analytics}
					/>
				)
			default:
				return <AnalyticsDashboard username={username} theme="default" />
		}
	}

	return (
		<ProtectedRoute>
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900">
				<div className="container mx-auto px-4 py-8">
					{/* Navigation */}
					<AnalyticsNavigation
						activeSection={activeSection}
						onSectionChange={setActiveSection}
						username={username}
						viewMode={viewMode}
						onViewModeChange={setViewMode}
						searchQuery={searchQuery}
						onSearchChange={setSearchQuery}
						selectedFilters={selectedFilters}
						onFilterChange={setSelectedFilters}
					/>
					{/* Last Updated Info */}
					<div className="flex items-center justify-between mb-6">
						<div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
							<RefreshCw className="w-4 h-4" />
							<span>Last updated: {lastUpdated.toLocaleString()}</span>
						</div>
						<div className="flex items-center space-x-2">
							<button
								onClick={handleRefresh}
								className="btn-secondary flex items-center space-x-2"
								disabled={loading}
							>
								<RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
								<span>Refresh</span>
							</button>
						</div>
					</div>
					{/* Content */}
					<AnimatePresence mode="wait">
						<motion.div
							key={activeSection}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -20 }}
							transition={{ duration: 0.2 }}
						>
							{renderSection()}
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
		</ProtectedRoute>
	)
}

// Quick Stat Card Component
function QuickStatCard({ title, value, change, changeType, icon: Icon, description }: {
	title: string
	value: string
	change: string
	changeType: 'positive' | 'negative' | 'neutral'
	icon: any
	description: string
}) {
	return (
		<motion.div
			whileHover={{ scale: 1.02 }}
			className="card hover:shadow-lg transition-all duration-200"
		>
			<div className="flex items-center justify-between">
				<div>
					<p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
					<p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
					<p className="text-xs text-gray-500 dark:text-gray-500">{description}</p>
				</div>
				<div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
					<Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
				</div>
			</div>

			<div className="mt-4 flex items-center space-x-1">
				<span className={`text-sm font-medium ${changeType === 'positive' ? 'text-green-600 dark:text-green-400' :
					changeType === 'negative' ? 'text-red-600 dark:text-red-400' :
						'text-gray-600 dark:text-gray-400'
					}`}>
					{change}
				</span>
				<span className="text-sm text-gray-500 dark:text-gray-500">from last month</span>
			</div>
		</motion.div>
	)
}

// Quick Action Button Component
function QuickActionButton({ icon: Icon, label, onClick }: {
	icon: any
	label: string
	onClick: () => void
}) {
	return (
		<motion.button
			whileHover={{ scale: 1.05 }}
			whileTap={{ scale: 0.95 }}
			onClick={onClick}
			className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
		>
			<div className="flex flex-col items-center text-center space-y-3">
				<div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
					<Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
				</div>
				<div>
					<h4 className="font-medium text-gray-900 dark:text-white">{label}</h4>
				</div>
			</div>
		</motion.button>
	)
}
