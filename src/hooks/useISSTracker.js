import { useState, useEffect, useRef } from 'react'
import axios from 'axios'

const ISS_URL = 'https://api.wheretheiss.at/v1/satellites/25544'

export function useISSTracker(interval = 5000) {
  const [position, setPosition] = useState(null)
  const [trail, setTrail]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const timerRef                = useRef(null)

  const fetchPosition = async () => {
    try {
      const { data } = await axios.get(ISS_URL)
      const point = { lat: data.latitude, lng: data.longitude, ts: Date.now() }
      setPosition({
        ...point,
        altitude:  data.altitude,
        velocity:  data.velocity,
        visibility: data.visibility,
      })
      setTrail((prev) => [...prev.slice(-49), [point.lat, point.lng]])
      setError(null)
    } catch (err) {
      setError('Unable to fetch ISS position')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosition()
    timerRef.current = setInterval(fetchPosition, interval)
    return () => clearInterval(timerRef.current)
  }, [interval])

  return { position, trail, loading, error }
}
