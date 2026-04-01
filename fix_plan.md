# AI 비즈니스 캔버스 개발 계획

## 🎯 Phase 1: 기반 구축 (Week 1)


- [ ] 프로젝트 설정 및 Ralph 환경 구성
- [ ] PRD 문서 작성
- [ ] 기술 스택 선정
- [ ] TypeScript 타입 정의 (canvas.ts)
- [ ] Zustand 스토어 구현 (canvasStore.ts)
- [ ] 유틸리티 함수들 (canvas.ts, storage.ts)
- [ ] Tailwind CSS 설정
- [ ] package.json 의존성
- [ ] App.tsx 및 main.tsx 생성
- [ ] AppLayout.tsx (3-패널 메인 레이아웃)
- [ ] Header.tsx (상단 네비 + 진행률)
- [ ] BusinessCanvas.tsx (메인 캔버스 9개 섹션)
- [ ] CanvasSection.tsx (개별 섹션 편집)
- [ ] CanvasList.tsx (좌측 사이드바)

## 🎨 Phase 2: UI 구조 (Week 2)

### 레이아웃 컴포넌트

- [ ] AppLayout.tsx (3-패널 메인 레이아웃)
- [ ] Header.tsx (상단 네비게이션 + 진행률)
- [ ] Sidebar.tsx (캔버스 목록 관리)

### 캔버스 컴포넌트

- [ ] BusinessCanvas.tsx (메인 캔버스)
- [ ] CanvasSection.tsx (개별 섹션)
- [ ] SectionEditor.tsx (편집 인터페이스)

### AI 튜터 컴포넌트

- [ ] ChatInterface.tsx (ChatKit 래퍼)
- [ ] QuickActions.tsx (빠른 액션 버튼)
- [ ] ContextProvider.tsx (컨텍스트 관리)

## 🔌 Phase 3: 상태 관리 (Week 2)

### Zustand 스토어

- [ ] canvasStore.ts (캔버스 데이터 관리)
- [ ] chatStore.ts (AI 채팅 상태)
- [ ] uiStore.ts (UI 상태, 활성 섹션 등)

### 데이터 관리

- [ ] LocalStorage 유틸리티
- [ ] 캔버스 CRUD 기능
- [ ] 자동 저장 시스템 (0.5초 디바운스)

## 🤖 Phase 4: AI 통합 (Week 3)

### ChatKit 설정

- [ ] OpenAI ChatKit 초기 설정
- [ ] 도메인 허용 목록 설정
- [ ] GPT-5.4 Medium 연결

### 컨텍스트 시스템

- [ ] 실시간 컨텍스트 전달 구현
- [ ] 헤더 기반 캔버스 상태 전송
- [ ] 섹션별 맞춤 프롬프트

### AI 기능

- [ ] 섹션별 가이드 시스템
- [ ] 웹 검색 기반 경쟁사 분석
- [ ] 전체 캔버스 일관성 검토
- [ ] 빠른 액션 버튼 구현

## 📱 Phase 5: UX 완성 (Week 4)

### 반응형 디자인

- [ ] 데스크톱 최적화 (1200px+)
- [ ] 태블릿 적응 (768px-1199px)
- [ ] 모바일 대응 (768px 미만)

### 인터랙션 개선

- [ ] 드래그 앤 드롭 (선택사항)
- [ ] 키보드 단축키 (Esc, Ctrl+Enter)
- [ ] 애니메이션 및 트랜지션
- [ ] 로딩 상태 및 에러 처리

### 고급 기능

- [ ] 캔버스 복사 기능
- [ ] 진행률 시각화
- [ ] 내보내기 기능 (PDF/PNG)

## 🧪 Phase 6: 테스트 & 배포

### 테스트

- [ ] Vitest 설정
- [ ] 컴포넌트 단위 테스트
- [ ] 통합 테스트 (ChatKit)
- [ ] E2E 테스트 (Playwright)

### 배포

- [ ] Vercel 설정
- [ ] 환경 변수 구성
- [ ] 성능 최적화
- [ ] 사용자 테스트

## 🚨 우선순위 Todo

1. **즉시 시작**: React 프로젝트 생성
2. **Week 1 목표**: 기본 캔버스 UI 완성
3. **Week 2 목표**: ChatKit 통합 완료
4. **Week 3 목표**: 배포 준비 완료

## 🛠️ 개발 명령어

```bash
# 개발 시작
npm run dev

# 빌드 테스트
npm run build

# 타입 체크
npm run type-check

# 테스트 실행
npm test
```

**목표**: 4주 내에 사용자가 AI 튜터와 대화하며 비즈니스 캔버스를 완성할 수 있는 완전한 웹 애플리케이션 완성
