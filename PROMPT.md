# AI 비즈니스 캔버스 작성 서비스 개발

## 🎯 프로젝트 개요
"누구나 전문가 수준의 비즈니스 모델을 설계할 수 있는 AI 기반 캔버스 작성 도구"

## 🔧 기술 스택
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS 
- **State Management**: Zustand
- **AI Integration**: OpenAI GPT-5.4 Medium (Responses API)
- **Chat Interface**: @openai/chatkit-react
- **Storage**: LocalStorage + IndexedDB
- **Build Tool**: Vite

## 📱 핵심 기능

### MVP Phase 1
1. **비즈니스 캔버스 편집 시스템**
   - 9개 표준 섹션 (가치제안, 핵심파트너, 핵심활동, 고객관계, 채널, 고객세그먼트, 비용구조, 수익모델, 핵심자원)
   - 실시간 자동 저장 (0.5초 딜레이)
   - 클릭으로 섹션 편집, Esc/Ctrl+Enter로 완료

2. **AI 튜터 채팅 시스템**
   - ChatKit 기반 AI 비즈니스 튜터
   - 실시간 컨텍스트 전달 (현재 편집 섹션, 캔버스 데이터)
   - 웹 검색 기능으로 경쟁사/시장 분석
   - 섹션별 맞춤 가이드 및 추천 질문

3. **캔버스 관리**
   - 여러 캔버스 동시 작업
   - 캔버스 복사 기능
   - 진행률 표시 및 완성도 추적

## 🎨 UI/UX 설계

### 3-패널 레이아웃 (데스크톱)
```
┌──────────────────────────────────────────────────────────┐
│  📊 AI 비즈니스 캔버스 도구    진행률: ████████░░ 80%        │
├─────────────────┬─────────────────────────┬───────────────┤
│  📁 캔버스 관리   │    🎨 비즈니스 캔버스      │ 🤖 AI 튜터    │
│     (20%)      │        (50%)           │    (30%)     │
└─────────────────┴─────────────────────────┴───────────────┘
```

### 스마트 AI 인터랙션
- **컨텍스트 인식**: 편집 중인 섹션 자동 감지
- **빠른 액션**: "이 섹션 가이드", "경쟁사 분석", "전체 검토" 버튼
- **실시간 제안**: 작성 내용 기반 자동 추천
- **매 메시지마다 컨텍스트 전달**: 헤더로 캔버스 상태 실시간 업데이트

## 🔗 ChatKit 통합 설정

### 컨텍스트 전달 방식
```typescript
const { control } = useChatKit({
  api: {
    fetch(url, options) {
      return fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          'canvas-id': currentCanvasId,
          'active-section': activeSection,
          'canvas-data': JSON.stringify(canvasData),
          'completion-rate': calculateCompletion(canvasData)
        }
      });
    }
  }
});
```

### AI 프롬프트 시스템
- **섹션별 전문가 가이드**: 각 섹션의 목적과 작성법 안내
- **실시간 웹 검색**: OpenAI Responses API의 web_search 도구 활용
- **일관성 검토**: 9개 섹션 간의 논리적 연관성 분석
- **업종별 맞춤화**: 사용자 입력 기반 산업별 조언

## 📂 프로젝트 구조

```
src/
├── components/
│   ├── Canvas/
│   │   ├── BusinessCanvas.tsx          # 메인 캔버스 컴포넌트
│   │   ├── CanvasSection.tsx          # 개별 섹션 컴포넌트
│   │   └── SectionEditor.tsx          # 섹션 편집기
│   ├── Sidebar/
│   │   ├── CanvasList.tsx             # 캔버스 목록
│   │   └── ProgressTracker.tsx        # 진행률 표시
│   ├── AITutor/
│   │   ├── ChatInterface.tsx          # ChatKit 래퍼
│   │   ├── QuickActions.tsx           # 빠른 액션 버튼
│   │   └── ContextProvider.tsx        # 컨텍스트 관리
│   └── Layout/
│       ├── AppLayout.tsx              # 3-패널 메인 레이아웃
│       └── Header.tsx                 # 상단 네비게이션
├── store/
│   ├── canvasStore.ts                 # Zustand 캔버스 상태
│   └── chatStore.ts                   # AI 채팅 상태
├── utils/
│   ├── storage.ts                     # LocalStorage 관리
│   └── canvas.ts                      # 캔버스 로직
└── types/
    └── canvas.ts                      # TypeScript 타입 정의
```

## 🎯 개발 우선순위

### 1단계: 핵심 UI 구현
- [x] React + TypeScript 프로젝트 설정
- [ ] Tailwind CSS 설정
- [ ] 3-패널 레이아웃 구현
- [ ] 비즈니스 캔버스 9개 섹션 렌더링
- [ ] 기본 편집 기능 (클릭 → 편집 → 저장)

### 2단계: AI 튜터 통합
- [ ] ChatKit 설정 및 통합
- [ ] 컨텍스트 전달 시스템 구현
- [ ] 빠른 액션 버튼 구현
- [ ] OpenAI Responses API 연동

### 3단계: 데이터 관리
- [ ] LocalStorage 기반 캔버스 저장
- [ ] 여러 캔버스 관리 시스템
- [ ] 자동 저장 구현

### 4단계: UX 개선
- [ ] 반응형 디자인 (모바일 대응)
- [ ] 애니메이션 및 트랜지션
- [ ] 캔버스 복사 기능
- [ ] 진행률 시각화

## ⚡ Ralph 개발 지침

1. **TDD 접근**: 각 컴포넌트마다 테스트 먼저 작성
2. **모듈식 개발**: 재사용 가능한 컴포넌트 설계
3. **타입 안전성**: TypeScript를 활용한 엄격한 타입 검사
4. **성능 최적화**: React.memo, useMemo, useCallback 적극 활용
5. **접근성**: ARIA 속성과 키보드 네비게이션 지원
6. **에러 처리**: 사용자 친화적인 에러 메시지와 fallback UI

## 🔧 개발 명령어

```bash
# 개발 서버 시작
npm run dev

# 빌드
npm run build

# 테스트
npm test

# 타입 체크
npm run type-check

# 린트
npm run lint
```

**Goal**: 사용자가 AI 튜터와 대화하며 전문가 수준의 비즈니스 캔버스를 쉽고 빠르게 완성할 수 있는 직관적인 도구를 만들어라.