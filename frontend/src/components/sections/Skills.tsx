import { useState } from 'react'
import { createPortal } from 'react-dom'
import DrawBox from '../DrawBox'
import ExhibitHeader from '../ExhibitHeader'

// 8×8 pixel art (1=lime, 0=off)
const ICONS: Record<string, number[][]> = {
  python: [
    [0,0,1,1,1,0,0,0],[0,1,0,0,0,1,0,0],[0,1,0,0,0,0,0,0],[0,1,1,1,1,0,0,0],
    [0,0,0,0,0,1,0,0],[0,0,0,0,0,1,0,0],[0,1,0,0,0,1,0,0],[0,0,1,1,1,0,0,0],
  ],
  pytorch: [
    [0,0,0,1,0,0,0,0],[0,0,1,1,0,0,0,0],[0,1,1,1,1,0,0,0],[0,1,1,0,1,1,0,0],
    [1,1,0,0,0,1,0,0],[1,1,0,0,0,1,1,0],[0,1,1,0,1,1,0,0],[0,0,1,1,1,0,0,0],
  ],
  transformers: [
    [1,0,1,0,1,0,1,0],[1,1,1,1,1,1,1,0],[0,0,1,0,1,0,0,0],[0,0,1,0,1,0,0,0],
    [0,0,1,1,1,0,0,0],[0,0,0,1,0,0,0,0],[0,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  huggingface: [
    [0,0,1,1,1,1,0,0],[0,1,0,0,0,0,1,0],[1,0,0,1,1,0,0,1],[1,0,1,0,0,1,0,1],
    [1,0,0,0,0,0,0,1],[0,1,0,1,1,0,1,0],[0,0,1,0,0,1,0,0],[0,0,0,1,1,0,0,0],
  ],
  langchain: [
    [0,1,1,0,0,0,0,0],[1,0,0,1,0,0,0,0],[1,0,1,1,1,0,0,0],[1,0,0,1,0,1,0,0],
    [0,1,1,0,0,1,0,0],[0,0,0,1,0,0,1,0],[0,0,0,0,1,0,1,0],[0,0,0,0,0,1,1,0],
  ],
  openai: [
    [0,0,1,1,1,0,0,0],[0,1,0,0,0,1,0,0],[1,0,1,0,0,0,1,0],[1,0,0,1,0,0,1,0],
    [1,0,0,0,1,0,1,0],[1,0,0,0,0,1,1,0],[0,1,0,0,0,1,0,0],[0,0,1,1,1,0,0,0],
  ],
  fastapi: [
    [0,0,1,1,0,0,0,0],[0,1,1,0,0,0,0,0],[1,1,1,1,0,0,0,0],[0,1,1,1,1,0,0,0],
    [0,0,0,1,1,1,0,0],[0,0,0,0,1,1,0,0],[0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0],
  ],
  react: [
    [0,0,0,1,0,0,0,0],[0,1,0,0,0,1,0,0],[1,0,1,0,1,0,1,0],[0,0,0,1,0,0,0,0],
    [1,0,1,0,1,0,1,0],[0,1,0,0,0,1,0,0],[0,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  typescript: [
    [1,1,1,0,0,1,1,0],[0,1,0,0,1,0,0,0],[0,1,0,0,1,1,1,0],[0,1,0,0,1,0,0,0],
    [0,1,0,0,1,1,1,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  tailwind: [
    [0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0],[1,1,1,0,1,1,1,0],[0,0,1,1,1,0,1,0],
    [0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  threejs: [
    [0,0,1,1,1,0,0,0],[0,1,0,0,0,1,0,0],[1,0,1,0,1,0,1,0],[1,0,0,0,0,0,1,0],
    [1,0,1,0,1,0,1,0],[0,1,0,0,0,1,0,0],[0,0,1,1,1,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  docker: [
    [0,0,0,0,0,0,0,0],[0,1,0,1,0,1,0,0],[1,1,1,1,1,1,1,0],[1,0,0,0,0,0,1,0],
    [1,0,0,0,0,0,1,0],[1,1,1,1,1,1,1,0],[0,0,0,1,0,0,0,0],[0,0,0,0,1,1,1,0],
  ],
  postgresql: [
    [0,1,1,1,0,1,1,0],[1,0,0,0,1,0,0,1],[1,0,0,0,1,0,0,1],[1,0,0,0,1,0,0,0],
    [1,1,1,1,1,0,0,0],[0,0,1,0,1,0,0,0],[0,0,1,0,1,0,0,0],[0,0,1,0,0,0,0,0],
  ],
  sqlite: [
    [1,1,1,1,1,1,1,0],[1,0,0,0,0,0,0,0],[1,1,1,1,1,0,0,0],[0,0,0,0,1,0,0,0],
    [0,0,0,0,1,0,0,0],[1,0,0,0,1,0,0,0],[0,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  git: [
    [0,0,1,0,0,1,0,0],[0,1,1,1,0,1,0,0],[0,0,1,0,0,1,0,0],[0,0,1,0,1,0,0,0],
    [0,0,0,1,1,0,0,0],[0,0,0,0,1,0,0,0],[0,0,0,1,1,1,0,0],[0,0,0,0,0,0,0,0],
  ],
  aws: [
    [0,0,1,1,0,0,0,0],[0,1,1,1,1,0,0,0],[1,1,1,1,1,1,0,0],[1,1,1,1,1,1,0,0],
    [0,0,0,0,0,0,0,0],[0,1,0,1,0,1,0,0],[1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0],
  ],
  linux: [
    [0,0,1,1,0,0,0,0],[0,0,1,1,0,0,0,0],[0,1,1,1,1,0,0,0],[1,0,1,1,0,1,0,0],
    [1,1,1,1,1,1,0,0],[0,1,0,0,1,0,0,0],[0,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  vercel: [
    [0,0,0,1,0,0,0,0],[0,0,1,0,1,0,0,0],[0,1,0,0,0,1,0,0],[1,0,0,0,0,0,1,0],
    [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
  ],
  cuda: [
    [1,1,1,1,1,1,1,0],[1,0,0,0,0,0,0,0],[1,0,1,1,1,0,0,0],[1,0,1,0,1,0,0,0],
    [1,0,1,1,1,0,0,0],[1,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0],
  ],
  sqlalchemy: [
    [1,1,1,1,1,1,1,0],[1,0,0,0,0,0,1,0],[1,0,1,1,1,0,1,0],[1,0,1,0,1,0,1,0],
    [1,0,1,1,1,0,1,0],[1,0,0,0,0,0,1,0],[1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0],
  ],
  default: [
    [0,0,0,1,0,0,0,0],[0,0,1,1,1,0,0,0],[0,1,0,0,0,1,0,0],[1,0,0,1,0,0,1,0],
    [1,0,0,1,0,0,1,0],[0,1,0,0,0,1,0,0],[0,0,1,1,1,0,0,0],[0,0,0,1,0,0,0,0],
  ],
}

function getIcon(name: string): number[][] {
  const tokens = name.toLowerCase().split(/[\s/,._-]+/).map(t => t.replace(/[^a-z0-9]/g, ''))
  for (const token of tokens) {
    if (ICONS[token]) return ICONS[token]
    for (const [key, icon] of Object.entries(ICONS)) {
      if (key === 'default') continue
      if (token.length >= 3 && (token.includes(key) || key.includes(token))) return icon
    }
  }
  return ICONS['default']
}

function PixelArt({ grid, cellSize = 4 }: { grid: number[][], cellSize?: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(8, ${cellSize}px)`, gap: '1px', flexShrink: 0 }}>
      {grid.flat().map((px, i) => (
        <div key={i} style={{ width: cellSize, height: cellSize, background: px ? '#CCFF00' : 'rgba(0,0,0,0.08)' }} />
      ))}
    </div>
  )
}

function CategoryColumn({ cat, items, borderClass }: { cat: string; items: string[]; borderClass: string }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [tipRect, setTipRect] = useState<DOMRect | null>(null)

  const onEnter = (item: string, e: React.MouseEvent<HTMLLIElement>) => {
    setHovered(item)
    setTipRect(e.currentTarget.getBoundingClientRect())
  }
  const onLeave = () => { setHovered(null); setTipRect(null) }

  return (
    <div className={`flex flex-col p-6 md:p-8 group hover:bg-gray-50/60 transition-colors ${borderClass}`}>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 bg-accent shrink-0" />
        <h5 className="font-mono text-[13px] font-black uppercase tracking-widest">{cat}</h5>
      </div>

      <ul className="flex-1 flex flex-col justify-around font-mono text-[clamp(0.8rem,1.2vw,0.95rem)]">
        {items.map((item, j) => (
          <li
            key={j}
            className="flex items-center gap-2 py-1 group/item border-b border-black/5 last:border-0"
            onMouseEnter={(e) => onEnter(item.trim(), e)}
            onMouseLeave={onLeave}
          >
            <span className="text-accent font-black inline-block shrink-0 text-[10px] transition-transform duration-100 group-hover/item:scale-125">
              [■]
            </span>
            <span className={`leading-tight transition-all duration-100 ${hovered === item.trim() ? 'font-black' : ''}`}>
              {item.trim()}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 h-[2px] bg-black/8 group-hover:bg-accent transition-colors duration-200" />

      {/* 포털 툴팁: overflow-hidden 밖에 렌더링 */}
      {hovered && tipRect && createPortal(
        <div
          style={{
            position: 'fixed',
            top: tipRect.bottom + 8,
            left: tipRect.left + tipRect.width / 2,
            transform: 'translateX(-50%)',
            zIndex: 9999,
            pointerEvents: 'none',
            background: '#ffffff',
            border: '2px solid #000000',
            padding: '14px 18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          <PixelArt grid={getIcon(hovered)} cellSize={10} />
          <span style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.45, whiteSpace: 'nowrap' }}>
            {hovered}
          </span>
        </div>,
        document.body
      )}
    </div>
  )
}

interface Props { body: string }

export default function Skills({ body }: Props) {
  const categories = body.split('\n').filter(Boolean).map((line) => {
    const [cat, items] = line.split(': ')
    return { cat: cat?.trim() ?? '', items: items?.split(', ') ?? [] }
  })

  const getBorderClass = (i: number, total: number) => {
    const mobLastCol = (i + 1) % 2 === 0
    const mobLastRow = i >= total - 2
    const desktopLast = i === total - 1
    return [
      !mobLastCol ? 'border-r-2 border-black' : '',
      !mobLastRow ? 'border-b-2 border-black' : '',
      !desktopLast ? 'lg:border-r-2 lg:border-black' : 'lg:border-r-0',
      'lg:border-b-0',
    ].filter(Boolean).join(' ')
  }

  return (
    <section id="skills" className="snap-section min-h-screen flex flex-col mb-2">
      <DrawBox className="flex-1 flex flex-col bg-white overflow-hidden relative" fill>
        <ExhibitHeader num="04" title="TECHNICAL_STACK" sub="INVENTORY · CAPABILITIES · TOOLS" />
        <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 min-h-0">
          {categories.map(({ cat, items }, i) => (
            <CategoryColumn key={i} cat={cat} items={items} borderClass={getBorderClass(i, categories.length)} />
          ))}
        </div>
        <span className="exhibit-num">04</span>
      </DrawBox>
    </section>
  )
}
