'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
	Lightbulb,
	TrendingUp,
	Target,
	Award,
	Zap,
	Clock,
	Users,
	GitBranch,
	Star,
	Code,
	Calendar,
	CheckCircle,
	AlertCircle,
	Info,
	ArrowRight,
	ExternalLink,
	Download,
	Share2
} from 'lucide-react'

interface Insight {
	id: string
	type: 'positive' | 'warning' | 'info' | 'achievement'
	title: string
	description: string
	impact: 'high' | 'medium' | 'low'
	category: 'activity' | 'influence' | 'consistency' | 'growth' | 'community'
	data?: any
	recommendations: string[]
	actionItems: string[]
}

interface Recommendation {
	id: string
	title: string
	description: string
	difficulty: 'easy' | 'medium' | 'hard'
	estimatedTime: string
	impact: 'high' | 'medium' | 'low'
	category: string
	steps: string[]
	resources: Array<{ title: string; url: string; type: 'article' | 'video' | 'tool' }>
}

interface InsightsRecommendationsProps {
	username: string
	theme: string
	analyticsData?: any
}

export default function InsightsRecommendations({ username, theme, analyticsData }: InsightsRecommendationsProps) {
	const [insights, setInsights] = useState<Insight[]>([])
	const [recommendations, setRecommendations] = useState<Recommendation[]>([])
	const [loading, setLoading] = useState(true)
	const [activeTab, setActiveTab] = useState('insights')
	const [selectedCategory, setSelectedCategory] = useState<string>('all')

	useEffect(() => {
		if (username) {
			generateInsightsAndRecommendations(username)
		}
	}, [username])

	const generateInsightsAndRecommendations = async (username: string) => {
		try {
			setLoading(true)

			// Generate mock insights based on username
			const mockInsights: Insight[] = [
				{
					id: '1',
					type: 'achievement',
					title: 'Consistent Contribution Streak',
					description: 'You\'ve maintained a 15-day contribution streak, showing excellent consistency in your development routine.',
					impact: 'high',
					category: 'consistency',
					recommendations: [
						'Maintain this momentum by setting daily coding goals',
						'Use GitHub\'s contribution graph to track progress',
						'Consider automating some development tasks'
					],
					actionItems: [
						'Set a daily commit goal',
						'Create a coding schedule',
						'Use productivity tools like GitHub CLI'
					]
				},
				{
					id: '2',
					type: 'positive',
					title: 'Strong TypeScript Usage',
					description: 'TypeScript represents 40% of your codebase, indicating good adoption of modern development practices.',
					impact: 'medium',
					category: 'growth',
					recommendations: [
						'Continue expanding TypeScript usage to other projects',
						'Share your TypeScript knowledge with the community',
						'Consider contributing to TypeScript-related open source projects'
					],
					actionItems: [
						'Convert more JavaScript projects to TypeScript',
						'Write TypeScript tutorials or blog posts',
						'Join TypeScript community discussions'
					]
				},
				{
					id: '3',
					type: 'warning',
					title: 'Limited Open Source Contributions',
					description: 'While you have good personal projects, consider contributing more to external open source projects to expand your network.',
					impact: 'medium',
					category: 'community',
					recommendations: [
						'Find projects that align with your interests',
						'Start with small contributions like documentation',
						'Engage with project maintainers and communities'
					],
					actionItems: [
						'Browse GitHub topics in your areas of interest',
						'Look for "good first issue" labels',
						'Join open source communities on Discord or Slack'
					]
				},
				{
					id: '4',
					type: 'info',
					title: 'Repository Diversity',
					description: 'Your repositories span multiple domains including web development, CLI tools, and utilities, showing good versatility.',
					impact: 'low',
					category: 'growth',
					recommendations: [
						'Document your projects better to attract contributors',
						'Create project showcases or demos',
						'Consider monetizing some of your utility tools'
					],
					actionItems: [
						'Improve README files with better documentation',
						'Create live demos for web projects',
						'Add comprehensive setup instructions'
					]
				}
			]

			const mockRecommendations: Recommendation[] = [
				{
					id: '1',
					title: 'Optimize GitHub Profile',
					description: 'Enhance your GitHub profile to make it more attractive to potential employers and collaborators.',
					difficulty: 'easy',
					estimatedTime: '2-3 hours',
					impact: 'high',
					category: 'visibility',
					steps: [
						'Update your bio with relevant keywords',
						'Pin your best repositories',
						'Add a professional profile picture',
						'Create a custom README profile',
						'Add links to your portfolio and social media'
					],
					resources: [
						{ title: 'GitHub Profile README Guide', url: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme', type: 'article' },
						{ title: 'Profile README Generator', url: 'https://rahuldkjain.github.io/gh-profile-readme-generator/', type: 'tool' }
					]
				},
				{
					id: '2',
					title: 'Build a Personal Brand',
					description: 'Establish yourself as a thought leader in your areas of expertise through content creation and community engagement.',
					difficulty: 'medium',
					estimatedTime: '5-10 hours/week',
					impact: 'high',
					category: 'influence',
					steps: [
						'Start a technical blog or newsletter',
						'Create tutorial videos or courses',
						'Speak at local meetups or conferences',
						'Engage actively on Twitter and LinkedIn',
						'Host workshops or coding sessions'
					],
					resources: [
						{ title: 'Technical Writing Guide', url: 'https://developers.google.com/tech-writing', type: 'article' },
						{ title: 'Dev.to Platform', url: 'https://dev.to/', type: 'tool' },
						{ title: 'Hashnode Blogging', url: 'https://hashnode.com/', type: 'tool' }
					]
				},
				{
					id: '3',
					title: 'Improve Code Quality',
					description: 'Implement better coding practices and tools to improve the quality and maintainability of your projects.',
					difficulty: 'medium',
					estimatedTime: '8-12 hours',
					impact: 'medium',
					category: 'growth',
					steps: [
						'Set up automated testing with Jest or Vitest',
						'Implement ESLint and Prettier for code formatting',
						'Add TypeScript to JavaScript projects',
						'Set up CI/CD pipelines with GitHub Actions',
						'Implement code coverage reporting'
					],
					resources: [
						{ title: 'Jest Testing Framework', url: 'https://jestjs.io/', type: 'tool' },
						{ title: 'ESLint Configuration', url: 'https://eslint.org/docs/user-guide/configuring', type: 'article' },
						{ title: 'GitHub Actions Guide', url: 'https://docs.github.com/en/actions', type: 'article' }
					]
				},
				{
					id: '4',
					title: 'Expand Network',
					description: 'Build meaningful connections with other developers and industry professionals to expand your opportunities.',
					difficulty: 'easy',
					estimatedTime: '3-5 hours/week',
					impact: 'medium',
					category: 'community',
					steps: [
						'Join relevant Discord servers and Slack communities',
						'Participate in open source discussions',
						'Attend virtual or local tech meetups',
						'Connect with developers on LinkedIn',
						'Contribute to open source projects'
					],
					resources: [
						{ title: 'Discord Developer Communities', url: 'https://discord.com/developers', type: 'tool' },
						{ title: 'Meetup Platform', url: 'https://www.meetup.com/', type: 'tool' },
						{ title: 'Open Source Guide', url: 'https://opensource.guide/', type: 'article' }
					]
				}
			]

			setInsights(mockInsights)
			setRecommendations(mockRecommendations)
		} catch (error) {
			console.error('Error generating insights:', error)
		} finally {
			setLoading(false)
		}
	}

	const getInsightIcon = (type: string) => {
		switch (type) {
			case 'positive':
				return <CheckCircle className="w-6 h-6 text-green-500" />
			case 'warning':
				return <AlertCircle className="w-6 h-6 text-yellow-500" />
			case 'info':
				return <Info className="w-6 h-6 text-blue-500" />
			case 'achievement':
				return <Award className="w-6 h-6 text-purple-500" />
			default:
				return <Info className="w-6 h-6 text-gray-500" />
		}
	}

	const getImpactColor = (impact: string) => {
		switch (impact) {
			case 'high':
				return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20'
			case 'medium':
				return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20'
			case 'low':
				return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20'
			default:
				return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20'
		}
	}

	const getDifficultyColor = (difficulty: string) => {
		switch (difficulty) {
			case 'easy':
				return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20'
			case 'medium':
				return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20'
			case 'hard':
				return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20'
			default:
				return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20'
		}
	}

	const filteredRecommendations = selectedCategory === 'all'
		? recommendations
		: recommendations.filter(rec => rec.category === selectedCategory)

	if (loading) {
		return (
			<div className="card">
				<div className="flex items-center justify-center h-64">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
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
							Insights & Recommendations
						</h2>
						<p className="text-gray-600 dark:text-gray-400">
							Personalized insights and actionable recommendations for @{username}
						</p>
					</div>
					<div className="flex space-x-2">
						<button className="btn-secondary flex items-center space-x-2">
							<Download className="w-4 h-4" />
							<span>Export Report</span>
						</button>
						<button className="btn-secondary flex items-center space-x-2">
							<Share2 className="w-4 h-4" />
							<span>Share</span>
						</button>
					</div>
				</div>

				{/* Tabs */}
				<div className="border-b border-gray-200 dark:border-gray-700">
					<nav className="flex space-x-8">
						<button
							onClick={() => setActiveTab('insights')}
							className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'insights'
									? 'border-primary-500 text-primary-600 dark:text-primary-400'
									: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
								}`}
						>
							<Lightbulb className="w-4 h-4" />
							<span>Insights</span>
						</button>
						<button
							onClick={() => setActiveTab('recommendations')}
							className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'recommendations'
									? 'border-primary-500 text-primary-600 dark:text-primary-400'
									: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
								}`}
						>
							<Target className="w-4 h-4" />
							<span>Recommendations</span>
						</button>
					</nav>
				</div>
			</div>

			{/* Content */}
			<AnimatePresence mode="wait">
				<motion.div
					key={activeTab}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.2 }}
				>
					{activeTab === 'insights' && (
						<div className="space-y-6">
							{insights.map((insight, index) => (
								<motion.div
									key={insight.id}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: index * 0.1 }}
									className="card"
								>
									<div className="flex items-start space-x-4">
										<div className="flex-shrink-0">
											{getInsightIcon(insight.type)}
										</div>

										<div className="flex-1">
											<div className="flex items-center space-x-3 mb-2">
												<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
													{insight.title}
												</h3>
												<span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(insight.impact)}`}>
													{insight.impact} impact
												</span>
												<span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
													{insight.category}
												</span>
											</div>

											<p className="text-gray-600 dark:text-gray-400 mb-4">
												{insight.description}
											</p>

											<div className="grid md:grid-cols-2 gap-6">
												<div>
													<h4 className="font-medium text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
														<TrendingUp className="w-4 h-4" />
														<span>Recommendations</span>
													</h4>
													<ul className="space-y-2">
														{insight.recommendations.map((rec, recIndex) => (
															<li key={recIndex} className="flex items-start space-x-2">
																<CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
																<span className="text-sm text-gray-600 dark:text-gray-400">{rec}</span>
															</li>
														))}
													</ul>
												</div>

												<div>
													<h4 className="font-medium text-gray-900 dark:text-white mb-2 flex items-center space-x-2">
														<Zap className="w-4 h-4" />
														<span>Action Items</span>
													</h4>
													<ul className="space-y-2">
														{insight.actionItems.map((action, actionIndex) => (
															<li key={actionIndex} className="flex items-start space-x-2">
																<ArrowRight className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
																<span className="text-sm text-gray-600 dark:text-gray-400">{action}</span>
															</li>
														))}
													</ul>
												</div>
											</div>
										</div>
									</div>
								</motion.div>
							))}
						</div>
					)}

					{activeTab === 'recommendations' && (
						<div className="space-y-6">
							{/* Category Filter */}
							<div className="card">
								<div className="flex items-center space-x-4">
									<span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by category:</span>
									<select
										value={selectedCategory}
										onChange={(e) => setSelectedCategory(e.target.value)}
										className="input-field w-48"
									>
										<option value="all">All Categories</option>
										<option value="visibility">Visibility</option>
										<option value="influence">Influence</option>
										<option value="growth">Growth</option>
										<option value="community">Community</option>
									</select>
								</div>
							</div>

							{/* Recommendations Grid */}
							<div className="grid lg:grid-cols-2 gap-6">
								{filteredRecommendations.map((recommendation, index) => (
									<motion.div
										key={recommendation.id}
										initial={{ opacity: 0, scale: 0.95 }}
										animate={{ opacity: 1, scale: 1 }}
										transition={{ delay: index * 0.1 }}
										className="card hover:shadow-lg transition-shadow"
									>
										<div className="flex items-start justify-between mb-4">
											<div>
												<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
													{recommendation.title}
												</h3>
												<p className="text-gray-600 dark:text-gray-400 text-sm">
													{recommendation.description}
												</p>
											</div>
										</div>

										<div className="flex items-center space-x-3 mb-4">
											<span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(recommendation.difficulty)}`}>
												{recommendation.difficulty}
											</span>
											<span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
												{recommendation.estimatedTime}
											</span>
											<span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(recommendation.impact)}`}>
												{recommendation.impact} impact
											</span>
										</div>

										<div className="space-y-4">
											<div>
												<h4 className="font-medium text-gray-900 dark:text-white mb-2">Steps:</h4>
												<ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
													{recommendation.steps.map((step, stepIndex) => (
														<li key={stepIndex}>{step}</li>
													))}
												</ol>
											</div>

											<div>
												<h4 className="font-medium text-gray-900 dark:text-white mb-2">Resources:</h4>
												<div className="space-y-2">
													{recommendation.resources.map((resource, resourceIndex) => (
														<a
															key={resourceIndex}
															href={resource.url}
															target="_blank"
															rel="noopener noreferrer"
															className="flex items-center space-x-2 text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
														>
															<ExternalLink className="w-4 h-4" />
															<span>{resource.title}</span>
															<span className="text-xs text-gray-500 dark:text-gray-500">({resource.type})</span>
														</a>
													))}
												</div>
											</div>
										</div>
									</motion.div>
								))}
							</div>
						</div>
					)}
				</motion.div>
			</AnimatePresence>
		</div>
	)
}
