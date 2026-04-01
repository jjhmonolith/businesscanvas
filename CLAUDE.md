# Claude Code 지침 - ChatKit 통합 Phase 1

이 프로젝트는 Ralph 자동화로 진행됩니다.

## 작업 순서
1. PRD_CHATKIT_PHASE1.md 파일을 읽고 요구사항 이해
2. 기존 프로젝트 구조 분석 (캔버스 편집 시스템 이해)
3. Backend ChatKit 서버 구현
4. Frontend ChatInterface 컴포넌트 재작성
5. 캔버스 컨텍스트 실시간 연동 구현
6. 통합 테스트 및 검증

## 중요 규칙
- 기존 캔버스 편집 기능에 절대 영향 주지 않기
- 한 번에 한 기능씩 구현하고 테스트
- ChatKit 연결 실패 시 에러 처리 필수
- 모든 파일 변경 후 git add . && git commit -m "작업내용"

## 기술 스택 제한
- Backend: FastAPI + OpenAI ChatKit Python SDK + GPT-4
- Frontend: React 19 + TypeScript + @openai/chatkit-react (이미 설치됨)
- 기존 Zustand 상태 관리 활용

## 프로젝트 구조 이해 필수
- ai-business-canvas/: React 프론트엔드
- backend/: FastAPI 서버
- 3열 그리드 레이아웃: 좌측(캔버스 목록), 중앙(편집기), 우측(AI 채팅)

현재 단계: ChatKit 서버 기본 구현부터 시작