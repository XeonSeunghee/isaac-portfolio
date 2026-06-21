---
name: tdd-fullstack
description: 프론트(vitest)·백(pytest) TDD 실행 순서. 기능 구현 전 반드시 호출.
---

# TDD Fullstack Skill

기능 구현 요청을 받으면 아래 순서를 반드시 따른다. 건너뛰지 않는다.

## 프론트엔드 (vitest + React Testing Library)

```
1. 테스트 파일 생성
   위치: frontend/src/__tests__/<컴포넌트명>.test.tsx

2. 실패하는 테스트 작성 (Red)
   - render() → 기대 동작 assert
   - API 호출은 vi.mock() 으로 모킹

3. 최소한의 구현으로 통과 (Green)
   - 테스트가 통과할 만큼만 구현
   - 디자인 토큰 준수

4. 리팩터링 (Refactor)
   - 중복 제거, 타입 정비
   - npm run test 재실행 → 여전히 Green 확인

5. playwright 화면 검증
   - 실제 브라우저에서 렌더 확인
   - 스크린샷 비교
```

### 체크리스트
- [ ] 테스트 파일 존재
- [ ] `npm run test` 통과
- [ ] `npm run build` 에러 없음
- [ ] playwright 스크린샷 이상 없음

---

## 백엔드 (pytest + httpx)

```
1. 테스트 파일 생성
   위치: backend/tests/test_<기능명>.py

2. 픽스처 설정 (conftest.py)
   - 인메모리 SQLite: sqlite:///:memory:
   - AsyncClient with app

3. 실패하는 테스트 작성 (Red)
   - 엔드포인트 응답 코드·바디 assert
   - LLM 호출은 unittest.mock.patch 사용

4. 최소 구현으로 통과 (Green)
   - 라우터 → 서비스 → DB 순서로 작성

5. 리팩터링 (Refactor)
   - pytest --cov=app 커버리지 확인
   - 미커버 분기 테스트 추가

6. 통합 확인
   - pytest -v 전체 통과
   - /api/health 엔드포인트 응답 확인
```

### 체크리스트
- [ ] 테스트 파일 존재
- [ ] `pytest -v` 전체 통과
- [ ] `pytest --cov=app` 커버리지 80% 이상
- [ ] `/api/health` 200 OK 확인

---

## 공통 규칙
- 테스트 없이 PR/커밋 불가
- 테스트 먼저 작성 → 구현 순서 반드시 준수
- 테스트 스킵(`skip`, `xfail`) 사용 시 이유 주석 필수
