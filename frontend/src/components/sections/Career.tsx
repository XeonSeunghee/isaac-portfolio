import { useEffect, useState } from 'react'
import DrawBox from '../DrawBox'
import ExhibitHeader from '../ExhibitHeader'

interface CareerEntry {
  period: string
  role: string
  desc: string
  startYM: number
  endYM: number
}

function parseYM(raw: string): number {
  if (!raw || /현재|present|current|now/i.test(raw)) {
    const d = new Date(); return d.getFullYear() * 12 + d.getMonth() + 1
  }
  const full = raw.match(/(\d{4})\.(\d{2})/)
  if (full) return parseInt(full[1]) * 12 + parseInt(full[2])
  const year = raw.match(/(\d{4})/)
  if (year) return parseInt(year[1]) * 12 + 1
  return 0
}

function parseEntry(text: string): CareerEntry {
  const lines = text.trim().split('\n')
  const first = lines[0] || ''
  const sepIdx = first.indexOf(' | ')
  const period = sepIdx >= 0 ? first.slice(0, sepIdx).trim() : ''
  const role   = sepIdx >= 0 ? first.slice(sepIdx + 3).trim() : first.trim()
  const desc   = lines.slice(1).join('\n').trim()
  const parts  = period.split(/\s*[~-]\s*/)
  const startYM = parseYM(parts[0]?.trim() ?? '')
  const endYM   = parseYM(parts[1]?.trim() ?? '') || startYM + 1
  return { period, role, desc, startYM, endYM }
}

// ── Pac-Man 컴포넌트 (핫핑크 · 눈 · 와이드 입) ──────────────────
function PacMan({ open, size = 28 }: { open: boolean; size?: number }) {
  const eyeSize = Math.max(3, Math.round(size * 0.14))
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      {/* 몸체 */}
      <div style={{
        width: '100%', height: '100%',
        background: '#FF1493',
        clipPath: open
          ? 'polygon(50% 50%, 100% 6%, 100% 0%, 0% 0%, 0% 100%, 100% 100%, 100% 94%)'
          : 'polygon(50% 50%, 100% 45%, 100% 0%, 0% 0%, 0% 100%, 100% 55%)',
        transition: 'clip-path 0.06s step-start',
      }}/>
      {/* 눈 */}
      <div style={{
        position: 'absolute',
        width: eyeSize, height: eyeSize,
        background: '#000',
        clipPath: 'circle(50%)',
        top: '16%', left: '28%',
        pointerEvents: 'none',
      }}/>
    </div>
  )
}

// ── Pac-Man 타임라인 ──────────────────────────────────────────────
function PacManTimeline({
  entries, hoveredIdx, clickedIdx, onClickEntry,
}: {
  entries: CareerEntry[]
  hoveredIdx: number | null
  clickedIdx: number | null
  onClickEntry: (idx: number) => void
}) {
  const [mouthOpen, setMouthOpen] = useState(true)

  useEffect(() => {
    const iv = setInterval(() => setMouthOpen(v => !v), 180)
    return () => clearInterval(iv)
  }, [])

  const yms = entries.flatMap(e => [e.startYM, e.endYM]).filter(Boolean)
  if (yms.length === 0) return null

  const minYM = Math.min(...yms)
  const maxYM = Math.max(...yms)
  const range = maxYM - minYM || 1
  const toP   = (ym: number) => ((ym - minYM) / range) * 100

  const minYear = Math.floor(minYM / 12)
  const maxYear = Math.ceil(maxYM / 12)

  // Pac-Man 위치: 클릭 항목 끝 지점, 기본은 타임라인 시작
  const pacPct = clickedIdx !== null ? toP(entries[clickedIdx].endYM) : 0

  const PELLETS = 22

  return (
    <div className="border-b-2 border-black px-6 pt-4 pb-5 shrink-0 bg-white">
      <div className="font-mono text-[9px] opacity-25 uppercase tracking-widest mb-3">
        PACMAN TIMELINE · {minYear} — {maxYear} · CLICK ROW TO EAT
      </div>

      {/* 트랙 */}
      <div className="relative" style={{ height: 46 }}>
        {/* 배경 트랙선 */}
        <div style={{ position: 'absolute', top: '38%', left: 0, right: 0, height: 1, background: 'rgba(0,0,0,0.1)' }}/>

        {/* 코인 (금색 원) */}
        {Array.from({ length: PELLETS }, (_, i) => {
          const pct   = (i / (PELLETS - 1)) * 100
          const eaten = pct < pacPct - 1
          return (
            <div key={i} style={{
              position: 'absolute',
              left: `${pct}%`,
              top: '40%',
              width: eaten ? 0 : 8,
              height: eaten ? 0 : 8,
              background: '#111',
              clipPath: 'circle(50%)',
              transform: 'translate(-50%, -50%)',
              transition: 'width 0.15s, height 0.15s',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ width: '58%', height: '58%', background: '#FFD700', clipPath: 'circle(50%)', flexShrink: 0 }}/>
            </div>
          )
        })}

        {/* 직업 기간 바 — 클릭 가능한 미니맵 바 */}
        {entries.map((e, i) => {
          const left     = toP(e.startYM)
          const width    = Math.max(toP(e.endYM) - left, 2)
          const isActive = clickedIdx === i
          const isHov    = hoveredIdx === i
          return (
            <div
              key={i}
              onClick={() => onClickEntry(i)}
              title={e.role}
              style={{
                position: 'absolute',
                left: `${left}%`,
                width: `${width}%`,
                height: isActive ? 5 : 3,
                top: '68%',
                background: isActive ? '#FF1493' : isHov ? '#000' : '#CCFF00',
                opacity: clickedIdx !== null && !isActive && !isHov ? 0.25 : 0.85,
                cursor: 'pointer',
                transition: 'all 0.18s',
              }}
            />
          )
        })}

        {/* 시작 포인트 마커 — 클릭 가능 */}
        {entries.map((e, i) => {
          const isActive = clickedIdx === i
          const isHov    = hoveredIdx === i
          return (
            <div
              key={i}
              onClick={() => onClickEntry(i)}
              style={{
                position: 'absolute',
                left: `${toP(e.startYM)}%`,
                top: '68%',
                width: isActive || isHov ? 9 : 6,
                height: isActive || isHov ? 9 : 6,
                background: isActive ? '#FF1493' : isHov ? '#000' : '#fff',
                border: `2px solid ${isActive ? '#FF1493' : isHov ? '#000' : '#CCFF00'}`,
                cursor: 'pointer',
                transform: 'translate(-50%, -50%)',
                transition: 'all 0.15s',
              }}
            />
          )
        })}

        {/* Pac-Man */}
        <div style={{
          position: 'absolute',
          left: `${pacPct}%`,
          top: '40%',
          transform: 'translate(-50%, -50%)',
          transition: 'left 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}>
          <PacMan open={mouthOpen} size={28} />
        </div>
      </div>

      {/* 연도 레이블 */}
      <div className="relative mt-1" style={{ height: 14 }}>
        {Array.from({ length: maxYear - minYear + 1 }, (_, i) => {
          const year = minYear + i
          const pct  = toP(year * 12 + 1)
          return (
            <span key={year} style={{
              position: 'absolute', left: `${pct}%`,
              fontSize: 8, fontFamily: 'JetBrains Mono, monospace',
              opacity: 0.22, transform: 'translateX(-50%)', top: 0,
              whiteSpace: 'nowrap',
            }}>{year}</span>
          )
        })}
      </div>
    </div>
  )
}

interface Props { body: string }

export default function Career({ body }: Props) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [clickedIdx, setClickedIdx] = useState<number | null>(null)
  const entries = body.split('\n\n').filter(Boolean).map(parseEntry)

  return (
    <section id="career" className="snap-section min-h-screen flex flex-col mb-2">
      <DrawBox className="flex-1 flex flex-col bg-white overflow-hidden" fill>
        <ExhibitHeader num="02" title="CAREER_LOGS" sub="OPERATIONAL HISTORY · FIELD RECORD" />

        <PacManTimeline
          entries={entries}
          hoveredIdx={hoveredIdx}
          clickedIdx={clickedIdx}
          onClickEntry={setClickedIdx}
        />

        <div className="flex-1 flex flex-col divide-y-2 divide-black min-h-0">
          {entries.map((entry, i) => {
            const isHov     = hoveredIdx === i
            const isClicked = clickedIdx === i
            return (
              <div
                key={i}
                tabIndex={0}
                className="flex-1 grid grid-cols-[130px_1fr] md:grid-cols-[180px_1fr] min-h-0 focus:outline-none cursor-pointer"
                style={{
                  background: isClicked ? 'rgba(255,20,147,0.05)' : isHov ? 'rgba(204,255,0,0.06)' : 'transparent',
                  transform: isHov ? 'scale(1.012)' : 'scale(1)',
                  zIndex: isHov ? 10 : 0,
                  position: 'relative',
                  transition: 'transform 0.2s cubic-bezier(0.16,1,0.3,1), background 0.15s',
                  borderLeft: isClicked ? '4px solid #FF1493' : isHov ? '4px solid #CCFF00' : '4px solid transparent',
                }}
                onClick={() => setClickedIdx(i)}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(i)}
                onBlur={() => setHoveredIdx(null)}
              >
                {/* 좌: 기간 + 번호 */}
                <div className="border-r-2 border-black px-4 py-4 flex flex-col gap-2 justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-black tracking-widest mb-2 transition-colors duration-150"
                         style={{ color: isHov ? '#CCFF00' : '#000' }}>
                      ENTRY_{String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="font-mono text-[13px] leading-relaxed whitespace-pre-line transition-all duration-150"
                         style={{ opacity: isHov ? 1 : 0.6, fontWeight: isHov ? 700 : 400 }}>
                      {entry.period}
                    </div>
                  </div>
                  <div style={{
                    height: 2,
                    background: '#CCFF00',
                    width: isHov ? '100%' : '1rem',
                    transition: 'width 0.3s cubic-bezier(0.16,1,0.3,1)',
                  }}/>
                </div>

                {/* 우: 직책 + 설명 */}
                <div className="px-5 py-4 flex flex-col justify-center gap-2 overflow-hidden">
                  <div className="flex items-baseline gap-2">
                    {isHov && (
                      <span className="font-mono font-black text-accent text-[0.85em] shrink-0">→</span>
                    )}
                    <h4 className="font-mono font-black leading-tight text-[clamp(1rem,2.2vw,1.4rem)]">
                      {entry.role}
                    </h4>
                  </div>
                  <p className="font-mono leading-relaxed opacity-70 whitespace-pre-line
                                text-[clamp(0.8rem,1.3vw,0.95rem)] line-clamp-4">
                    {entry.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </DrawBox>
    </section>
  )
}
