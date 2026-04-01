# AI Business Canvas ChatKit 통합 Phase 1 - Ralph 개발 PRD

## 🎯 프로젝트 개요
- **유형**: 기존 웹 애플리케이션 확장 (React + FastAPI)
- **목적**: 비즈니스 캔버스 우측 패널에 컨텍스트 인식 AI 튜터 추가
- **완성 목표**: 스마트 프롬프트 + 캔버스 컨텍스트 기반 실무형 AI 어드바이저

## ✅ 구현 체크리스트 (Ralph가 수행할 작업)

### Phase 1: 기본 ChatKit 연결 및 컨텍스트 인식
- [ ] Backend: OpenAI API 및 ChatKit Python SDK 설치
- [ ] Backend: 환경 변수 설정 (.env 파일)
- [ ] Backend: ChatKit 서버 기본 구현 
- [ ] Backend: 비즈니스 캔버스 전문 AI Agent 프롬프트 구성
- [ ] Frontend: ChatInterface 컴포넌트 재작성 (useChatKit 훅 사용)
- [ ] Frontend: 캔버스 컨텍스트 실시간 전송 구현
- [ ] 연동 테스트: 섹션 편집 시 AI가 해당 섹션 조언 제공

### Phase 1 핵심 기능
- [ ] **섹션별 맞춤 조언**: 편집 중인 섹션(가치제안, 고객세그먼트 등)에 따른 구체적 가이드
- [ ] **실무형 액션 아이템**: "다음 주에 해야 할 일 3가지" 형태의 구체적 제안
- [ ] **가설 검증 방법**: 각 섹션별 아이디어를 어떻게 검증할지 방법 제시
- [ ] **완성률 기반 조언**: 캔버스 진행도에 따른 차별화된 가이드

## 🔧 기술 스택
- **Frontend**: React 19 + TypeScript + @openai/chatkit-react (이미 설치됨)
- **Backend**: FastAPI + OpenAI ChatKit Python SDK
- **AI Model**: GPT-4 (비즈니스 전문가 Agent)
- **연동**: 실시간 캔버스 상태 동기화

## 🎨 UI 통합 요구사항
- 기존 3열 그리드 레이아웃 유지 (좌측목록, 캔버스, 우측채팅)
- 우측 패널의 현재 플레이스홀더를 ChatKit 컴포넌트로 교체
- 기존 UI 스타일과 일관성 유지

## 🧠 AI Agent 설계 (Phase 1 수준)

### 기본 프롬프트 구조
```
당신은 실무 경험이 풍부한 비즈니스 어드바이저입니다.
사용자가 실제로 돌아가는 사업을 만드는 것을 도와주세요.

현재 상황:
- 편집 중인 섹션: {active_section}
- 캔버스 완성률: {completion_rate}%
- 작성된 내용: {section_content}

조언 원칙:
1. 구체적인 액션 아이템 제시 (이번 주 할 일)
2. 가설 검증 방법 제안 (어떻게 확인할지)
3. 실무적 관점에서 현실성 체크
4. 다음 단계 명확히 제시
```

### 섹션별 특화 가이드
- **고객 세그먼트**: 실제 인터뷰 방법, 페르소나 구체화
- **가치 제안**: 차별점 명확화, 고객 검증 방법
- **채널**: 효과적인 고객 접점, 테스트 방법
- **수익 모델**: 현실적 가격 책정, 수익성 검증
- **핵심 파트너**: 파트너십 우선순위, 접촉 방법

## 🏁 완료 조건
프로젝트는 다음 조건이 모두 충족되면 완성으로 간주:

1. **기능 테스트**: 사용자가 캔버스 섹션 편집 시 AI가 해당 섹션에 맞는 조언 제공
2. **컨텍스트 인식**: 편집 중인 섹션과 완성률에 따른 차별화된 응답
3. **실무적 조언**: 일반적 답변이 아닌 구체적 액션 아이템 제공
4. **UI 통합**: 기존 인터페이스와 자연스러운 통합

<promise>CHATKIT_PHASE1_COMPLETE</promise>

## 📁 수정할 파일 구조
```
비즈니스캔버스/
├── backend/
│   ├── main.py                    # ChatKit 서버 추가
│   ├── requirements.txt           # ChatKit 의존성 추가
│   ├── .env                       # OpenAI API 키 설정
│   └── agents/
│       └── business_advisor.py    # AI Agent 프롬프트 정의
├── ai-business-canvas/
│   ├── src/
│   │   ├── components/
│   │   │   └── AITutor/
│   │   │       └── ChatInterface.tsx    # useChatKit으로 재작성
│   │   └── hooks/
│   │       └── useCanvasContext.ts      # 실시간 컨텍스트 전송
│   └── .env.local                       # ChatKit 설정
```

## 🚨 주의사항
- 기존 캔버스 편집 기능에 영향 주지 않기
- ChatKit 연결 실패 시 graceful fallback 처리
- OpenAI API 사용량 제한 고려 (응답 길이, 호출 빈도)

## 📊 성공 지표
- [ ] ChatKit 컴포넌트 정상 렌더링
- [ ] 캔버스 섹션 편집 시 실시간 컨텍스트 전송
- [ ] 섹션별 차별화된 AI 응답 확인
- [ ] 사용자가 "다음에 뭘 해야 하는지" 명확히 알 수 있음