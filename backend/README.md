# AI Business Canvas ChatKit Backend

OpenAI ChatKit을 사용한 AI 비즈니스 캔버스 튜터 백엔드 서버

## 🚀 설정 및 실행

### 1. 의존성 설치
```bash
cd backend
pip install -r requirements.txt
```

### 2. 환경 변수 설정
```bash
cp .env.example .env
# .env 파일을 편집하여 실제 API 키 입력
```

### 3. 서버 실행
```bash
python main.py
```

서버는 `http://localhost:8000`에서 실행됩니다.

## 📡 API 엔드포인트

### ChatKit 관련
- `POST /api/chatkit/session` - ChatKit 세션 생성
- `POST /api/canvas/context` - 캔버스 컨텍스트 업데이트
- `GET /api/canvas/context/{canvas_id}` - 캔버스 컨텍스트 조회
- `GET /health` - 헬스 체크

### ChatKit 세션 생성 예시
```bash
curl -X POST http://localhost:8000/api/chatkit/session \
  -H "Content-Type: application/json" \
  -d '{"user_id": "user123"}'
```

## 🤖 AI Agent 기능

### 1. 캔버스 컨텍스트 인식
- 현재 편집 중인 섹션 자동 감지
- 캔버스 완성도 실시간 추적
- 섹션별 맞춤 조언 제공

### 2. 전문 비즈니스 가이드
- 9개 섹션별 상세 가이드
- 섹션 간 연관성 분석
- 실용적 조언 및 예시 제공

### 3. 시장 분석 (예정)
- 웹 검색 기반 경쟁사 분석
- 시장 트렌드 조사
- 기회 요소 식별

## 🔧 개발 환경

### 필수 환경 변수
```
OPENAI_API_KEY=your_openai_api_key
CHATKIT_DOMAIN_KEY=local-dev
CHATKIT_SESSION_SECRET=your_session_secret
PORT=8000
CORS_ORIGINS=http://localhost:3000,http://localhost:3001,http://localhost:3002
```

### 개발 서버 실행
```bash
# 개발 모드 (자동 재시작)
uvicorn main:app --reload --port 8000

# 프로덕션 모드
python main.py
```

## 🔗 프론트엔드 연동

프론트엔드에서는 다음과 같이 연동:

```typescript
const { control } = useChatKit({
  api: {
    async getClientSecret() {
      const res = await fetch('http://localhost:8000/api/chatkit/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: 'user123' })
      });
      const { client_secret } = await res.json();
      return client_secret;
    }
  }
});
```