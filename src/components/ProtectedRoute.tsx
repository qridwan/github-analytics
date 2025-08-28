'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
	children: React.ReactNode
	fallback?: React.ReactNode
}

export default function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
	const { data: session, status } = useSession()
	const router = useRouter()

	useEffect(() => {
		if (status === 'unauthenticated') {
			router.push('/auth/signin')
		}
	}, [status, router])

	if (status === 'loading') {
		return (
			fallback || (
				<div className="min-h-screen flex items-center justify-center">
					<motion.div
						initial={{ opacity: 0, scale: 0.8 }}
						animate={{ opacity: 1, scale: 1 }}
						className="text-center"
					>
						<Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary-500" />
						<p className="text-gray-600 dark:text-gray-400">Loading...</p>
					</motion.div>
				</div>
			)
		)
	}

	if (status === 'unauthenticated') {
		return null // Will redirect in useEffect
	}

	return <>{children}</>
}
