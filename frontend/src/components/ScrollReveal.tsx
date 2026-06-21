import { useEffect, useRef } from 'react'

// 모듈 수준 스크롤 방향 추적 (단일 리스너)
let _scrollDir: 'down' | 'up' = 'down'
let _lastY = typeof window !== 'undefined' ? window.scrollY : 0

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    const y = window.scrollY
    _scrollDir = y >= _lastY ? 'down' : 'up'
    _lastY = y
  }, { passive: true })
}

const REVERSE: Record<string, string> = {
  up: 'down', down: 'up', left: 'right', right: 'left', scale: 'scale',
}

interface Props {
  children: React.ReactNode
  animation?: 'up' | 'left' | 'right' | 'scale'
  delay?: number
  className?: string
}

export default function ScrollReveal({ children, animation = 'up', delay = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const dir = _scrollDir === 'up' ? REVERSE[animation] : animation
        el.classList.remove('sr-up', 'sr-down', 'sr-left', 'sr-right', 'sr-scale')
        el.classList.add(`sr-${dir}`)
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')))
      } else {
        el.classList.remove('visible')
      }
    }, { threshold: 0.03 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [animation])

  return (
    <div
      ref={ref}
      className={`sr sr-${animation} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
