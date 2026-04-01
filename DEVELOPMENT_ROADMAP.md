# ChatKit 통합 개발 로드맵 & 실행 가이드

**프로젝트**: AI 비즈니스 캔버스 ChatKit 통합  
**상태**: 개발 준비 완료  
**예상 소요 시간**: 5-13시간 (단계별)

---

## 🚀 현재 환경 상태

### ✅ 준비 완료 사항
- **프론트엔드**: React + TypeScript, @openai/chatkit-react 설치됨
- **백엔드**: 깔끔한 FastAPI 구조, ChatKit Python SDK 준비됨  
- **코드베이스**: 잘못된 구현 완전 제거, 빌드 성공
- **UI/UX**: 우측 채팅 영역 플레이스홀더 배치 완료
- **상태 관리**: 캔버스 편집 상태 실시간 추적 시스템

### 🔧 추가 설정 필요
- **환경 변수**: OpenAI API 키, ChatKit 도메인 키
- **백엔드 의존성**: ChatKit Python SDK 설치
- **테스트 환경**: 개발 서버 동시 실행 스크립트

---

## 📋 3단계 개발 계획

### 🎯 Phase 1: 기본 ChatKit 연결 (2-3시간)

#### 목표
- ChatKit 기본 대화 기능 구현
- Frontend-Backend 연결 테스트
- 간단한 AI 응답 확인

#### Backend 작업 (1-1.5시간)
```bash
# 1. 의존성 설치
cd backend
pip install openai-chatkit openai

# 2. 환경 변수 설정
echo "OPENAI_API_KEY=your_key_here" > .env
echo "CHATKIT_DOMAIN_KEY=business-canvas-tutor" >> .env

# 3. ChatKit 서버 구현
# main.py에 ChatKit 서버 클래스 추가
```

#### Frontend 작업 (1-1.5시간)
```bash
# 1. ChatInterface 컴포넌트 재작성
# src/components/AITutor/ChatInterface.tsx

# 2. 환경 변수 설정
echo "REACT_APP_API_URL=http://localhost:8000" > .env.local

# 3. 테스트
npm start
```

#### 성공 기준
- [ ] ChatKit 컴포넌트 렌더링 성공
- [ ] "안녕하세요" 메시지 전송/수신 테스트
- [ ] Frontend-Backend 연결 확인

### 🎯 Phase 2: 컨텍스트 인식 AI 튜터 (3-4시간)

#### 목표
- 캔버스 편집 상태 실시간 감지
- 섹션별 맞춤 AI 조언
- 비즈니스 캔버스 전문 프롬프트

#### Backend 작업 (2시간)
```python
# 1. 비즈니스 캔버스 전문 Agent 구성
business_canvas_agent = Agent(
    name="Business Canvas Expert",
    instructions="""
    당신은 MBA 수준의 비즈니스 모델 캔버스 전문가입니다.
    현재 사용자가 편집 중인 섹션과 캔버스 전체 상황을 고려하여
    구체적이고 실용적인 조언을 제공하세요.
    """,
    model="gpt-4"
)

# 2. 섹션별 가이드 Tool 구현
@tool
def get_section_guide(section_id: str, current_content: str):
    # 각 섹션별 전문 가이드 반환
    pass

# 3. ChatKit 서버와 캔버스 API 연동
```

#### Frontend 작업 (1-2시간)
```typescript
// 1. useCanvasContext 훅 활성화
// 캔버스 상태 변경 시 ChatKit에 실시간 전송

// 2. 시작 화면 프롬프트 구성
const startScreenPrompts = [
  { label: '현재 섹션 도움말', prompt: '지금 편집 중인 섹션에 대해 조언해주세요' },
  { label: '시장 분석', prompt: '우리 비즈니스의 시장 상황을 분석해주세요' },
  { label: '전체 검토', prompt: '캔버스 전체 일관성을 확인해주세요' }
];

// 3. 섹션 편집 시 자동 컨텍스트 전송
```

#### 성공 기준
- [ ] 섹션 편집 시작 시 AI가 자동으로 해당 섹션 가이드 제공
- [ ] 캔버스 완성률에 따른 차별화된 조언
- [ ] "가치 제안" 편집 중 "고객 세그먼트"와의 연관성 언급

### 🎯 Phase 3: 고급 기능 (4-6시간, 선택사항)

#### 목표
- 시장 분석 도구
- 섹션 간 일관성 검증
- 액션 버튼 및 위젯

#### 고급 Tools 구현
```python
@tool
def analyze_market(business_type: str, target_market: str):
    """시장 및 경쟁사 분석"""
    # 웹 검색 API 연동 또는 미리 구성된 시장 데이터 활용
    pass

@tool  
def validate_canvas_consistency(canvas_sections: dict):
    """9개 섹션 간 논리적 일관성 검증"""
    # 가치제안 ↔ 고객세그먼트 ↔ 채널 일관성 등
    pass

@tool
def generate_business_summary(canvas_data: dict):
    """완성된 캔버스 기반 비즈니스 플랜 요약"""
    pass
```

#### UX 개선
- 각 캔버스 섹션에 "AI 조언" 버튼
- 드래그 앤 드롭으로 텍스트를 채팅창에 전송
- 완성률 증가 시 축하 애니메이션

#### 성공 기준
- [ ] "시장 분석 요청" → 구체적 경쟁사 및 시장 트렌드 제공
- [ ] "일관성 검토" → 섹션 간 모순점 발견 및 개선 제안
- [ ] 80% 완성 시 자동 비즈니스 플랜 요약 생성

---

## 🛠️ 개발 환경 설정 가이드

### 1단계: 환경 변수 설정
```bash
# Backend (.env)
cd backend
cat > .env << EOF
OPENAI_API_KEY=sk-your-openai-api-key
CHATKIT_DOMAIN_KEY=business-canvas-tutor
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
EOF

# Frontend (.env.local)
cd ../ai-business-canvas
cat > .env.local << EOF
REACT_APP_API_URL=http://localhost:8000
REACT_APP_CHATKIT_DOMAIN=business-canvas-tutor
EOF
```

### 2단계: 개발 서버 실행 스크립트
```bash
# 루트 디렉토리에 start-dev.sh 생성
#!/bin/bash

# Backend 시작
cd backend
pip install -r requirements.txt
python main.py &
BACKEND_PID=$!

# Frontend 시작  
cd ../ai-business-canvas
npm start &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Press Ctrl+C to stop both servers"

# Ctrl+C 시 두 프로세스 모두 종료
trap "kill $BACKEND_PID $FRONTEND_PID" INT
wait
```

### 3단계: 테스트 체크리스트
```markdown
## Phase 1 테스트
- [ ] http://localhost:3000 접속 성공
- [ ] 우측 "튜터" 버튼 클릭 시 ChatKit 컴포넌트 표시
- [ ] "안녕하세요" 메시지 전송 → AI 응답 수신
- [ ] 브라우저 콘솔 에러 없음

## Phase 2 테스트
- [ ] 캔버스 섹션 클릭하여 편집 시작
- [ ] AI가 해당 섹션에 대한 가이드 자동 제공
- [ ] 시작 화면 프롬프트 3개 정상 동작
- [ ] 완성률 변경 시 ChatKit에 컨텍스트 전송 확인

## Phase 3 테스트
- [ ] "시장 분석해주세요" → 구체적 분석 결과
- [ ] "일관성 검토해주세요" → 섹션 간 연관성 검토
- [ ] 액션 버튼 정상 동작
```

---

## 🚨 예상 이슈 및 해결 방안

### 1. OpenAI API 한도 초과
**문제**: 개발 중 API 호출 과다  
**해결**: 
```python
# API 호출 캐싱 및 제한
@lru_cache(maxsize=100)
def get_cached_response(prompt_hash):
    pass

# Rate limiting
@ratelimit(calls=10, period=60)  # 분당 10회 제한
def chatkit_endpoint():
    pass
```

### 2. ChatKit 컴포넌트 렌더링 실패
**문제**: React 19 버전 호환성  
**해결**:
```bash
# 호환 가능한 React 버전 확인
npm ls react react-dom
# 필요시 다운그레이드: npm install react@18 react-dom@18
```

### 3. CORS 오류
**문제**: Frontend-Backend 연결 실패  
**해결**:
```python
# main.py에서 CORS 설정 강화
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 4. 실시간 컨텍스트 동기화 지연
**문제**: 섹션 편집 시 ChatKit 업데이트 늦음  
**해결**:
```typescript
// useCanvasContext.ts - 디바운스 최적화
const debouncedUpdate = useMemo(() => 
  debounce(updateContext, 300), []);  // 300ms로 단축
```

---

## 📊 성공 측정 지표

### 기술적 지표
```yaml
성능:
  - API 응답 시간: < 3초 (95%tile)
  - Frontend 렌더링: < 1초
  - 메모리 사용량: < 200MB (Frontend + Backend)

안정성:
  - 빌드 성공률: 100%
  - ChatKit 연결 성공률: > 95%
  - 에러 발생률: < 1%

호환성:
  - 브라우저 지원: Chrome, Firefox, Safari 최신 2버전
  - 모바일 반응형: 태블릿 이상 지원
```

### 사용자 경험 지표
```yaml
효과성:
  - AI 응답 관련성: > 90% (주관적 평가)
  - 캔버스 완성률 개선: 기존 대비 +20%
  - 사용자 재방문률: +15%

사용성:
  - 첫 대화까지 소요 시간: < 10초
  - 평균 대화 세션 시간: 3-5분
  - 사용자 만족도: > 4.0/5.0
```

---

## 🎉 최종 목표

### 완성된 시스템의 모습
1. **스마트 컨텍스트 인식**: 사용자가 어떤 섹션을 편집하든 즉시 관련 조언
2. **전문가 수준 조언**: MBA 수준의 구체적이고 실용적인 비즈니스 가이드
3. **실시간 상호작용**: 캔버스 작성과 AI 대화가 자연스럽게 연동
4. **완성도 향상**: 사용자의 비즈니스 캔버스 완성률 및 품질 크게 개선

### 다음 확장 가능성
- **음성 대화**: Web Speech API 연동
- **시각적 분석**: 차트 및 다이어그램 생성
- **협업 기능**: 팀원과 실시간 캔버스 공유
- **AI 워크샵 모드**: 단계별 가이드 진행

**지금 바로 Phase 1부터 시작하여 단계별로 구현하면 완벽한 AI 비즈니스 튜터 시스템을 만들 수 있습니다!** 🚀