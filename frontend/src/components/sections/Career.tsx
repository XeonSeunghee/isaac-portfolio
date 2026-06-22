import { useEffect, useState, useRef, useMemo, useCallback, Fragment } from 'react'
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

// ── 픽셀 로드맵 ───────────────────────────────────────────────────
const ND = 26  // 노드 크기 px

interface WP { x: number; y: number; face: 'right' | 'left' | 'down' }

function PixelRoadmap({
  entries, hoveredIdx, clickedIdx, onClickEntry,
}: {
  entries: CareerEntry[]
  hoveredIdx: number | null
  clickedIdx: number | null
  onClickEntry: (idx: number) => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pacRef       = useRef<HTMLDivElement>(null)
  const [cw, setCw]  = useState(0)
  const [mouth, setMouth] = useState(true)
  const progressRef  = useRef(0)
  const targetRef    = useRef(0)
  const rafRef       = useRef<number | null>(null)
  const wpsRef       = useRef<WP[]>([])
  const nwiRef       = useRef<number[]>([])   // nodeWaypointIndices

  // 컨테이너 너비 측정
  useEffect(() => {
    const el = containerRef.current; if (!el) return
    setCw(el.offsetWidth)
    const obs = new ResizeObserver(() => setCw(el.offsetWidth))
    obs.observe(el); return () => obs.disconnect()
  }, [])

  // 입 뻐끔
  useEffect(() => {
    const iv = setInterval(() => setMouth(v => !v), 180)
    return () => clearInterval(iv)
  }, [])

  // 언마운트 시 RAF 정리
  useEffect(() => () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current) }, [])

  const N    = entries.length
  const COLS = N <= 2 ? N : N <= 6 ? 3 : 4
  const ROWS = Math.ceil(N / COLS)
  const PAD  = 24
  const ROW_H = 74

  // 노드 위치 계산 (컨테이너 너비 기반 스네이크 배치)
  const nodePos = useMemo(() => {
    if (cw === 0 || N === 0) return []
    const usable = Math.min(COLS, N)
    const step   = usable > 1 ? (cw - 2 * PAD - ND) / (usable - 1) : 0
    return entries.map((_, i) => {
      const row  = Math.floor(i / COLS)
      const pos  = i % COLS
      const ltr  = row % 2 === 0
      const col  = ltr ? pos : (usable - 1 - pos)
      return { x: PAD + col * step, y: PAD + 16 + row * ROW_H, row }
    })
  }, [cw, N, COLS, entries])

  const totalH = PAD + 16 + ROWS * ROW_H + 32   // 32 = label + bottom pad

  // 팩맨 DOM 직접 이동 (React re-render 없이)
  const updatePacDOM = useCallback((progress: number) => {
    const el  = pacRef.current;  if (!el)  return
    const wps = wpsRef.current;  if (!wps.length) return
    const idx = Math.min(Math.max(0, Math.round(progress)), wps.length - 1)
    const wp  = wps[idx]
    el.style.left      = `${wp.x - ND / 2}px`
    el.style.top       = `${wp.y - ND / 2}px`
    el.style.transform =
      wp.face === 'left' ? 'scaleX(-1)' :
      wp.face === 'down' ? 'rotate(90deg)' : 'none'
  }, [])

  // 웨이포인트 빌드 (컨테이너 너비 변경 시 재계산)
  useEffect(() => {
    if (!nodePos.length) return
    const STEP = 3
    const wps: WP[]   = []
    const nwi: number[] = []

    for (let i = 0; i < N; i++) {
      const p  = nodePos[i]
      const cx = p.x + ND / 2, cy = p.y + ND / 2

      if (i === 0) {
        wps.push({ x: cx, y: cy, face: 'right' })
        nwi[0] = 0
      } else {
        const pp  = nodePos[i - 1]
        const pcx = pp.x + ND / 2, pcy = pp.y + ND / 2
        if (pp.row === p.row) {
          // 가로 이동
          const goR  = cx > pcx
          const steps = Math.max(1, Math.ceil(Math.abs(cx - pcx) / STEP))
          for (let s = 1; s <= steps; s++)
            wps.push({ x: pcx + (cx - pcx) * s / steps, y: pcy, face: goR ? 'right' : 'left' })
        } else {
          // 세로 이동 (행 전환)
          const steps = Math.max(1, Math.ceil(Math.abs(cy - pcy) / STEP))
          for (let s = 1; s <= steps; s++)
            wps.push({ x: pcx, y: pcy + (cy - pcy) * s / steps, face: 'down' })
        }
        nwi[i] = wps.length - 1
      }
    }

    wpsRef.current = wps
    nwiRef.current = nwi
    progressRef.current = 0
    targetRef.current   = 0
    updatePacDOM(0)
  }, [nodePos, N, updatePacDOM])

  // 클릭 노드로 애니메이션
  useEffect(() => {
    if (clickedIdx === null) return
    targetRef.current = nwiRef.current[clickedIdx] ?? 0
    if (rafRef.current !== null) return   // 이미 실행 중 → target만 갱신

    const step = () => {
      const cur  = progressRef.current
      const tgt  = targetRef.current
      if (Math.abs(cur - tgt) < 1) {
        progressRef.current = tgt
        updatePacDOM(tgt)
        rafRef.current = null
        return
      }
      const nxt = cur + Math.sign(tgt - cur) * 1.8
      progressRef.current = nxt
      updatePacDOM(nxt)
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
  }, [clickedIdx, updatePacDOM])

  // 경로 세그먼트 렌더링용
  const segs = nodePos.slice(0, -1).map((p, i) => {
    const q = nodePos[i + 1]
    return { p, q, same: p.row === q.row }
  })

  return (
    <div
      ref={containerRef}
      className="border-b-2 border-black shrink-0 bg-white relative"
      style={{ height: cw === 0 ? 80 : totalH }}
    >
      <div className="font-mono text-[9px] opacity-20 uppercase tracking-widest"
           style={{ position: 'absolute', left: PAD, top: 6 }}>
        PIXEL ROADMAP · CLICK NODE OR ROW
      </div>

      {cw > 0 && <>
        {/* 픽셀 점선 경로 */}
        {segs.map((seg, i) => {
          const { p, q, same } = seg
          if (same) {
            const x1 = p.x + ND, x2 = q.x
            return (
              <div key={i} style={{
                position: 'absolute',
                left: Math.min(x1, x2), top: p.y + ND / 2 - 1,
                width: Math.abs(x2 - x1), height: 3,
                background: 'repeating-linear-gradient(to right,#CCFF00 0,#CCFF00 5px,transparent 5px,transparent 10px)',
              }}/>
            )
          } else {
            return (
              <div key={i} style={{
                position: 'absolute',
                left: p.x + ND / 2 - 1, top: p.y + ND,
                width: 3, height: q.y - (p.y + ND),
                background: 'repeating-linear-gradient(to bottom,#CCFF00 0,#CCFF00 5px,transparent 5px,transparent 10px)',
              }}/>
            )
          }
        })}

        {/* 노드 + 라벨 */}
        {entries.map((entry, i) => {
          const p      = nodePos[i]; if (!p) return null
          const active = clickedIdx === i
          const hov    = hoveredIdx === i
          const yr     = entry.period.match(/(\d{4})/)?.[1] ?? `0${i + 1}`
          return (
            <Fragment key={i}>
              {/* 노드 사각형 */}
              <div
                onClick={() => onClickEntry(i)}
                title={entry.role}
                style={{
                  position: 'absolute', left: p.x, top: p.y,
                  width: ND, height: ND, zIndex: 2, cursor: 'pointer',
                  background: active ? '#FF1493' : hov ? '#CCFF00' : '#111',
                  border: `2px solid ${active ? '#FF1493' : '#CCFF00'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.12s, border-color 0.12s',
                }}
              >
                <span style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 8, fontWeight: 900,
                  color: active ? '#fff' : hov ? '#000' : '#CCFF00',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* 연도 라벨 */}
              <div style={{
                position: 'absolute', pointerEvents: 'none',
                left: p.x - 10, top: p.y + ND + 4,
                width: ND + 20, textAlign: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 7, lineHeight: 1.3, letterSpacing: '0.05em',
                color: active ? '#FF1493' : '#000',
                opacity: active ? 1 : hov ? 0.7 : 0.35,
                fontWeight: active ? 900 : 400,
              }}>
                {yr}
              </div>
            </Fragment>
          )
        })}

        {/* 팩맨 (위치는 updatePacDOM이 직접 DOM 조작) */}
        <div ref={pacRef} style={{
          position: 'absolute', zIndex: 5, pointerEvents: 'none',
          willChange: 'left, top, transform',
          // left, top, transform → updatePacDOM 에서 직접 설정
        }}>
          <PacMan open={mouth} size={ND} />
        </div>
      </>}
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
      <DrawBox className="flex-1 flex flex-col bg-white" fill>
        <ExhibitHeader num="02" title="CAREER_LOGS" sub="OPERATIONAL HISTORY · FIELD RECORD" />

        <PixelRoadmap
          entries={entries}
          hoveredIdx={hoveredIdx}
          clickedIdx={clickedIdx}
          onClickEntry={setClickedIdx}
        />

        <div className="flex-1 flex flex-col divide-y-2 divide-black overflow-hidden">
          {entries.map((entry, i) => {
            const isHov     = hoveredIdx === i
            const isClicked = clickedIdx === i
            return (
              <div
                key={i}
                tabIndex={0}
                className="flex-1 grid grid-cols-[130px_1fr] md:grid-cols-[180px_1fr] min-h-[110px] focus:outline-none cursor-pointer"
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
