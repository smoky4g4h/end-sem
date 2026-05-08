import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Satellite, Newspaper,
  Bot, BarChart3, ChevronLeft, Sparkles, X
} from 'lucide-react'
import { useAppStore } from '../../store'

const NAV = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/iss',       icon: Satellite,        label: 'ISS Tracker' },
  { to: '/news',      icon: Newspaper,        label: 'Space News' },
  { to: '/chat',      icon: Bot,              label: 'AI Chatbot' },
  { to: '/analytics', icon: BarChart3,         label: 'Analytics' },
]

function NavItem({ item, collapsed }) {
  const location = useLocation()
  const active = location.pathname === item.to

  return (
    <NavLink to={item.to} className={() => ''}>
      <motion.div
        className={`sidebar-link ${active ? 'active' : ''}`}
        whileHover={{ x: 2 }}
        title={collapsed ? item.label : undefined}
      >
        <item.icon size={18} className="flex-shrink-0" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden whitespace-nowrap"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
        {active && !collapsed && (
          <motion.div
            className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
            layoutId="nav-dot"
          />
        )}
      </motion.div>
    </NavLink>
  )
}

/* ── Desktop Sidebar ─────────────────────────────────── */
export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppStore()
  const collapsed = !sidebarOpen

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 240 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="hidden md:flex flex-col h-screen sticky top-0 flex-shrink-0 z-30"
      style={{
        background: 'rgba(10,15,30,0.95)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 mb-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>
          <Sparkles size={18} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="font-bold text-sm text-white leading-none">SpaceScope</p>
              <p className="text-[10px] text-cyan-400 font-medium tracking-wider">AI DASHBOARD</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-0.5 overflow-y-auto">
        {NAV.map((item) => (
          <NavItem key={item.to} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3">
        <motion.button
          onClick={toggleSidebar}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center justify-center py-2 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all cursor-pointer"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }}>
            <ChevronLeft size={16} />
          </motion.div>
        </motion.button>
      </div>
    </motion.aside>
  )
}

/* ── Mobile Sidebar Drawer ───────────────────────────── */
export function MobileSidebar() {
  const { mobileSidebarOpen, setMobileSidebar } = useAppStore()

  return (
    <AnimatePresence>
      {mobileSidebarOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebar(false)}
          />
          <motion.aside
            className="fixed inset-y-0 left-0 z-50 w-64 flex flex-col md:hidden"
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              background: 'rgba(10,15,30,0.98)',
              backdropFilter: 'blur(20px)',
              borderRight: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div className="flex items-center justify-between p-4 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-sm text-white leading-none">SpaceScope</p>
                  <p className="text-[10px] text-cyan-400 font-medium tracking-wider">AI DASHBOARD</p>
                </div>
              </div>
              <button
                onClick={() => setMobileSidebar(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex-1 px-2 space-y-0.5">
              {NAV.map((item) => (
                <div key={item.to} onClick={() => setMobileSidebar(false)}>
                  <NavItem item={item} collapsed={false} />
                </div>
              ))}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
