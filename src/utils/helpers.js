export const formatNumber = (n, decimals = 2) =>
  typeof n === 'number' ? n.toFixed(decimals) : '—'

export const formatCoord = (n) => {
  if (typeof n !== 'number') return '—'
  const abs = Math.abs(n)
  const dir = n >= 0 ? 'N' : 'S'
  return `${abs.toFixed(4)}° ${dir}`
}

export const formatLng = (n) => {
  if (typeof n !== 'number') return '—'
  const abs = Math.abs(n)
  const dir = n >= 0 ? 'E' : 'W'
  return `${abs.toFixed(4)}° ${dir}`
}

export const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

export const truncate = (str, len = 120) =>
  str && str.length > len ? str.slice(0, len) + '…' : str

export const generateStars = (count = 150) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    top:  Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: 2 + Math.random() * 4,
    delay: Math.random() * 4,
  }))
