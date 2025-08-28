'use client'

import { useState } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import {
	Github,
	User,
	LogOut,
	ChevronDown,
	Settings,
	BarChart3
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function AuthButton() {
	const { data: session, status } = useSession()
	const [showDropdown, setShowDropdown] = useState(false)

	const handleSignIn = () => {
		signIn('github', { callbackUrl: '/analytics' })
	}

	const handleSignOut = () => {
		signOut({ callbackUrl: '/' })
	}

	if (status === 'loading') {
		return (
			<div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
		)
	}

	if (status === 'unauthenticated') {
		return (
			<button
				onClick={handleSignIn}
				className="btn-primary flex items-center space-x-2"
			>
				<Github className="w-4 h-4" />
				<span>Sign in with GitHub</span>
			</button>
		)
	}

	if (status === 'authenticated' && session) {
		return (
			<div className="relative">
				<button
					onClick={() => setShowDropdown(!showDropdown)}
					className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
				>
					{session.user?.image ? (
						<Image
							src={session.user.image}
							alt={session.username || 'User'}
							width={32}
							height={32}
							className="w-8 h-8 rounded-full"
						/>
					) : (
						<div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
							<User className="w-4 h-4 text-white" />
						</div>
					)}
					<span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">
						{session.username || 'User'}
					</span>
					<ChevronDown className="w-4 h-4 text-gray-500" />
				</button>

				<AnimatePresence>
					{showDropdown && (
						<motion.div
							initial={{ opacity: 0, y: -10, scale: 0.95 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: -10, scale: 0.95 }}
							transition={{ duration: 0.15 }}
							className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
						>
							{/* User Info */}
							<div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
								<p className="text-sm font-medium text-gray-900 dark:text-white">
									{session.username}
								</p>
								<p className="text-xs text-gray-500 dark:text-gray-400">
									Signed in with GitHub
								</p>
							</div>

							{/* Menu Items */}
							<div className="py-1">
								<Link
									href="/analytics"
									className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
									onClick={() => setShowDropdown(false)}
								>
									<BarChart3 className="w-4 h-4" />
									<span>Analytics Dashboard</span>
								</Link>

								<Link
									href="/profile"
									className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
									onClick={() => setShowDropdown(false)}
								>
									<User className="w-4 h-4" />
									<span>Profile</span>
								</Link>

								<Link
									href="/settings"
									className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
									onClick={() => setShowDropdown(false)}
								>
									<Settings className="w-4 h-4" />
									<span>Settings</span>
								</Link>
							</div>

							{/* Sign Out */}
							<div className="border-t border-gray-200 dark:border-gray-700 pt-1">
								<button
									onClick={handleSignOut}
									className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
								>
									<LogOut className="w-4 h-4" />
									<span>Sign out</span>
								</button>
							</div>
						</motion.div>
					)}
				</AnimatePresence>

				{/* Backdrop */}
				{showDropdown && (
					<div
						className="fixed inset-0 z-40"
						onClick={() => setShowDropdown(false)}
					/>
				)}
			</div>
		)
	}

	return null
}
