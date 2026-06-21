import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'

const NAV_ITEMS = [
  { id: 'about',   label: 'ABOUT',   num: '01' },
  { id: 'career',  label: 'CAREER',  num: '02' },
  { id: 'impact',  label: 'IMPACT',  num: '03' },
  { id: 'skills',  label: 'SKILLS',  num: '04' },
  { id: 'contact', label: 'CONTACT', num: '05' },
]

export default function Sidebar() {
  const active = useActiveSection()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handler = () => {
      const doc = document.documentElement
      const h = doc.scrollHeight - doc.clientHeight
      setProgress(h > 0 ? doc.scrollTop / h : 0)
    }
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-white border-r-2 border-black z-40">
      {/* Identity */}
      <div className="p-6 border-b-2 border-black">
        <h1 className="font-mono text-xl font-black leading-tight tracking-tight">ISAAC KIM</h1>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-50 mt-1">
          AI_SYSTEMS_ENGINEER
        </p>
      </div>

      {/* Exhibition label */}
      <div className="px-6 py-2 border-b-2 border-black bg-black">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          ◈ EXHIBITION MAP
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-grow flex flex-col">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={[
                'sidebar-link flex items-center gap-3 px-6 py-5',
                'font-mono text-xs font-bold uppercase tracking-widest',
                'border-b border-black/10 group',
                isActive ? 'active bg-accent/10' : 'hover:bg-gray-50',
              ].join(' ')}
            >
              <span
                className={[
                  'font-mono text-[10px] w-6 transition-all duration-300',
                  isActive ? 'text-black font-black' : 'text-black/30',
                ].join(' ')}
              >
                {item.num}
              </span>
              <span
                className={[
                  'transition-all duration-200',
                  isActive ? 'text-black font-black' : 'text-black/60 group-hover:text-black',
                ].join(' ')}
              >
                {item.label}
              </span>
              {isActive && (
                <span className="ml-auto font-mono text-[10px] text-accent">←</span>
              )}
            </a>
          )
        })}
      </nav>

      {/* Scroll progress */}
      <div className="p-6 border-t-2 border-black">
        <div className="flex justify-between font-mono text-[10px] opacity-50 mb-2">
          <span>SCROLL DEPTH</span>
          <span className="font-black text-black opacity-100">{Math.round(progress * 100)}%</span>
        </div>
        <div className="h-[3px] bg-black/10 w-full">
          <div
            className="h-full bg-accent transition-all duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="flex justify-between font-mono text-[10px] opacity-40 mt-4">
          <span>SYS: STABLE</span>
          <span>v1.0</span>
        </div>
      </div>
    </aside>
  )
}
