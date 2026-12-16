import { useEffect, useState } from 'react'
import { LAUNCH_TIME } from '../config/brand.js'

export default function useLaunchClock() {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1_000)
    return () => window.clearInterval(timer)
  }, [])

  return {
    isLaunched: now >= LAUNCH_TIME,
    remainingMs: Math.max(LAUNCH_TIME - now, 0),
  }
}
