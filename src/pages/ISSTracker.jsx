import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import { useISSTracker } from '../hooks/useISSTracker'
import { StatCard } from '../components/ui/Card'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Loader } from '../components/ui/Loader'
import { ErrorState } from '../components/ui/ErrorState'
import { formatNumber, formatCoord, formatLng } from '../utils/helpers'
import { motion } from 'framer-motion'
import { Satellite, Zap, Globe, Eye } from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Custom ISS icon
const issIcon = L.divIcon({
  html: `<div style="
    width:36px; height:36px; border-radius:50%;
    background: linear-gradient(135deg,#06b6d4,#8b5cf6);
    border: 2px solid rgba(6,182,212,0.8);
    box-shadow: 0 0 20px rgba(6,182,212,0.6), 0 0 40px rgba(6,182,212,0.3);
    display:flex; align-items:center; justify-content:center;
    font-size:18px;
  ">🛸</div>`,
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
})

function FlyTo({ lat, lng }) {
  const map = useMap()
  if (lat && lng) map.setView([lat, lng], map.getZoom(), { animate: true, duration: 1 })
  return null
}

export default function ISSTracker() {
  const { position, trail, loading, error } = useISSTracker(5000)

  const stats = [
    { icon: Satellite, label: 'Altitude',   value: position ? `${formatNumber(position.altitude)} km` : '…', color: 'cyan' },
    { icon: Zap,       label: 'Velocity',   value: position ? `${formatNumber(position.velocity)} km/h` : '…', color: 'purple' },
    { icon: Globe,     label: 'Latitude',   value: position ? formatCoord(position.lat) : '…', color: 'blue' },
    { icon: Eye,       label: 'Longitude',  value: position ? formatLng(position.lng) : '…', color: 'green' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <SectionHeader
        title="ISS Live Tracker"
        subtitle="International Space Station · updates every 5 seconds"
        action={
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">TRACKING</span>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Map */}
      <div className="glass p-2 overflow-hidden" style={{ minHeight: 420 }}>
        {loading && !position ? (
          <div className="flex flex-col items-center justify-center h-96 gap-4">
            <Loader />
            <p className="text-slate-400 text-sm">Acquiring ISS signal…</p>
          </div>
        ) : error ? (
          <ErrorState message={error} />
        ) : (
          <MapContainer
            center={[position?.lat || 0, position?.lng || 0]}
            zoom={3}
            style={{ height: 440, width: '100%', borderRadius: 14, zIndex: 1 }}
            zoomControl={true}
            scrollWheelZoom={true}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution=""
            />
            {position && (
              <>
                <FlyTo lat={position.lat} lng={position.lng} />
                <Marker position={[position.lat, position.lng]} icon={issIcon}>
                  <Popup>
                    <div style={{ color: '#0f172a' }}>
                      <b>🛸 ISS Location</b><br />
                      Lat: {formatCoord(position.lat)}<br />
                      Lng: {formatLng(position.lng)}<br />
                      Alt: {formatNumber(position.altitude)} km<br />
                      Vel: {formatNumber(position.velocity)} km/h
                    </div>
                  </Popup>
                </Marker>
                {trail.length > 1 && (
                  <Polyline
                    positions={trail}
                    pathOptions={{ color: '#06b6d4', weight: 2, opacity: 0.6, dashArray: '6 4' }}
                  />
                )}
              </>
            )}
          </MapContainer>
        )}
      </div>

      {/* Info card */}
      <div className="glass p-5">
        <h3 className="font-semibold text-slate-200 mb-3">About the ISS</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-400">
          <div><span className="text-cyan-400 font-medium block mb-1">Orbit Period</span>~92 minutes per orbit</div>
          <div><span className="text-purple-400 font-medium block mb-1">Launch Year</span>November 20, 1998</div>
          <div><span className="text-blue-400 font-medium block mb-1">Size</span>109 m × 73 m (football field)</div>
        </div>
      </div>
    </motion.div>
  )
}
