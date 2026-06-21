# Isaac Kim AI Portfolio — CLAUDE.md

## 프로젝트 개요
1인 AI 엔지니어 포트폴리오 풀스택 웹앱.
- 메인 비주얼: Three.js 2.5D 아이소메트릭 씬 (OrthographicCamera · 1비트 디더 · 형광연두 포인트 컬러)
- 라이브 데모: 이력서 기반 RAG Q&A 챗봇 (FastAPI 백엔드)
- 배포: 프론트 → Vercel / 백엔드 → Railway

## 기술 스택
| 레이어 | 기술 |
|---|---|
| 프론트엔드 | TypeScript + React (Vite) |
| 3D 씬 | Three.js (OrthographicCamera) |
| 백엔드 | FastAPI (Python) |
| ORM / DB | SQLAlchemy — 개발: SQLite3 / 배포: PostgreSQL |
| RAG | LLM API (키 환경변수로 관리) |
| 스타일 | Tailwind CSS (디자인 토큰은 아래 참고) |

## 디렉토리 구조
```
isaac-portfolio/
├── frontend/          # React + Vite + TS
├── backend/           # FastAPI + SQLAlchemy
├── design/            # 스티치 결과물 (참고용, 수정 금지)
│   ├── stitch_extracted/
│   └── 김이삭_이력서_AI엔지니어.pdf
└── CLAUDE.md
```

## 디자인 시스템 (design/stitch_extracted 기준)
**스타일**: Light-Mode Brutalist — "Technical Manual Aesthetic"
- **배경** `#FFFFFF` / **텍스트** `#000000` / **액센트** 형광 라임 `#CCFF00`
- **폰트**: JetBrains Mono 전용 (헤드라인 800w, 바디 400w)
- **보더**: 2px solid black, 모서리 0px (그림자·블러 금지)
- **활성 상태**: 라임 채우기 / 비활성: 흰/검
- **레이아웃**: 12컬럼 그리드 20px 거터, 데스크톱 좌측 사이드바 264px 고정
- **Three.js 씬**: 흑백 1비트 디더 셰이더 + 형광연두 포인트 컬러 강조

## 4원칙
1. **가정 명시** — 불확실한 부분은 코드 작성 전 가정을 명시하고 확인
2. **단순함** — YAGNI, 추상화는 실제 필요할 때만
3. **외과적 수정** — 요청 범위 밖 코드 건드리지 않기
4. **검증 루프** — 기능 완성 후 반드시 테스트·화면 확인 후 완료 선언

## TDD 규칙
- **프론트**: vitest + React Testing Library — 컴포넌트 단위 Red→Green→Refactor
- **백엔드**: pytest + httpx — 엔드포인트 단위, DB는 인메모리 SQLite 픽스처 사용
- 구현 코드 작성 전 테스트 먼저. 테스트 없는 PR 금지.

## MCP 활용 규칙
| 상황 | 도구 |
|---|---|
| 라이브러리 문법 확인 | `context7` MCP 우선 사용 |
| 화면·UI 점검 | `playwright` MCP (스크린샷 + snapshot) |
| context7 응답 없을 때 | 공식 문서 직접 확인 (URL 목록은 `.claude/skills/context7-lookup.md`) |
| playwright 연결 끊길 때 | 브라우저 직접 열어 수동 확인 후 결과 명시 |

## CORS 설정
- FastAPI: `CORSMiddleware`로 Vercel 도메인 + `localhost:5173` 허용
- 환경변수 `ALLOWED_ORIGINS` 로 관리 (`.env` 파일, git 제외)

## 환경변수 관리
- `backend/.env` — `DATABASE_URL`, `LLM_API_KEY`, `ALLOWED_ORIGINS`
- `frontend/.env` — `VITE_API_BASE_URL`
- `.env.example` 파일로 키 목록만 커밋, 실제 값은 절대 커밋 금지

## 모든 답변은 한국어
