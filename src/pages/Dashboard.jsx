import { motion } from 'framer-motion'
import { Satellite, Newspaper, Bot, Zap, Globe, Activity, TrendingUp, Users } from 'lucide-react'
import { StatCard } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useISSTracker } from '../hooks/useISSTracker'
import { formatNumber, formatCoord, formatLng } from '../utils/helpers'
import { Link } from 'react-router-dom'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const QUICK_LINKS = [
  { to: '/iss',       icon: Satellite, label: 'Track ISS',       color: '#06b6d4', desc: 'Live orbit map' },
  { to: '/news',      icon: Newspaper, label: 'Space News',      color: '#8b5cf6', desc: 'Latest articles' },
  { to: '/chat',      icon: Bot,       label: 'Ask AI',          color: '#3b82f6', desc: 'Space chatbot' },
  { to: '/analytics', icon: Activity,  label: 'Analytics',       color: '#10b981', desc: 'Mission data' },
]

export default function DashboardHome() {
  const { position, loading } = useISSTracker()

  const stats = [
    {
      icon: Satellite,
      label: 'ISS Altitude',
      value: position ? `${formatNumber(position.altitude)} km` : '—',
      sub: 'Above Earth\'s surface',
      color: 'cyan',
    },
    {
      icon: Zap,
      label: 'ISS Velocity',
      value: position ? `${formatNumber(position.velocity)} km/h` : '—',
      sub: 'Orbital speed',
      color: 'purple',
    },
    {
      icon: Globe,
      label: 'Latitude',
      value: position ? formatCoord(position.lat) : '—',
      sub: formatLng(position?.lng) || 'Longitude',
      color: 'blue',
    },
    {
      icon: TrendingUp,
      label: 'Visibility',
      value: position?.visibility || '—',
      sub: 'Current pass status',
      color: 'green',
    },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">

      {/* Hero Banner */}
      <motion.div
        variants={item}
        className="relative overflow-hidden rounded-2xl p-8"
        style={{
          background: 'linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(139,92,246,0.12) 100%)',
          border: '1px solid rgba(6,182,212,0.15)',
        }}
      >
        {/* BG glow */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }} />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Live Tracking Active</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-2">
            <span className="gradient-text">SpaceScope AI</span>
          </h2>
          <p className="text-slate-400 max-w-lg text-sm leading-relaxed">
            Your command center for the cosmos. Track the ISS in real-time, explore the latest space news,
            and chat with an AI trained on the universe.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item}>
        <SectionHeader title="Live Mission Data" subtitle="Refreshes every 5 seconds" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div variants={item}>
        <SectionHeader title="Quick Access" subtitle="Jump to any section" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_LINKS.map(({ to, icon: Icon, label, color, desc }) => (
            <Link key={to} to={to}>
              <motion.div
                className="glass p-5 cursor-pointer group"
                whileHover={{ y: -4, boxShadow: `0 12px 40px ${color}22` }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <p className="font-semibold text-slate-100 text-sm">{label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Mission Status */}
      <motion.div variants={item}>
        <SectionHeader title="Mission Status" />
        <div className="glass p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'ISS Crew Members', value: '7', icon: Users, color: '#06b6d4' },
              { label: 'Active Satellites', value: '8,261', icon: Satellite, color: '#8b5cf6' },
              { label: 'Space Agencies', value: '72+', icon: Globe, color: '#10b981' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="flex items-center gap-4 p-4 rounded-xl"
                style={{ background: `${color}08`, border: `1px solid ${color}15` }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}18` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color }}>{value}</p>
                  <p className="text-xs text-slate-500">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

    </motion.div>
  )
}
