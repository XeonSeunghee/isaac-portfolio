import DrawBox from '../DrawBox'
import ExhibitHeader from '../ExhibitHeader'

interface Props { body: string }

export default function Contact({ body }: Props) {
  const lines = body.split('\n').filter(Boolean)

  return (
    <section id="contact" className="snap-section min-h-screen flex flex-col mb-2">
      <DrawBox className="flex-1 flex flex-col bg-white overflow-hidden relative" fill>
        <ExhibitHeader num="05" title="CONNECT_SHELL" sub="COMMUNICATION PORTAL · OPEN CHANNEL" />

        {/* 2패널 레이아웃 */}
        <div className="flex-1 flex min-h-0">

          {/* 좌: 링크 목록 */}
          <div className="flex-1 flex flex-col justify-center p-8 md:p-12 gap-4">
            <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest mb-2">
              SELECT A CHANNEL TO INITIATE CONTACT
            </p>
            {lines.map((line, i) =>
              line.trim() ? (
                <a
                  key={i}
                  href="#"
                  className="flex items-center border-2 border-black group hover:border-accent transition-colors duration-100 overflow-hidden"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="bg-black text-accent px-5 py-5 font-mono font-black text-base
                                  transition-all duration-100 group-hover:bg-accent group-hover:text-black
                                  min-w-[3.5rem] flex items-center justify-center shrink-0">
                    →
                  </div>
                  <div className="px-6 py-5 font-mono flex-1 group-hover:bg-gray-50 transition-colors duration-100
                                  text-[clamp(0.9rem,1.5vw,1.1rem)]">
                    {line}
                  </div>
                  <div className="pr-6 font-mono text-[10px] opacity-0 group-hover:opacity-60 transition-opacity duration-100 tracking-widest shrink-0">
                    OPEN ↗
                  </div>
                </a>
              ) : null
            )}
          </div>

          {/* 우: 장식 패널 */}
          <div className="hidden md:flex w-72 border-l-2 border-black flex-col items-center justify-center bg-black text-white relative overflow-hidden">
            {/* 대형 숫자 */}
            <span className="font-mono font-black text-[10rem] leading-none opacity-10 select-none absolute">
              05
            </span>
            {/* 터미널 텍스트 */}
            <div className="relative z-10 text-center px-8">
              <div className="font-mono text-accent text-xs tracking-widest mb-4 uppercase">
                OPEN_CHANNEL
              </div>
              <div className="font-mono text-[10px] opacity-40 leading-loose">
                {['$ ping isaac@ai', '> connection ready', '> awaiting input_', ''].map((t, i) => (
                  <div key={i}>{t || ' '}</div>
                ))}
              </div>
            </div>
            {/* 스캔라인 효과 */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.01) 3px, rgba(255,255,255,0.01) 4px)' }}
            />
          </div>
        </div>
        <span className="exhibit-num" style={{ color: 'white' }}>05</span>
      </DrawBox>
    </section>
  )
}
