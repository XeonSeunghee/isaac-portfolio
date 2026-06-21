---
name: playwright-verify
description: playwright MCP로 UI 화면 점검. Three.js 씬·챗봇·반응형 검증 절차. 기능 완성 후 완료 선언 전 반드시 호출.
---

# Playwright Verify Skill

UI 변경이 완료되면 아래 절차를 순서대로 실행한다.
playwright MCP 도구: `mcp__playwright__*`

## 0. 사전 조건
- 프론트 개발 서버 실행 중: `npm run dev` (포트 5173)
- playwright MCP 연결 확인
- 연결 끊겼을 경우: 브라우저 직접 열어 수동 확인 후 결과를 텍스트로 명시

---

## 1. Three.js 씬 검증

```
browser_navigate(url="http://localhost:5173")
browser_snapshot()  → canvas 엘리먼트 존재 확인
browser_take_screenshot()  → 렌더 결과 시각 확인

확인 항목:
- [ ] <canvas> 엘리먼트 DOM에 존재
- [ ] 씬이 흑백(1비트 디더) 렌더링됨
- [ ] 형광연두(#CCFF00) 포인트 컬러 오브젝트 확인
- [ ] 마우스 이동 인터랙션 반응 (browser_hover)
```

---

## 2. 레이아웃 검증

```
# 데스크톱
browser_resize(width=1440, height=900)
browser_take_screenshot()

확인 항목:
- [ ] 좌측 사이드바 264px 고정 표시
- [ ] 메인 영역 사이드바 오른쪽에 위치
- [ ] JetBrains Mono 폰트 렌더링
- [ ] 2px 블랙 보더 컴포넌트 구분

# 모바일
browser_resize(width=375, height=812)
browser_take_screenshot()

확인 항목:
- [ ] 사이드바 숨김, 상단 네비바 표시
- [ ] 단일 컬럼 레이아웃
- [ ] 텍스트 잘림 없음
```

---

## 3. 네비게이션 인터랙션 검증

```
browser_click(selector="aside nav a[href='#career']")
browser_take_screenshot()

확인 항목:
- [ ] 클릭한 메뉴 아이템 라임(#CCFF00) 배경으로 전환
- [ ] 해당 섹션으로 스크롤 이동
- [ ] 다른 메뉴 아이템은 비활성 상태 유지
```

---

## 4. 챗봇 UI 검증

```
browser_navigate(url="http://localhost:5173")  → 챗봇 섹션으로 스크롤
browser_fill_form(selector="input[name='message']", value="경력을 알려줘")
browser_click(selector="button[type='submit']")
browser_wait_for(selector=".chat-response", timeout=10000)
browser_take_screenshot()

확인 항목:
- [ ] 메시지 입력창 동작
- [ ] 전송 버튼 클릭 시 로딩 표시
- [ ] 백엔드 응답 텍스트 렌더링
- [ ] 에러 상태 처리 UI 표시 (백엔드 오프라인 시)
```

---

## 5. 완료 조건
위 4개 섹션 체크리스트 전부 통과 시 완료 선언.
미통과 항목 있을 경우 해당 항목만 수정 후 재검증.

## playwright 없을 때 대체 절차
1. 브라우저에서 `http://localhost:5173` 직접 접속
2. 각 체크리스트 항목을 수동으로 확인
3. 확인 결과를 "수동 검증 완료 — [항목]: OK/FAIL" 형식으로 명시
4. FAIL 항목은 수정 후 재확인
