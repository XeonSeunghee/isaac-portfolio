import { useState, useCallback, useEffect, useRef } from 'react'
import IsometricScene from '../three/IsometricScene'
import DrawBox from '../DrawBox'
import ExhibitHeader from '../ExhibitHeader'

const DIALOGUES = [
  "안녕! 저는 Isaac이 Three.js로 만든 로봇이에요~ ✦",
  "PyTorch랑 Transformers로 학습됐어요! 그래서 이렇게 멋진 건가요?",
  "FastAPI가 제 두뇌예요! Railway에 배포됐다구요~ 기차 타는 느낌은 아닌데요...",
  "LLM 파인튜닝 경험이 있어요! 저도 언젠가 업그레이드될 수 있을까요? ✦",
  "RAG 시스템으로 이력서 Q&A 챗봇도 있어요! 아래에 있을 거예요~",
  "LangChain이 제 신경망을 연결해줬어요~ 기억은 PostgreSQL에 저장되고요! ✦",
  "Isaac이 고려대 졸업했어요! 저는 학교도 없지만 열심히 bob하고 있어요~",
  "형광연두 가슴 패널이 제 심장이에요~ #CCFF00 색이라고요! ✦",
  "저기 신경망 노드들 보여요? 다 Isaac이 설계했어요~ 대단하죠!",
  "안테나 더 길게 해달라고 했는데 Isaac이 0.35 높이로만 만들어줬어요...",
  "드래그하면 저를 360° 볼 수 있어요! 어느 각도에서 봐도 괜찮죠~ ✦",
  "SQLAlchemy로 DB를 다뤄요! SQLite에서 PostgreSQL까지 척척이에요~",
  "Vercel에 프론트가 배포됐어요! 빠르죠~ 저도 빠르게 bob하고 있어요! ✦",
  "CUDA로 GPU 학습도 했어요! 뜨겁겠다... 저는 항상 시원해요~",
  "AI 엔지니어 포트폴리오 구경하러 오셨군요! 환영해요~ ✦",
]

interface Props { body: string }

export default function About({ body }: Props) {
  const [bubble, setBubble]     = useState<{ text: string; id: number } | null>(null)
  const [bubblePos, setBubblePos] = useState<{ x: number; y: number } | null>(null)
  const timerRef   = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastIdx    = useRef(-1)
  const sceneRef   = useRef<HTMLDivElement>(null)

  // 로봇 클릭: Three.js가 투영한 건물 꼭대기 좌표(씬 상대)에 말풍선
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

  // 말풍선을 앵커 위에 표시 (위로 나오게), 경계 클램핑
  const sceneW = sceneRef.current?.clientWidth  ?? 640
  const sceneH = sceneRef.current?.clientHeight ?? 400
  const BUBBLE_W = 240, BUBBLE_H = 130
  const bLeft = bubblePos ? Math.max(8, Math.min(bubblePos.x - BUBBLE_W / 2, sceneW - BUBBLE_W - 8)) : 0
  const rawTop = bubblePos ? bubblePos.y - BUBBLE_H - 14 : 0
  const bTop  = bubblePos ? (rawTop >= 8 ? rawTop : bubblePos.y + 14) : 0
  const tailUp = bubblePos ? (rawTop >= 8) : true  // 꼬리 방향: 아래=앵커 위, 위=앵커 아래

  return (
    <section id="about" className="snap-section mb-2 min-h-screen flex flex-col">
      <DrawBox className="flex-1 flex flex-col bg-white" fill>
        <ExhibitHeader num="01" title="ABOUT_MISSION" sub="IDENTITY · VISION · DIRECTIVE" />

        {/* Three.js 씬 + 오버레이 */}
        <div ref={sceneRef} className="flex-1 min-h-0 relative" data-testid="three-scene-wrapper">
          <IsometricScene onRobotClick={handleRobotClick} />

          {/* 드래그 힌트 */}
          <div className="absolute bottom-3 left-4 font-mono text-[10px] opacity-20 uppercase tracking-widest pointer-events-none select-none">
            DRAG ↻ ORBIT · CLICK ROBOT
          </div>

          {/* 로봇 머리 위 말풍선 (Three.js 씬 기준 절대 위치) */}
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
              {/* 말풍선 본체 */}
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
                <p className="font-mono text-[13px] leading-snug text-black">
                  {bubble.text}
                </p>
                <button
                  onClick={() => setBubble(null)}
                  className="absolute top-2 right-2.5 font-mono text-[11px] opacity-30 hover:opacity-100 transition-opacity"
                >✕</button>
              </div>
              {/* 꼬리 — 건물 앵커 방향 */}
              <div style={{
                position: 'absolute',
                ...(tailUp ? { bottom: -9 } : { top: -9 }),
                left: '50%',
                marginLeft: -7,
                width: 14,
                height: 14,
                background: '#fff',
                borderRight: '2px solid #000',
                borderBottom: '2px solid #000',
                transform: tailUp ? 'rotate(45deg)' : 'rotate(225deg)',
              }}/>
            </div>
          )}
        </div>

        {/* 소개 텍스트 */}
        <div className="shrink-0 border-t-2 border-black px-6 py-5 relative overflow-hidden">
          <div className="font-mono leading-relaxed whitespace-pre-line relative z-10
                          text-[clamp(0.85rem,1.4vw,1rem)] opacity-80 max-h-32 overflow-y-auto">
            {body}
          </div>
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
