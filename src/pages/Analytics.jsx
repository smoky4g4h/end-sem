import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Card } from '../components/ui/Card'

// Mock analytics data
const altitudeData = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  altitude: 408 + Math.sin(i * 0.5) * 8 + (Math.random() - 0.5) * 4,
  velocity: 27600 + Math.sin(i * 0.3) * 200 + (Math.random() - 0.5) * 100,
}))

const newsData = [
  { day: 'Mon', articles: 14 },
  { day: 'Tue', articles: 21 },
  { day: 'Wed', articles: 18 },
  { day: 'Thu', articles: 27 },
  { day: 'Fri', articles: 32 },
  { day: 'Sat', articles: 11 },
  { day: 'Sun', articles: 9  },
]

const categoryData = [
  { name: 'Mars',         value: 28, color: '#ef4444' },
  { name: 'ISS',          value: 22, color: '#06b6d4' },
  { name: 'Telescopes',   value: 18, color: '#8b5cf6' },
  { name: 'Moon',         value: 16, color: '#f59e0b' },
  { name: 'Satellites',   value: 10, color: '#10b981' },
  { name: 'Other',        value: 6,  color: '#64748b' },
]

const orbitData = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  orbits: Math.floor(15 + Math.random() * 2),
  passes: Math.floor(3 + Math.random() * 5),
}))

const tooltipStyle = {
  backgroundColor: 'rgba(10,15,30,0.97)',
  border: '1px solid rgba(6,182,212,0.25)',
  borderRadius: 10,
  color: '#f1f5f9',
  fontSize: 12,
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Analytics() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <SectionHeader
        title="Analytics"
        subtitle="Mission telemetry · News insights · Orbit statistics"
      />

      {/* ISS Altitude Over 24h */}
      <motion.div variants={item}>
        <Card>
          <h3 className="font-semibold text-slate-200 mb-4 text-sm">
            ISS Altitude & Velocity (24h simulation)
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={altitudeData}>
              <defs>
                <linearGradient id="altGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="velGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={45} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Area type="monotone" dataKey="altitude" name="Altitude (km)" stroke="#06b6d4" fill="url(#altGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* 2-col row */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* News Volume */}
        <Card>
          <h3 className="font-semibold text-slate-200 mb-4 text-sm">News Articles This Week</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={newsData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(139,92,246,0.08)' }} />
              <Bar dataKey="articles" name="Articles" radius={[6, 6, 0, 0]}>
                {newsData.map((_, i) => (
                  <Cell key={i} fill={`url(#barGrad${i})`} />
                ))}
              </Bar>
              <defs>
                {newsData.map((_, i) => (
                  <linearGradient key={i} id={`barGrad${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                ))}
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Pie */}
        <Card>
          <h3 className="font-semibold text-slate-200 mb-4 text-sm">News by Category</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {categoryData.map(({ name, value, color }) => (
                <div key={name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                    <span className="text-slate-400">{name}</span>
                  </div>
                  <span style={{ color }} className="font-semibold">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Orbit passes */}
      <motion.div variants={item}>
        <Card>
          <h3 className="font-semibold text-slate-200 mb-4 text-sm">ISS Orbits & Visible Passes (14-day)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={orbitData} barGap={4} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(6,182,212,0.06)' }} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Bar dataKey="orbits" name="Daily Orbits" fill="#06b6d4" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
              <Bar dataKey="passes" name="Visible Passes" fill="#8b5cf6" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>
    </motion.div>
  )
}
