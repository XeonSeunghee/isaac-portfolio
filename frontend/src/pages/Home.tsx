import { useState, useEffect } from 'react'
import api from '../api/client'
import { Section } from '../types/api'
import Sidebar from '../components/Sidebar'
import MobileLayout from '../components/MobileLayout'
import CursorFollower from '../components/CursorFollower'
import DrawBox from '../components/DrawBox'
import About   from '../components/sections/About'
import Career  from '../components/sections/Career'
import Impact  from '../components/sections/Impact'
import Skills  from '../components/sections/Skills'
import Contact from '../components/sections/Contact'

const FALLBACK: Record<string, Section> = {
  about:   { id: 1, key: 'about',   title: 'ABOUT',   body: '로딩 중...', updated_at: '' },
  career:  { id: 2, key: 'career',  title: 'CAREER',  body: '',           updated_at: '' },
  impact:  { id: 3, key: 'impact',  title: 'IMPACT',  body: '',           updated_at: '' },
  skills:  { id: 4, key: 'skills',  title: 'SKILLS',  body: '',           updated_at: '' },
  contact: { id: 5, key: 'contact', title: 'CONTACT', body: '',           updated_at: '' },
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  )
  useEffect(() => {
    const mql = window.matchMedia(query)
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [query])
  return matches
}

export default function Home() {
  const [sections, setSections] = useState<Record<string, Section>>(FALLBACK)
  const isMobile = useMediaQuery('(max-width: 767px)')

  useEffect(() => {
    api.get<Section[]>('/sections').then((res) => {
      const map: Record<string, Section> = {}
      res.data.forEach((s) => { map[s.key] = s })
      setSections(map)
    }).catch(() => {})
  }, [])

  const get = (key: string) => sections[key] ?? FALLBACK[key]

  // ── 모바일: 가로 스와이프 캐러셀 ──────────────────────────────────
  if (isMobile) {
    return <MobileLayout get={get} />
  }

  // ── 데스크탑: 세로 스크롤 ────────────────────────────────────────
  return (
    <div className="flex min-h-screen bg-white text-black font-mono">
      <CursorFollower />
      <Sidebar />

      <main className="flex-grow md:ml-64 px-3 md:px-4 py-3 retro-grid flex flex-col gap-2">

        {/* ── Hero ── */}
        <DrawBox className="snap-section min-h-screen flex flex-col bg-white" fill>
          <div className="flex justify-between items-center px-6 py-3 border-b-2 border-black text-[10px] font-mono uppercase tracking-widest opacity-40">
            <span>SUBJECT: ISAAC_KIM // V1.0.0</span>
            <span>SYS: STABLE · PORT: 8000</span>
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 md:px-12 py-8">
            <h1 className="font-mono font-black leading-[0.9] tracking-tighter mb-6
                           text-[clamp(2.5rem,9vw,6.5rem)]">
              AI_SYSTEMS<br />ENGINEER
            </h1>
            <p className="font-mono border-l-4 border-accent pl-4 mb-8 leading-relaxed opacity-80
                          text-[clamp(0.9rem,1.6vw,1.15rem)] max-w-md">
              고밀도 신경망 아키텍처와 자동화 추론 프레임워크 전문.<br />
              차세대 머신 인텔리전스의 근간을 임상적 정밀도로 구축합니다.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact"
                className="bg-accent border-2 border-black px-6 py-3 font-mono text-xs font-black uppercase hover:bg-black hover:text-accent transition-colors duration-100">
                INITIATE_CONTACT →
              </a>
              <a href="#career"
                className="bg-white border-2 border-black px-6 py-3 font-mono text-xs font-black uppercase hover:bg-accent transition-colors duration-100">
                VIEW_ARCHIVES
              </a>
            </div>
          </div>

          <div className="flex justify-between items-center px-6 py-3 border-t-2 border-black text-[10px] font-mono uppercase tracking-widest">
            <span className="opacity-30">SCROLL TO EXPLORE</span>
            <span className="text-accent animate-bounce">↓</span>
          </div>
        </DrawBox>

        <About   body={get('about').body}   />
        <Career  body={get('career').body}  />
        <Impact  body={get('impact').body}  />
        <Skills  body={get('skills').body}  />
        <Contact body={get('contact').body} />

        <footer className="flex flex-col md:flex-row justify-between items-center py-4 gap-2 border-t-2 border-black bg-white px-6">
          <div className="font-mono text-xs font-black uppercase">ISAAC KIM [V1.0.0]</div>
          <div className="flex gap-6">
            <a href="https://github.com/XeonSeunghee/isaac-portfolio"
               target="_blank" rel="noopener noreferrer"
               className="font-mono text-xs hover:text-accent transition-colors">GitHub</a>
            <a href="#" className="font-mono text-xs hover:text-accent transition-colors">LinkedIn</a>
            <a href="/admin" className="font-mono text-xs opacity-30 hover:opacity-100 transition-opacity">Admin</a>
          </div>
          <div className="font-mono text-[10px] opacity-50">©2026 ALL RIGHTS RESERVED</div>
        </footer>
      </main>
    </div>
  )
}
