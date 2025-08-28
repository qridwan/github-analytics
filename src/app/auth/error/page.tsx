'use client'

import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, RefreshCw, Home } from 'lucide-react'
import Link from 'next/link'

export default function AuthErrorPage() {
	const searchParams = useSearchParams()
	const error = searchParams.get('error')

	const getErrorMessage = (error: string | null) => {
		switch (error) {
			case 'Configuration':
				return 'There is a problem with the server configuration.'
			case 'AccessDenied':
				return 'You do not have permission to sign in.'
			case 'Verification':
				return 'The verification token has expired or has already been used.'
			case 'Default':
			default:
				return 'An error occurred during authentication. Please try again.'
		}
	}

	const getErrorDescription = (error: string | null) => {
		switch (error) {
			case 'Configuration':
				return 'Please contact support if this problem persists.'
			case 'AccessDenied':
				return 'You may need to grant the required permissions to continue.'
			case 'Verification':
				return 'Please try signing in again or contact support.'
			case 'Default':
			default:
				return 'This could be due to network issues or temporary service problems.'
		}
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
			<div className="max-w-md w-full">
				{/* Error Icon */}
				<motion.div
					initial={{ scale: 0.8, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ duration: 0.5 }}
					className="text-center mb-8"
				>
					<div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
						<AlertCircle className="w-10 h-10 text-red-500" />
					</div>
					<h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
						Authentication Error
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						{getErrorMessage(error)}
					</p>
				</motion.div>

				{/* Error Details */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 mb-6"
				>
					<div className="text-center">
						<p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
							{getErrorDescription(error)}
						</p>

						{error && (
							<div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-4">
								<p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
									Error Code: {error}
								</p>
							</div>
						)}
					</div>
				</motion.div>

				{/* Action Buttons */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="space-y-3"
				>
					<Link
						href="/auth/signin"
						className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-200"
					>
						<RefreshCw className="w-5 h-5" />
						<span>Try Again</span>
					</Link>

					<Link
						href="/"
						className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-3 px-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-200"
					>
						<Home className="w-5 h-5" />
						<span>Go Home</span>
					</Link>
				</motion.div>

				{/* Help Text */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.3 }}
					className="text-center mt-6"
				>
					<p className="text-sm text-gray-500 dark:text-gray-400">
						Need help?{' '}
						<Link
							href="https://github.com/qridwan/github-readme-stats/issues"
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
						>
							Contact support
						</Link>
					</p>
				</motion.div>
			</div>
		</div>
	)
}
