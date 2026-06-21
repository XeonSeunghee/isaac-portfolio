---
name: context7-lookup
description: 라이브러리 문법 조회 루틴. 코드 작성 전 반드시 context7로 최신 문서 확인. context7 없을 때 공식 문서 URL 제공.
---

# Context7 Lookup Skill

라이브러리 문법·API를 사용하기 전 반드시 이 스킬을 거친다.
훈련 데이터의 버전 차이로 인한 오류를 방지한다.

## 조회 순서

```
1. mcp__context7__resolve-library-id(libraryName="<라이브러리명>")
   → library_id 획득

2. mcp__context7__query-docs(context7CompatibleLibraryID=<id>,
                              topic="<사용할 기능>",
                              tokens=5000)
   → 최신 문법 확인

3. 확인된 문법으로 코드 작성
```

---

## 주요 라이브러리 ID 목록 (캐시 용도)

| 라이브러리 | 조회 키워드 | 공식 문서 (context7 없을 때) |
|---|---|---|
| Three.js | `three` / `threejs` | https://threejs.org/docs/ |
| React | `react` | https://react.dev/reference/react |
| Vite | `vite` | https://vitejs.dev/guide/ |
| Tailwind CSS | `tailwindcss` | https://tailwindcss.com/docs |
| FastAPI | `fastapi` | https://fastapi.tiangolo.com/reference/ |
| SQLAlchemy | `sqlalchemy` | https://docs.sqlalchemy.org/en/20/ |
| Alembic | `alembic` | https://alembic.sqlalchemy.org/en/latest/ |
| Pydantic | `pydantic` | https://docs.pydantic.dev/latest/ |
| pytest | `pytest` | https://docs.pytest.org/en/stable/ |
| vitest | `vitest` | https://vitest.dev/api/ |

---

## 자주 확인해야 하는 항목

### Three.js
- `OrthographicCamera` 생성자 파라미터 (left/right/top/bottom/near/far)
- `ShaderMaterial` 커스텀 유니폼 전달 방식
- `WebGLRenderer` postprocessing 패스 연결

### FastAPI
- `Depends()` 의존성 주입 패턴
- `AsyncSession` SQLAlchemy 비동기 세션 설정
- `BackgroundTasks` 사용 방식
- Pydantic v2 모델 선언 (`model_config` vs `class Config`)

### SQLAlchemy 2.x
- `async_sessionmaker` vs `sessionmaker`
- `select()` 쿼리 빌더 문법
- `mapped_column()` vs `Column()` (2.x 변경 사항)

---

## context7 응답 없을 때 절차
1. 위 공식 문서 URL 직접 접속
2. 해당 기능 검색 후 최신 문법 확인
3. "공식 문서 기준으로 작성 (context7 미사용)" 을 코드 주석 또는 응답에 명시
4. 버전 불확실 시 `pip show <패키지>` / `npm list <패키지>` 로 설치 버전 확인 후 진행
