import { useEffect, useState } from 'react'

const SECTIONS = ['about', 'career', 'impact', 'skills', 'contact']

export function useActiveSection() {
  const [active, setActive] = useState('about')

  useEffect(() => {
    const update = () => {
      // 각 섹션의 top을 확인해서 뷰포트 상단에 가장 가까운 섹션 찾기
      // scroll-snap으로 섹션이 스냅되면 해당 섹션의 top이 0에 가장 가까워짐
      let closest = SECTIONS[0]
      let minDist = Infinity

      for (const id of SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        // 이미 스크롤된(위로 지나간) 섹션도 포함하되, 가장 위에 있는 것 선택
        const dist = Math.abs(top)
        if (top <= window.innerHeight * 0.6 && dist < minDist) {
          minDist = dist
          closest = id
        }
      }

      setActive(closest)
    }

    window.addEventListener('scroll', update, { passive: true })
    update() // 초기 실행
    return () => window.removeEventListener('scroll', update)
  }, [])

  return active
}
