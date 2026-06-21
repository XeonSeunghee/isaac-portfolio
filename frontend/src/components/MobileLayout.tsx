import { useRef, useState, useEffect, type ReactNode } from 'react'
import type { Section } from '../types/api'
import About   from './sections/About'
import Career  from './sections/Career'
import Impact  from './sections/Impact'
import Skills  from './sections/Skills'
import Contact from './sections/Contact'

// ── 모바일 Hero 슬라이드 ────────────────────────────────────────────
function MobileHero() {
  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      {/* 상태 뱃지 */}
      <div className="px-5 pt-5">
        <div className="inline-flex items-center gap-2 bg-accent border-2 border-black px-3 py-1">
          <span className="w-2 h-2 bg-black animate-pulse" />
          <span className="font-mono text-[10px] font-black uppercase tracking-widest">
            STATUS: AVAILABLE FOR WORK
          </span>
        </div>
      </div>

      {/* 타이틀 */}
      <div className="flex-1 flex flex-col justify-center px-5 py-6">
        <div className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-40 mb-3">
          ISAAC_KIM // AI_SYSTEMS_ENGINEER
        </div>
        <h1 className="font-mono font-black leading-[0.88] tracking-tighter mb-6"
            style={{ fontSize: 'clamp(2.4rem, 12vw, 3.8rem)' }}>
          ENGINEERING<br />INTELLIGENCE<br /><span className="text-accent">AT SCALE</span>
        </h1>
        <p className="font-mono text-[13px] leading-relaxed opacity-70 border-l-4 border-accent pl-3 mb-8">
          고밀도 신경망 아키텍처와 자동화 추론<br />
          프레임워크 전문. 차세대 머신 인텔리전스를<br />
          임상적 정밀도로 구축합니다.
        </p>
        <div className="flex flex-col gap-3">
          <a href="#contact"
             className="bg-accent border-2 border-black px-5 py-3 font-mono text-[11px] font-black uppercase tracking-widest text-center"
          >INITIATE_CONTACT →</a>
          <button
             className="bg-white border-2 border-black px-5 py-3 font-mono text-[11px] font-black uppercase tracking-widest"
          >VIEW_ARCHIVES</button>
        </div>
      </div>

      {/* 하단 메타 */}
      <div className="flex justify-between items-center px-5 py-3 border-t-2 border-black">
        <div className="font-mono text-[9px] opacity-30 uppercase tracking-widest">SWIPE → EXPLORE</div>
        <div className="font-mono text-[9px] text-accent font-black">↓</div>
      </div>
    </div>
  )
}

// ── 슬라이드 정의 ───────────────────────────────────────────────────
interface SlideDefinition {
  id:      string
  num:     string
  label:   string
}

const SLIDE_DEFS: SlideDefinition[] = [
  { id: 'hero',    num: '00', label: 'HOME'    },
  { id: 'about',   num: '01', label: 'ABOUT'   },
  { id: 'career',  num: '02', label: 'CAREER'  },
  { id: 'impact',  num: '03', label: 'IMPACT'  },
  { id: 'skills',  num: '04', label: 'SKILLS'  },
  { id: 'contact', num: '05', label: 'CONTACT' },
]

// ── 슬라이드 콘텐츠 래퍼 ────────────────────────────────────────────
function SlideContent({
  slideId, get,
}: {
  slideId: string
  get: (key: string) => Section
}) {
  switch (slideId) {
    case 'hero':    return <MobileHero />
    case 'about':   return <About   body={get('about').body}   />
    case 'career':  return <Career  body={get('career').body}  />
    case 'impact':  return <Impact  body={get('impact').body}  />
    case 'skills':  return <Skills  body={get('skills').body}  />
    case 'contact': return <Contact body={get('contact').body} />
    default:        return null
  }
}

// ── MobileLayout ─────────────────────────────────────────────────────
interface Props {
  get: (key: string) => Section
}

export default function MobileLayout({ get }: Props) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [current,  setCurrent]  = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  // 현재 슬라이드 추적
  const onScroll = () => {
    const el = carouselRef.current
    if (!el) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    setCurrent(idx)
  }

  // 슬라이드 이동
  const goTo = (idx: number) => {
    const el = carouselRef.current
    if (!el) return
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' })
    setMenuOpen(false)
  }

  // 버튼 네비게이션
  const prev = () => goTo(Math.max(0, current - 1))
  const next = () => goTo(Math.min(SLIDE_DEFS.length - 1, current + 1))

  // 메뉴 열릴 때 스크롤 잠금
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const slide = SLIDE_DEFS[current]

  return (
    <div className="fixed inset-0 flex flex-col bg-white" style={{ zIndex: 1 }}>

      {/* ── Header ───────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-4 bg-white border-b-2 border-black shrink-0"
              style={{ height: 48 }}>
        <div className="font-mono font-black text-[13px] tracking-tight">ISAAC_KIM</div>
        <div className="flex items-center gap-3">
          {/* 슬라이드 카운터 */}
          <span className="font-mono text-[10px] opacity-40 tabular-nums">
            {slide.num} / {String(SLIDE_DEFS.length - 1).padStart(2, '0')}
          </span>
          {/* 햄버거 */}
          <button
            onClick={() => setMenuOpen(true)}
            className="border-2 border-black font-mono font-black flex items-center justify-center transition-colors hover:bg-accent"
            style={{ width: 32, height: 32, fontSize: 18, lineHeight: 1 }}
            aria-label="메뉴 열기"
          >≡</button>
        </div>
      </header>

      {/* ── Carousel ─────────────────────────────────────────────── */}
      <div
        ref={carouselRef}
        onScroll={onScroll}
        className="flex-1 flex min-h-0"
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch' as never,
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}
      >
        {SLIDE_DEFS.map((def) => (
          <div
            key={def.id}
            className="flex-shrink-0 overflow-y-auto overflow-x-hidden"
            style={{
              width: '100vw',
              height: '100%',
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',
            }}
          >
            <SlideContent slideId={def.id} get={get} />
          </div>
        ))}
      </div>

      {/* ── Bottom Bar ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 bg-white border-t-2 border-black shrink-0"
           style={{ height: 44 }}>
        {/* 현재 섹션 이름 */}
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-50 min-w-[60px]">
          {slide.label}
        </div>

        {/* 도트 인디케이터 */}
        <div className="flex items-center gap-1">
          {SLIDE_DEFS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={SLIDE_DEFS[i].label}
              style={{
                height: 6,
                width: current === i ? 18 : 6,
                background: current === i ? '#CCFF00' : 'rgba(0,0,0,0.2)',
                border: current === i ? '1.5px solid #000' : '1.5px solid rgba(0,0,0,0.2)',
                transition: 'width 0.25s cubic-bezier(0.16,1,0.3,1), background 0.2s',
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        {/* 좌우 화살표 */}
        <div className="flex items-center gap-1 min-w-[60px] justify-end">
          <button
            onClick={prev}
            disabled={current === 0}
            className="border-2 border-black font-mono font-black flex items-center justify-center disabled:opacity-20 hover:bg-accent transition-colors"
            style={{ width: 26, height: 26, fontSize: 12 }}
          >‹</button>
          <button
            onClick={next}
            disabled={current === SLIDE_DEFS.length - 1}
            className="border-2 border-black font-mono font-black flex items-center justify-center disabled:opacity-20 hover:bg-accent transition-colors"
            style={{ width: 26, height: 26, fontSize: 12 }}
          >›</button>
        </div>
      </div>

      {/* ── Hamburger Menu Drawer ──────────────────────────────── */}
      {menuOpen && (
        <div
          className="fixed inset-0 flex"
          style={{ zIndex: 200 }}
        >
          {/* 배경 딤 */}
          <div
            className="flex-1 bg-black/60"
            onClick={() => setMenuOpen(false)}
          />

          {/* 메뉴 패널 */}
          <div className="flex flex-col bg-white border-l-2 border-black"
               style={{ width: 260 }}>

            {/* 패널 헤더 */}
            <div className="flex items-center justify-between px-5 border-b-2 border-black"
                 style={{ height: 48 }}>
              <span className="font-mono font-black text-sm uppercase tracking-widest">MENU</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="border-2 border-black font-mono font-black flex items-center justify-center hover:bg-accent transition-colors"
                style={{ width: 32, height: 32, fontSize: 14 }}
              >✕</button>
            </div>

            {/* 네비게이션 아이템 */}
            <nav className="flex-1 flex flex-col overflow-y-auto">
              {SLIDE_DEFS.map((def, i) => {
                const isActive = current === i
                return (
                  <button
                    key={def.id}
                    onClick={() => goTo(i)}
                    className="flex items-center gap-3 px-5 border-b border-black/8 text-left"
                    style={{
                      height: 56,
                      background: isActive ? 'rgba(204,255,0,0.08)' : 'transparent',
                      borderLeft: isActive ? '4px solid #CCFF00' : '4px solid transparent',
                    }}
                  >
                    <span className="font-mono text-[10px] tabular-nums"
                          style={{ opacity: isActive ? 1 : 0.3, fontWeight: isActive ? 900 : 400 }}>
                      {def.num}
                    </span>
                    <span className="font-mono text-sm uppercase tracking-widest"
                          style={{ fontWeight: isActive ? 900 : 600, opacity: isActive ? 1 : 0.6 }}>
                      {def.label}
                    </span>
                    {isActive && (
                      <span className="ml-auto font-mono text-[10px] font-black text-accent">←</span>
                    )}
                  </button>
                )
              })}
            </nav>

            {/* 패널 푸터 */}
            <div className="px-5 py-4 border-t-2 border-black bg-black">
              <div className="font-mono text-[9px] text-accent uppercase tracking-widest mb-1">
                ISAAC KIM // v1.0.0
              </div>
              <div className="font-mono text-[9px] text-white/50">
                seunghee.jn@gmail.com
              </div>
              <div className="flex gap-4 mt-3">
                <a href="https://github.com/XeonSeunghee/isaac-portfolio"
                   className="font-mono text-[9px] text-white/60 uppercase tracking-widest"
                   target="_blank" rel="noopener noreferrer">
                  GitHub →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
