import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative w-14 h-7 rounded-full flex items-center px-1 transition-all duration-300 cursor-pointer"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1e293b, #0f172a)'
          : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
        border: isDark ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(251,191,36,0.3)',
      }}
      aria-label="Toggle theme"
    >
      <motion.div
        className="w-5 h-5 rounded-full flex items-center justify-center"
        animate={{ x: isDark ? 0 : 28 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #8b5cf6, #06b6d4)'
            : 'white',
        }}
      >
        {isDark
          ? <Moon size={11} className="text-white" />
          : <Sun size={11} className="text-yellow-500" />}
      </motion.div>
    </motion.button>
  )
}
