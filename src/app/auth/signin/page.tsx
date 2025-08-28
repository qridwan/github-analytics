'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Github, ArrowRight, Shield, Lock, Zap } from 'lucide-react'
import Link from 'next/link'

export default function SignInPage() {
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState('')
	const router = useRouter()

	const handleGitHubSignIn = async () => {
		try {
			setIsLoading(true)
			setError('')

			const result = await signIn('github', {
				callbackUrl: '/analytics',
				redirect: false,
			})

			if (result?.error) {
				setError('Authentication failed. Please try again.')
			} else if (result?.ok) {
				router.push('/analytics')
			}
		} catch (err) {
			setError('An unexpected error occurred. Please try again.')
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
			<div className="max-w-md w-full">
				{/* Header */}
				<div className="text-center mb-8">
					<motion.div
						initial={{ scale: 0.8, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ duration: 0.5 }}
						className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
					>
						<Github className="w-8 h-8 text-white" />
					</motion.div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
						Welcome Back
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Sign in to access your GitHub analytics dashboard
					</p>
				</div>

				{/* Sign In Card */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700"
				>
					{/* GitHub Sign In Button */}
					<button
						onClick={handleGitHubSignIn}
						disabled={isLoading}
						className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{isLoading ? (
							<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
						) : (
							<Github className="w-5 h-5" />
						)}
						<span>
							{isLoading ? 'Signing in...' : 'Continue with GitHub'}
						</span>
						<ArrowRight className="w-4 h-4" />
					</button>

					{/* Error Message */}
					{error && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm"
						>
							{error}
						</motion.div>
					)}

					{/* Features */}
					<div className="mt-8 space-y-4">
						<div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
							<Shield className="w-4 h-4 text-green-500" />
							<span>Secure OAuth authentication</span>
						</div>
						<div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
							<Lock className="w-4 h-4 text-blue-500" />
							<span>Your data stays private</span>
						</div>
						<div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
							<Zap className="w-4 h-4 text-yellow-500" />
							<span>Instant access to analytics</span>
						</div>
					</div>
				</motion.div>

				{/* Footer */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.3 }}
					className="text-center mt-6"
				>
					<p className="text-sm text-gray-500 dark:text-gray-400">
						Don't have an account?{' '}
						<Link
							href="/"
							className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
						>
							Get started
						</Link>
					</p>
				</motion.div>
			</div>
		</div>
	)
}
