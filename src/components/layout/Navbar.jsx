import { useLocation } from 'react-router-dom'
import { Menu, Bell, Search } from 'lucide-react'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useAppStore } from '../../store'
import { motion } from 'framer-motion'

const PAGE_TITLES = {
  '/':          { title: 'Dashboard',   subtitle: 'Welcome back, Explorer 🚀' },
  '/iss':       { title: 'ISS Tracker', subtitle: 'Real-time International Space Station position' },
  '/news':      { title: 'Space News',  subtitle: 'Latest news from across the cosmos' },
  '/chat':      { title: 'AI Chatbot',  subtitle: 'Powered by SpaceScope Intelligence' },
  '/analytics': { title: 'Analytics',   subtitle: 'Mission data & insights' },
}

export function Navbar() {
  const location  = useLocation()
  const { setMobileSidebar } = useAppStore()
  const info = PAGE_TITLES[location.pathname] || PAGE_TITLES['/']

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-20 flex items-center justify-between px-4 md:px-6 h-16 flex-shrink-0"
      style={{
        background: 'rgba(2,8,23,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
          onClick={() => setMobileSidebar(true)}
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="font-bold text-slate-100 text-base leading-tight">{info.title}</h1>
          <p className="text-xs text-slate-500 hidden sm:block">{info.subtitle}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Live badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-emerald-400">LIVE</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
        </motion.button>

        <ThemeToggle />

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
          S
        </div>
      </div>
    </motion.header>
  )
}
