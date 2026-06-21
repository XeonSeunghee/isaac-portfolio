```
┌─────────────────────────────────────────────────────────────────────────┐
│  ISAAC KIM — AI ENGINEER PORTFOLIO                          v1.0.0      │
│  FULLSTACK · THREE.JS · RAG · FASTAPI                      2026.06.21   │
└─────────────────────────────────────────────────────────────────────────┘
```

## SYSTEM_OVERVIEW

1인 AI 엔지니어 Isaac Kim의 포트폴리오 풀스택 웹앱.  
Light-Mode Brutalist 디자인 시스템 위에 Three.js 2.5D 아이소메트릭 씬과 이력서 기반 RAG 챗봇을 탑재했다.

```
LIVE  ▶  https://isaac-portfolio-phi.vercel.app
```

---

## TECH_STACK

```
┌─────────────────┬──────────────────────────────────────────────────────┐
│  LAYER          │  TECH                                                │
├─────────────────┼──────────────────────────────────────────────────────┤
│  FRONTEND       │  TypeScript + React (Vite)                           │
│  3D SCENE       │  Three.js — OrthographicCamera · 1-bit dither        │
│  BACKEND        │  FastAPI (Python)                                     │
│  ORM / DB       │  SQLAlchemy — SQLite3 (dev) / PostgreSQL (prod)      │
│  RAG            │  LangChain + LLM API                                  │
│  STYLING        │  Tailwind CSS · JetBrains Mono · #CCFF00 accent      │
│  DEPLOY         │  Vercel (frontend) · Railway (backend)                │
└─────────────────┴──────────────────────────────────────────────────────┘
```

---

## DIRECTORY_STRUCTURE

```
isaac-portfolio/
├── frontend/                  # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── three/         # IsometricScene (Three.js)
│   │   │   ├── sections/      # About / Career / Skills / Impact / Chat
│   │   │   ├── DrawBox.tsx    # 애니메이션 테두리 컴포넌트
│   │   │   └── ScrollReveal.tsx
│   │   └── hooks/
│   │       └── useCountUp.ts
│   └── public/
│       └── favicon.svg        # 픽셀 아트 로봇 아이콘
├── backend/                   # FastAPI + SQLAlchemy
│   ├── main.py
│   ├── models.py
│   └── rag/
└── design/                    # 디자인 레퍼런스 (수정 금지)
```

---

## FEATURE_LOG

```
[■] Three.js 2.5D 아이소메트릭 씬
      OrthographicCamera · 구면 좌표 드래그 오빗
      1비트 와이어프레임 + 형광연두 액센트
      로봇 클릭 → Animal Crossing 스타일 말풍선

[■] 섹션별 스크롤 인터랙션
      scroll-snap 페이지 플립
      ScrollReveal — 아래↓ 재생 / 위↑ 되감기
      DrawBox — 테두리 드로우 애니메이션 (재진입 시 재생)

[■] TECHNICAL_STACK
      스킬 호버 → 픽셀 아트 8×8 아이콘 툴팁 (React Portal)

[■] CAREER_LOGS
      팩맨 타임라인 — 입 열고 닫으며 팰릿 먹기
      행 포커싱 → 라임 하이라이트 + 미세 확대

[■] PERFORMANCE_METRICS
      카운트업 애니메이션 (섹션 재진입 시 리셋 후 재생)

[■] RAG 챗봇
      이력서 기반 Q&A · FastAPI 백엔드 · Railway 배포
```

---

## QUICK_START

```bash
# 프론트엔드
cd frontend
npm install
npm run dev          # http://localhost:5173

# 백엔드
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # 환경변수 설정
uvicorn main:app --reload
```

---

## ENV_VARIABLES

```
backend/.env
  DATABASE_URL=sqlite:///./dev.db
  LLM_API_KEY=sk-...
  ALLOWED_ORIGINS=http://localhost:5173,https://isaac-portfolio-phi.vercel.app

frontend/.env
  VITE_API_BASE_URL=http://localhost:8000
```

---

## DESIGN_SYSTEM

```
COLOR
  BG      #FFFFFF    TEXT    #000000    ACCENT  #CCFF00

TYPOGRAPHY
  Font    JetBrains Mono
  Head    800w · 0px border-radius
  Body    400w

BORDER
  2px solid #000 · 그림자 금지 · blur 금지

LAYOUT
  12-column grid · 20px gutter
  Sidebar 264px fixed (desktop)
```

---

```
CONTACT ▶  kingbambbang2@gmail.com
DEPLOY  ▶  https://isaac-portfolio-phi.vercel.app
GITHUB  ▶  github.com/xeonsnee/isaac-portfolio
```
