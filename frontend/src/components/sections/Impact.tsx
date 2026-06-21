import { useEffect, useRef, useState } from 'react'
import DrawBox from '../DrawBox'
import ExhibitHeader from '../ExhibitHeader'
import { useCountUp } from '../../hooks/useCountUp'

interface CardProps { label: string; value: string; desc: string; last?: boolean }

function MetricCard({ label, value, desc, last }: CardProps) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const display = useCountUp(value, visible)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    e.currentTarget.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
  }
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = '' }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`flex-1 flex flex-col justify-between p-6 md:p-10 group
                  hover:bg-gray-50/60 transition-colors
                  ${!last ? 'border-r-2 border-black' : ''}`}
      style={{ transition: 'transform 0.12s ease-out', transformStyle: 'preserve-3d' }}
    >
      <div className="font-mono text-[12px] uppercase tracking-[0.25em] opacity-40 group-hover:opacity-100 transition-opacity mb-4">
        {label}
      </div>

      <div className="font-mono font-black bg-black text-accent leading-none tabular-nums w-fit px-2 py-1
                      text-[clamp(2.5rem,7vw,5rem)]">
        {display}
      </div>

      <div className="mt-auto pt-4 border-t-2 border-black/10 group-hover:border-accent transition-colors">
        <p className="font-mono leading-relaxed opacity-60 text-[clamp(0.8rem,1.3vw,0.95rem)]">{desc}</p>
      </div>
    </div>
  )
}

interface Props { body: string }

export default function Impact({ body }: Props) {
  const metrics = body.split('\n\n').filter(Boolean)

  return (
    <section id="impact" className="snap-section min-h-screen flex flex-col mb-2">
      <DrawBox className="flex-1 flex flex-col bg-white overflow-hidden relative" fill>
        <ExhibitHeader num="03" title="PERFORMANCE_METRICS" sub="QUANTIFIED IMPACT · DATA RECORD" />

        {/* 카드 3개가 가로로 전체 높이 분할 */}
        <div className="flex-1 flex min-h-0">
          {metrics.map((m, i) => {
            const lines = m.trim().split('\n')
            const [labelVal, ...rest] = lines
            const [label, value] = (labelVal || '').split(': ')
            return (
              <MetricCard
                key={i}
                label={label?.trim() ?? ''}
                value={value?.trim() ?? ''}
                desc={rest.join('\n').trim()}
                last={i === metrics.length - 1}
              />
            )
          })}
        </div>
        <span className="exhibit-num">03</span>
      </DrawBox>
    </section>
  )
}
