'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Download, ExternalLink } from 'lucide-react'

interface StatPreviewProps {
  username: string
  theme: string
}

export default function StatPreview({ username, theme }: StatPreviewProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null)

  const statTypes = [
    {
      id: 'stats',
      name: 'GitHub Stats',
      url: `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme}`,
      description: 'Basic GitHub statistics including stars, commits, and more'
    },
    {
      id: 'languages',
      name: 'Top Languages',
      url: `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${theme}`,
      description: 'Most used programming languages in your repositories'
    },
    {
      id: 'streak',
      name: 'GitHub Streak',
      url: `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme}&hide_border=true&include_all_commits=true&count_private=true&show_icons=true&line_height=42`,
      description: 'Your contribution streak and activity graph'
    },
    {
      id: 'contributions',
      name: 'Contributions',
      url: `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme}&hide_border=true&include_all_commits=true&count_private=true&show_icons=true&line_height=42&card_width=400`,
      description: 'Detailed contribution statistics and activity'
    }
  ]

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const downloadImage = async (url: string, filename: string) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
    } catch (err) {
      console.error('Failed to download image: ', err)
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Generated Stats for @{username}
        </h3>
        
        <div className="space-y-4">
          {statTypes.map((stat) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-gray-200 dark:border-gray-600 rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {stat.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.description}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => copyToClipboard(stat.url, stat.id)}
                    className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                    title="Copy URL"
                  >
                    {copiedType === stat.id ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => downloadImage(stat.url, `${username}-${stat.id}.png`)}
                    className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                    title="Download image"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <a
                    href={stat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                    title="Open in new tab"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              {/* Preview Image */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 flex items-center justify-center">
                <img
                  src={stat.url}
                  alt={`${stat.name} for ${username}`}
                  className="max-w-full h-auto rounded"
                  loading="lazy"
                />
              </div>
              
              {/* Markdown Code */}
              <div className="mt-3">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Markdown Code:
                </label>
                <div className="relative">
                  <code className="block w-full bg-gray-900 text-green-400 p-3 rounded-lg text-sm overflow-x-auto">
                    {`![${stat.name}](https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme})`}
                  </code>
                  <button
                    onClick={() => copyToClipboard(`![${stat.name}](https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme})`, `markdown-${stat.id}`)}
                    className="absolute top-2 right-2 p-1 text-gray-400 hover:text-white transition-colors"
                    title="Copy markdown"
                  >
                    {copiedType === `markdown-${stat.id}` ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          Quick Actions
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => copyToClipboard(`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme}`, 'quick')}
            className="btn-secondary text-sm"
          >
            Copy All URLs
          </button>
          <button
            onClick={() => window.open(`https://github.com/${username}`, '_blank')}
            className="btn-secondary text-sm"
          >
            View GitHub Profile
          </button>
        </div>
      </div>
    </div>
  )
}
