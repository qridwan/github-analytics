'use client'

import { motion } from 'framer-motion'

interface Theme {
  id: string
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
  }
  description: string
}

const themes: Theme[] = [
  {
    id: 'default',
    name: 'Default',
    colors: { primary: '#ffffff', secondary: '#f3f4f6', accent: '#3b82f6' },
    description: 'Clean and minimal'
  },
  {
    id: 'dark',
    name: 'Dark',
    colors: { primary: '#1f2937', secondary: '#374151', accent: '#60a5fa' },
    description: 'Dark theme'
  },
  {
    id: 'radical',
    name: 'Radical',
    colors: { primary: '#f09383', secondary: '#f09383', accent: '#ffffff' },
    description: 'Vibrant colors'
  },
  {
    id: 'tokyonight',
    name: 'Tokyo Night',
    colors: { primary: '#1a1b26', secondary: '#24283b', accent: '#7aa2f7' },
    description: 'Tokyo night inspired'
  },
  {
    id: 'dracula',
    name: 'Dracula',
    colors: { primary: '#6272a4', secondary: '#44475a', accent: '#f8f8f2' },
    description: 'Dracula theme'
  },
  {
    id: 'nord',
    name: 'Nord',
    colors: { primary: '#2e3440', secondary: '#3b4252', accent: '#88c0d0' },
    description: 'Nord color scheme'
  },
  {
    id: 'sunset',
    name: 'Sunset',
    colors: { primary: '#f97316', secondary: '#ea580c', accent: '#ffffff' },
    description: 'Warm sunset colors'
  },
  {
    id: 'midnight-purple',
    name: 'Midnight Purple',
    colors: { primary: '#1a1a2e', secondary: '#16213e', accent: '#e94560' },
    description: 'Purple midnight theme'
  }
]

interface ThemeSelectorProps {
  selectedTheme: string
  onThemeChange: (theme: string) => void
}

export default function ThemeSelector({ selectedTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
        Choose Theme
      </label>
      <div className="grid grid-cols-4 gap-3">
        {themes.map((theme) => (
          <motion.button
            key={theme.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onThemeChange(theme.id)}
            className={`relative p-3 rounded-lg border-2 transition-all duration-200 ${
              selectedTheme === theme.id
                ? 'border-primary-500 ring-2 ring-primary-200 dark:ring-primary-800'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
            }`}
            title={`${theme.name}: ${theme.description}`}
          >
            {/* Theme Preview */}
            <div className="space-y-2">
              <div 
                className="w-full h-8 rounded"
                style={{ backgroundColor: theme.colors.primary }}
              />
              <div 
                className="w-3/4 h-4 rounded"
                style={{ backgroundColor: theme.colors.secondary }}
              />
              <div 
                className="w-1/2 h-3 rounded"
                style={{ backgroundColor: theme.colors.accent }}
              />
            </div>
            
            {/* Theme Name */}
            <div className="mt-2 text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
              {theme.name}
            </div>
            
            {/* Selected Indicator */}
            {selectedTheme === theme.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
      
      {/* Theme Description */}
      <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
        {themes.find(t => t.id === selectedTheme)?.description}
      </div>
    </div>
  )
}
