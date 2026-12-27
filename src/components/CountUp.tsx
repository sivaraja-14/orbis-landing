import { useEffect, useState } from 'react'
import { useInView, usePrefersReducedMotion } from '../hooks'

type CountUpProps = {
  value: number
  decimals?: number
  suffix?: string
  duration?: number
}

export function CountUp({
  value,
  decimals = 0,
  suffix = '',
  duration = 1600,
}: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>('-10%', true)
  const reduced = usePrefersReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setDisplay(value)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, duration, reduced])

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}
