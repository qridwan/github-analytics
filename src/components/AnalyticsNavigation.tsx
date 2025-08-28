'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
	BarChart3,
	TrendingUp,
	Users,
	Lightbulb,
	Settings,
	Home,
	ChevronRight,
	Search,
	Filter,
	Grid3X3,
	List
} from 'lucide-react'

interface AnalyticsNavigationProps {
	activeSection: string
	onSectionChange: (section: string) => void
	username: string
	viewMode: 'grid' | 'list'
	onViewModeChange: (mode: 'grid' | 'list') => void
	searchQuery: string
	onSearchChange: (query: string) => void
	selectedFilters: string[]
	onFilterChange: (filters: string[]) => void
}

export default function AnalyticsNavigation({
	activeSection,
	onSectionChange,
	username,
	viewMode,
	onViewModeChange,
	searchQuery,
	onSearchChange,
	selectedFilters,
	onFilterChange
}: AnalyticsNavigationProps) {
	const [showFilters, setShowFilters] = useState(false)

	const sections = [
		{ id: 'overview', name: 'Overview', icon: BarChart3, description: 'General statistics and metrics' },
		{ id: 'analytics', name: 'Analytics', icon: TrendingUp, description: 'Detailed analytics dashboard' },
		{ id: 'comparison', name: 'Comparison', icon: Users, description: 'Compare multiple users' },
		{ id: 'insights', name: 'Insights', icon: Lightbulb, description: 'AI-powered insights and recommendations' },
		{ id: 'settings', name: 'Settings', icon: Settings, description: 'Configure your analytics preferences' }
	]

	const availableFilters = [
		{ id: 'repositories', label: 'Repositories', count: 45 },
		{ id: 'languages', label: 'Languages', count: 8 },
		{ id: 'contributions', label: 'Contributions', count: 1234 },
		{ id: 'activity', label: 'Activity', count: 365 },
		{ id: 'social', label: 'Social', count: 234 }
	]

	const breadcrumbs = [
		{ name: 'Home', href: '/', icon: Home },
		{ name: 'Analytics', href: '#', icon: BarChart3 },
		{ name: username, href: `#${username}`, icon: null }
	]

	return (
		<div className="space-y-6">
			{/* Breadcrumbs */}
			<nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
				{breadcrumbs.map((crumb, index) => (
					<div key={crumb.name} className="flex items-center space-x-2">
						{index > 0 && <ChevronRight className="w-4 h-4" />}
						<a
							href={crumb.href}
							className="flex items-center space-x-1 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
						>
							{crumb.icon && <crumb.icon className="w-4 h-4" />}
							<span>{crumb.name}</span>
						</a>
					</div>
				))}
			</nav>

			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">
						Analytics Dashboard
					</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">
						Comprehensive insights and analytics for @{username}
					</p>
				</div>

				<div className="flex items-center space-x-3">
					{/* View Mode Toggle */}
					<div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
						<button
							onClick={() => onViewModeChange('grid')}
							className={`p-2 rounded-md transition-colors ${viewMode === 'grid'
									? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
									: 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
								}`}
						>
							<Grid3X3 className="w-4 h-4" />
						</button>
						<button
							onClick={() => onViewModeChange('list')}
							className={`p-2 rounded-md transition-colors ${viewMode === 'list'
									? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
									: 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
								}`}
						>
							<List className="w-4 h-4" />
						</button>
					</div>

					{/* Filter Toggle */}
					<button
						onClick={() => setShowFilters(!showFilters)}
						className={`p-2 rounded-lg transition-colors ${showFilters
								? 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
								: 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
							}`}
					>
						<Filter className="w-4 h-4" />
					</button>
				</div>
			</div>

			{/* Search and Filters */}
			<div className="space-y-4">
				{/* Search Bar */}
				<div className="relative">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
					<input
						type="text"
						placeholder="Search analytics, metrics, or insights..."
						value={searchQuery}
						onChange={(e) => onSearchChange(e.target.value)}
						className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
					/>
				</div>

				{/* Filters */}
				{showFilters && (
					<motion.div
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: 'auto' }}
						exit={{ opacity: 0, height: 0 }}
						className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"
					>
						<div className="flex items-center justify-between mb-3">
							<h3 className="text-sm font-medium text-gray-900 dark:text-white">Filters</h3>
							<button
								onClick={() => onFilterChange([])}
								className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
							>
								Clear all
							</button>
						</div>

						<div className="flex flex-wrap gap-2">
							{availableFilters.map((filter) => (
								<button
									key={filter.id}
									onClick={() => {
										const newFilters = selectedFilters.includes(filter.id)
											? selectedFilters.filter(f => f !== filter.id)
											: [...selectedFilters, filter.id]
										onFilterChange(newFilters)
									}}
									className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${selectedFilters.includes(filter.id)
											? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800'
											: 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
										}`}
								>
									{filter.label}
									<span className="ml-2 text-xs bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
										{filter.count}
									</span>
								</button>
							))}
						</div>
					</motion.div>
				)}
			</div>

			{/* Navigation Tabs */}
			<div className="border-b border-gray-200 dark:border-gray-700">
				<nav className="flex space-x-8">
					{sections.map((section) => {
						const Icon = section.icon
						const isActive = activeSection === section.id

						return (
							<button
								key={section.id}
								onClick={() => onSectionChange(section.id)}
								className={`group flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 ${isActive
										? 'border-primary-500 text-primary-600 dark:text-primary-400'
										: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
									}`}
							>
								<Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-400'
									}`} />
								<span>{section.name}</span>

								{/* Tooltip */}
								<div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
									{section.description}
									<div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900 dark:border-t-gray-700"></div>
								</div>
							</button>
						)
					})}
				</nav>
			</div>

			{/* Active Section Info */}
			<div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-lg p-4 border border-primary-100 dark:border-primary-800">
				<div className="flex items-center space-x-3">
					{(() => {
						const activeSectionData = sections.find(s => s.id === activeSection)
						if (!activeSectionData) return null
						const Icon = activeSectionData.icon
						return (
							<>
								<div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
									<Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
								</div>
								<div>
									<h3 className="font-medium text-gray-900 dark:text-white">
										{activeSectionData.name}
									</h3>
									<p className="text-sm text-gray-600 dark:text-gray-400">
										{activeSectionData.description}
									</p>
								</div>
							</>
						)
					})()}
				</div>
			</div>
		</div>
	)
}
