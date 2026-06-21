import { useState, useCallback, useEffect, useRef } from 'react'
import IsometricScene from '../three/IsometricScene'
import DrawBox from '../DrawBox'
import ExhibitHeader from '../ExhibitHeader'

// ── 로봇 말풍선 대사 ─────────────────────────────────────────────────
const DIALOGUES = [
  "안녕! 저는 Isaac이 Three.js로 만든 로봇이에요! ✦",
  "PyTorch랑 Transformers로 학습됐어요! 그래서 이렇게 멋진 건가요?",
  "FastAPI가 제 두뇌예요! Railway에 배포됐다구요!",
  "LLM 파인튜닝 경험이 있어요! 저도 언젠가 업그레이드될 수 있을까요? ✦",
  "RAG 시스템으로 이력서 Q&A 챗봇도 있어요! 아래에 있을 거예요!",
  "LangChain이 제 신경망을 연결해줬어요! 기억은 PostgreSQL에 저장되고요! ✦",
  "Isaac이 고려대 졸업했어요! 저는 학교도 없지만 열심히 bob하고 있어요!",
  "형광연두 가슴 패널이 제 심장이에요! #CCFF00 색이라고요! ✦",
  "저기 신경망 노드들 보여요? 다 Isaac이 설계했어요! 대단하죠!",
  "안테나 더 길게 해달라고 했는데 Isaac이 0.35 높이로만 만들어줬어요...",
  "드래그하면 저를 360° 볼 수 있어요! 어느 각도에서 봐도 괜찮죠! ✦",
  "SQLAlchemy로 DB를 다뤄요! SQLite에서 PostgreSQL까지 척척이에요!",
  "Vercel에 프론트가 배포됐어요! 빠르죠! ✦",
  "CUDA로 GPU 학습도 했어요! 뜨겁겠다... 저는 항상 시원해요!",
  "AI 엔지니어 포트폴리오 구경하러 오셨군요! 환영해요! ✦",
]

// ── 이삭 얼굴 픽셀아트 16×16 ────────────────────────────────────────
// 0=bg  1=짙은회색(머리카락)  2=피부  3=라임(안경)  4=어둠(입코)  5=셔츠
const ISAAC_FACE: number[][] = [
  [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0],
  [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
  [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0],
  [0,1,1,2,2,2,2,2,2,2,2,2,1,1,0,0],
  [0,1,2,2,2,2,2,2,2,2,2,2,2,1,0,0],
  [0,1,2,2,2,2,2,2,2,2,2,2,2,1,0,0],
  [0,1,2,3,3,2,4,2,4,3,3,2,2,1,0,0],  // 안경
  [0,1,2,3,3,2,4,2,4,3,3,2,2,1,0,0],  // 안경
  [0,1,2,2,2,2,2,2,2,2,2,2,2,1,0,0],
  [0,1,2,2,2,4,2,2,2,2,2,2,2,1,0,0],  // 콧구멍 힌트
  [0,1,2,2,2,2,2,2,2,2,2,2,2,1,0,0],
  [0,1,2,2,4,2,2,2,2,2,4,2,2,1,0,0],  // 입꼬리
  [0,1,2,2,2,4,4,4,4,4,2,2,2,1,0,0],  // 웃음
  [0,0,1,2,2,2,2,2,2,2,2,1,0,0,0,0],
  [0,5,5,5,5,5,5,5,5,5,5,5,5,0,0,0],  // 셔츠
  [5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0],
]
const FC = ['transparent', '#555', '#F5C9A0', '#CCFF00', '#3a2a1a', '#2a2a2a']

function IsaacPixelFace() {
  const SZ = 5
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(16, ${SZ}px)`,
      gap: '0.5px',
      imageRendering: 'pixelated',
      flexShrink: 0,
    }}>
      {ISAAC_FACE.flat().map((c, i) => (
        <div key={i} style={{ width: SZ, height: SZ, background: FC[c] ?? 'transparent' }} />
      ))}
    </div>
  )
}

// ── Undertale 대화창 ──────────────────────────────────────────────────
function UndertaleDialogue({ body }: { body: string }) {
  const ref      = useRef<HTMLDivElement>(null)
  const ivRef    = useRef<ReturnType<typeof setInterval> | null>(null)
  const [displayed, setDisplayed] = useState('')
  const [done,      setDone]      = useState(false)
  const [blink,     setBlink]     = useState(true)

  const maxText = body.slice(0, 320)

  const startTyping = () => {
    if (ivRef.current) clearInterval(ivRef.current)
    setDisplayed('')
    setDone(false)
    let i = 0
    ivRef.current = setInterval(() => {
      i++
      setDisplayed(maxText.slice(0, i))
      if (i >= maxText.length) {
        clearInterval(ivRef.current!)
        setDone(true)
      }
    }, 28)
  }

  // 섹션 진입 시 타이핑, 나가면 리셋 (ScrollReveal과 동일 방식)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startTyping()
      } else {
        if (ivRef.current) clearInterval(ivRef.current)
        setDisplayed('')
        setDone(false)
      }
    }, { threshold: 0.15 })
    obs.observe(el)
    return () => { obs.disconnect(); if (ivRef.current) clearInterval(ivRef.current) }
  }, [maxText]) // eslint-disable-line react-hooks/exhaustive-deps

  // 커서 / ▼ 깜박임
  useEffect(() => {
    const iv = setInterval(() => setBlink(v => !v), 530)
    return () => clearInterval(iv)
  }, [])

  return (
    <div
      ref={ref}
      style={{
        background: '#0a0a0a',
        border: '3px solid #e0e0e0',
        display: 'flex',
        position: 'relative',
        gap: 0,
        overflow: 'hidden',
      }}
    >
      {/* 좌: 텍스트 영역 */}
      <div style={{
        flex: 1,
        padding: '14px 16px 20px',
        fontFamily: 'JetBrains Mono, monospace',
        color: '#ffffff',
        fontSize: 13,
        lineHeight: 1.85,
        whiteSpace: 'pre-wrap',
        overflowWrap: 'break-word',
        minWidth: 0,
        position: 'relative',
      }}>
        {displayed}
        {/* 타이핑 중: 라임 커서 */}
        {!done && (
          <span style={{ color: '#CCFF00', opacity: blink ? 1 : 0 }}>▌</span>
        )}
        {/* 완료: ▼ 표시 */}
        {done && (
          <span style={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            color: '#fff',
            fontSize: 9,
            opacity: blink ? 1 : 0,
            fontFamily: 'JetBrains Mono, monospace',
          }}>▼</span>
        )}
      </div>

      {/* 세로 구분선 */}
      <div style={{ width: 2, background: '#e0e0e0', flexShrink: 0 }} />

      {/* 우: 이삭 얼굴 + 이름 */}
      <div style={{
        background: '#111',
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        flexShrink: 0,
      }}>
        <IsaacPixelFace />
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 8,
          color: '#CCFF00',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          opacity: 0.8,
        }}>ISAAC</span>
      </div>

      {/* 하단 빨간 라인 (Undertale 시그니처) */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        background: '#cc0000',
      }} />
    </div>
  )
}

// ── 메인 섹션 ─────────────────────────────────────────────────────────
interface Props { body: string }

export default function About({ body }: Props) {
  const [bubble,    setBubble]    = useState<{ text: string; id: number } | null>(null)
  const [bubblePos, setBubblePos] = useState<{ x: number; y: number } | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastIdx  = useRef(-1)
  const sceneRef = useRef<HTMLDivElement>(null)

  const handleRobotClick = useCallback((screenX: number, screenY: number) => {
    let idx: number
    do {
      idx = Math.floor(Math.abs(Math.sin(Date.now() * 0.001)) * DIALOGUES.length) % DIALOGUES.length
    } while (idx === lastIdx.current && DIALOGUES.length > 1)
    lastIdx.current = idx

    setBubblePos({ x: screenX, y: screenY })
    setBubble({ text: DIALOGUES[idx], id: Date.now() })
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setBubble(null), 4500)
  }, [])

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  const sceneW  = sceneRef.current?.clientWidth ?? 640
  const BUBBLE_W = 240, BUBBLE_H = 130
  const bLeft  = bubblePos ? Math.max(8, Math.min(bubblePos.x - BUBBLE_W / 2, sceneW - BUBBLE_W - 8)) : 0
  const rawTop = bubblePos ? bubblePos.y - BUBBLE_H - 14 : 0
  const bTop   = bubblePos ? (rawTop >= 8 ? rawTop : bubblePos.y + 14) : 0
  const tailUp = bubblePos ? rawTop >= 8 : true

  return (
    <section id="about" className="snap-section mb-2 min-h-screen flex flex-col">
      <DrawBox className="flex-1 flex flex-col bg-white" fill>
        <ExhibitHeader num="01" title="ABOUT_MISSION" sub="IDENTITY · VISION · DIRECTIVE" />

        {/* Three.js 씬 */}
        <div ref={sceneRef} className="flex-1 min-h-0 relative" data-testid="three-scene-wrapper">
          <IsometricScene onRobotClick={handleRobotClick} />

          {/* 드래그 힌트 */}
          <div className="absolute bottom-3 left-4 font-mono text-[10px] opacity-20 uppercase tracking-widest pointer-events-none select-none">
            DRAG ↻ ORBIT · CLICK ROBOT
          </div>

          {/* 말풍선 (건물 앵커 투영 좌표) */}
          {bubble && bubblePos && (
            <div
              key={bubble.id}
              className="absolute z-20"
              style={{
                left: bLeft,
                top: bTop,
                animation: 'bubbleIn 0.18s cubic-bezier(0.16,1,0.3,1) both',
                pointerEvents: 'auto',
              }}
            >
              <div style={{
                background: '#fff',
                border: '2px solid #000',
                padding: '12px 14px',
                maxWidth: 220,
                position: 'relative',
              }}>
                <div className="font-mono text-[10px] font-black tracking-widest mb-1.5 uppercase"
                     style={{ color: '#CCFF00' }}>
                  ROBOT_01:
                </div>
                <p className="font-mono text-[13px] leading-snug text-black">{bubble.text}</p>
                <button
                  onClick={() => setBubble(null)}
                  className="absolute top-2 right-2.5 font-mono text-[11px] opacity-30 hover:opacity-100 transition-opacity"
                >✕</button>
              </div>
              <div style={{
                position: 'absolute',
                ...(tailUp ? { bottom: -9 } : { top: -9 }),
                left: '50%', marginLeft: -7,
                width: 14, height: 14,
                background: '#fff',
                borderRight: '2px solid #000',
                borderBottom: '2px solid #000',
                transform: tailUp ? 'rotate(45deg)' : 'rotate(225deg)',
              }} />
            </div>
          )}
        </div>

        {/* Undertale 대화창 */}
        <div className="shrink-0 border-t-2 border-black relative">
          <UndertaleDialogue body={body} />
          <span className="exhibit-num">01</span>
        </div>
      </DrawBox>

      <style>{`
        @keyframes bubbleIn {
          from { opacity: 0; transform: scale(0.88) translateY(6px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
      `}</style>
    </section>
  )
}
