import { useEffect, useRef } from 'react'

const ORANGE = '#FF5500'
const RING_SIZE = 36
const DOT_SIZE = 6

export default function CursorFollower() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let tx = -200, ty = -200
    let rx = -200, ry = -200
    let raf: number

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
    }

    const tick = () => {
      // Dot: instant
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${tx}px, ${ty}px)`
      }
      // Ring: 0.55 = 즉각 반응
      rx += (tx - rx) * 0.55
      ry += (ty - ry) * 0.55
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* 조준 링 — 데스크탑 전용 */}
      <div
        ref={ringRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          width: RING_SIZE,
          height: RING_SIZE,
          marginLeft: -RING_SIZE / 2,
          marginTop:  -RING_SIZE / 2,
          border: `2px solid ${ORANGE}`,
          borderRadius: '50%',
          opacity: 0.85,
        }}
      />
      {/* 중심 점 — 데스크탑 전용 */}
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: DOT_SIZE,
          height: DOT_SIZE,
          marginLeft: -DOT_SIZE / 2,
          marginTop:  -DOT_SIZE / 2,
          background: ORANGE,
          borderRadius: '50%',
        }}
      />
    </>
  )
}
