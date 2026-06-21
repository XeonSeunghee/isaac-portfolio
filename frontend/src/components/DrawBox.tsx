import { useEffect, useRef, useState } from 'react'

interface Props {
  children: React.ReactNode
  className?: string
  delay?: number
  skip?: Array<'top' | 'right' | 'bottom' | 'left'>
  fill?: boolean
}

const START = [0, 40, 80, 120]
const DUR   = 60

export default function DrawBox({ children, className = '', delay = 0, skip = [], fill = false }: Props) {
  const ref     = useRef<HTMLDivElement>(null)
  const [on, setOn]       = useState(false)
  const animated = useRef(false)  // instant-reset vs animated-draw

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        animated.current = true
        setOn(true)
      } else {
        animated.current = false   // instant reset when leaving
        setOn(false)
      }
    }, { threshold: 0.01 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const line = (style: React.CSSProperties, prop: 'width' | 'height', i: number) => (
    <div
      style={{
        position: 'absolute', background: '#000', zIndex: 2,
        ...style,
        [prop]: on ? '100%' : '0%',
        transition: animated.current
          ? `${prop} ${DUR}ms linear ${delay + START[i]}ms`
          : 'none',
      }}
    />
  )

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!skip.includes('top')    && line({ top: 0,    left: 0,  height: 2 }, 'width',  0)}
      {!skip.includes('right')  && line({ top: 0,    right: 0, width:  2 }, 'height', 1)}
      {!skip.includes('bottom') && line({ bottom: 0, right: 0, height: 2 }, 'width',  2)}
      {!skip.includes('left')   && line({ bottom: 0, left: 0,  width:  2 }, 'height', 3)}
      <div className={fill ? 'flex-1 flex flex-col min-h-0' : ''}>
        {children}
      </div>
    </div>
  )
}
