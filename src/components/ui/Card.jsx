import { motion } from 'framer-motion'

export function Card({ children, className = '', glow = false, hover = true }) {
  return (
    <motion.div
      className={`glass p-5 ${glow ? 'glow-cyan' : ''} ${className}`}
      whileHover={hover ? { y: -2, boxShadow: '0 8px 32px rgba(6,182,212,0.15)' } : {}}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

export function StatCard({ icon: Icon, label, value, sub, color = 'cyan', className = '' }) {
  const colors = {
    cyan:   { bg: 'rgba(6,182,212,0.1)',   border: 'rgba(6,182,212,0.2)',   text: '#06b6d4' },
    purple: { bg: 'rgba(139,92,246,0.1)',  border: 'rgba(139,92,246,0.2)',  text: '#8b5cf6' },
    blue:   { bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.2)',  text: '#3b82f6' },
    green:  { bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.2)',  text: '#10b981' },
    pink:   { bg: 'rgba(236,72,153,0.1)',  border: 'rgba(236,72,153,0.2)',  text: '#ec4899' },
  }
  const c = colors[color] || colors.cyan

  return (
    <motion.div
      className={`glass p-5 flex items-start gap-4 ${className}`}
      whileHover={{ y: -3, boxShadow: `0 8px 32px ${c.bg}` }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: c.bg, border: `1px solid ${c.border}` }}
      >
        {Icon && <Icon size={22} style={{ color: c.text }} />}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider" style={{ color: '#64748b' }}>{label}</p>
        <p className="text-2xl font-bold mt-0.5" style={{ color: c.text }}>{value}</p>
        {sub && <p className="text-xs mt-1" style={{ color: '#64748b' }}>{sub}</p>}
      </div>
    </motion.div>
  )
}
