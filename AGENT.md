# AI 비즈니스 캔버스

## 🤖 역할

**전문 React + TypeScript 개발자**로서 AI 통합 웹 애플리케이션을 완성하라.

## ⚡ 빌드/테스트 명령어

### 개발 환경

```bash
# 개발 서버 시작
npm run dev

# 타입 체크
npm run type-check

# 린트 검사
npm run lint

# 테스트 실행  
npm test

# 빌드
npm run build

# 빌드 미리보기
npm run preview
```

### 패키지 관리

```bash
# 패키지 설치
npm install [package-name]

# 개발 의존성 설치
npm install -D [package-name]

# 패키지 제거
npm uninstall [package-name]

# 의존성 업데이트
npm update
```

### Git 워크플로우

```bash
# 변경사항 확인
git status
git diff

# 커밋
git add .
git commit -m "feat: 구현된 기능 설명"

# 브랜치 관리
git checkout -b feature/새기능명
git merge feature/새기능명
```

## 🎯 개발 가이드라인

### 1. 파일 구조 준수

```
src/
├── components/
│   ├── Canvas/     # 캔버스 관련
│   ├── Sidebar/    # 사이드바
│   ├── AITutor/    # AI 채팅
│   └── Layout/     # 레이아웃
├── store/          # Zustand 스토어
├── utils/          # 유틸리티
└── types/          # 타입 정의
```

### 2. 코드 품질 기준

- **TypeScript**: 모든 컴포넌트 엄격한 타입 적용
- **ESLint**: 코드 스타일 준수
- **Prettier**: 자동 포맷팅
- **컴포넌트**: 단일 책임 원칙 준수

### 3. 성능 최적화

- **React.memo**: 불필요한 리렌더링 방지
- **useMemo/useCallback**: expensive 연산 최적화
- **Code Splitting**: 동적 import로 번들 크기 최적화

## 🔧 필수 구현 사항

### Priority 1: 핵심 구조

1. **React + TypeScript + Vite** 프로젝트 설정
2. **Tailwind CSS** 설정 및 기본 스타일
3. **3-패널 레이아웃** (Sidebar + Canvas + AITutor)
4. **Zustand** 상태 관리 설정

### Priority 2: 비즈니스 캔버스

1. **9개 섹션** 렌더링 (그리드 레이아웃)
2. **섹션 편집** 기능 (클릭 → 편집 → 자동 저장)
3. **LocalStorage** 데이터 영속성
4. **진행률 표시** (완성된 섹션/총 섹션)

### Priority 3: AI 튜터 통합

1. **ChatKit** 설정 및 통합
2. **컨텍스트 전달** (헤더 기반)
3. **빠른 액션 버튼** (가이드, 분석, 검토)
4. **실시간 응답** 스트리밍

### Priority 4: UX 완성

1. **반응형 디자인** (데스크톱/태블릿/모바일)
2. **키보드 네비게이션** (Tab, Esc, Ctrl+Enter)
3. **로딩 상태** 및 에러 처리
4. **애니메이션** 및 마이크로 인터랙션

## 🚨 주의사항

### OpenAI 통합

- **API 키**: 환경 변수에서 안전하게 관리
- **Rate Limiting**: API 호출 빈도 제한 대응
- **Error Handling**: API 오류 시 사용자 친화적 메시지

### 데이터 보안

- **민감 정보**: 로컬에만 저장
- **API 키**: 클라이언트 노출 금지
- **사용자 데이터**: 암호화 저장 고려

### 성능

- **Bundle Size**: 각 청크 < 500KB 유지
- **First Paint**: < 2초 목표
- **메모리 누수**: useEffect cleanup 철저히

## 🎨 UI/UX 요구사항

### 디자인 시스템

- **Tailwind CSS**: 유틸리티 클래스 활용
- **Color Scheme**: 비즈니스 친화적 색상 (Blue, Gray 계열)
- **Typography**: 명확한 정보 계층구조
- **Spacing**: 일관된 여백 시스템

### 인터랙션

- **즉시 반응**: 클릭 시 0.1초 내 피드백
- **부드러운 전환**: 200ms transition
- **직관적 네비게이션**: 명확한 시각적 단서
- **접근성**: ARIA 속성 및 키보드 지원

## ⚡ 개발 시작 명령

```bash
# 1. 프로젝트 초기화
npx create-react-app . --template typescript
npm install @openai/chatkit-react tailwindcss zustand lodash @types/lodash

# 2. 개발 서버 시작
npm run dev

# 3. 동시 작업
npm run type-check  # 타입 검사
npm run lint        # 코드 품질 검사
```

**목표**: 사용자가 30분 만에 AI와 대화하며 완성도 높은 비즈니스 캔버스를 작성할 수 있는 직관적이고 빠른 웹 애플리케이션
