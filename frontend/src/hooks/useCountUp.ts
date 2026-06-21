import { useEffect, useRef, useState } from 'react'

export function useCountUp(target: string, isVisible: boolean, duration = 1400) {
  const matchRef = useRef(target.match(/^(-?\d+)(.*)?$/))
  const initDisplay = matchRef.current ? `0${matchRef.current[2] ?? ''}` : '—'

  const [display, setDisplay] = useState(initDisplay)
  const started = useRef(false)

  useEffect(() => {
    if (!isVisible) {
      // 섹션을 벗어나면 초기화 → 다음 진입 시 다시 재생
      started.current = false
      setDisplay(initDisplay)
      return
    }
    if (started.current) return
    started.current = true

    const m = matchRef.current
    if (!m) { setDisplay(target); return }

    const end    = parseInt(m[1], 10)
    const suffix = m[2] ?? ''
    const steps  = Math.ceil(duration / 16)
    let frame    = 0

    const timer = setInterval(() => {
      frame++
      const t     = frame / steps
      const eased = 1 - (1 - t) ** 3
      const curr  = Math.round(end * eased)
      if (frame >= steps) {
        setDisplay(target)
        clearInterval(timer)
      } else {
        setDisplay(`${curr}${suffix}`)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, target, duration, initDisplay])

  return display
}
