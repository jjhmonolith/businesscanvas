from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from typing import Dict, Optional
from datetime import datetime
import json
from dotenv import load_dotenv
from agents.business_advisor import BusinessAdvisorAgent
from openai import OpenAI

# Load environment variables
load_dotenv()

# Clean FastAPI app initialization
app = FastAPI(title="AI Business Canvas ChatKit Backend")

# Environment variables
CORS_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3002", "http://127.0.0.1:3002"]

# Initialize OpenAI client for ChatKit
openai_client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    organization=os.getenv("OPENAI_ORG_ID")
)


# Pydantic models for ChatKit integration
class CanvasContext(BaseModel):
    canvas_id: str
    active_section: Optional[str] = None
    sections: Dict[str, str] = {}
    completion_rate: float = 0.0

class ChatKitSessionRequest(BaseModel):
    canvas_context: Optional[CanvasContext] = None

class ChatKitSessionResponse(BaseModel):
    client_secret: str
    session_id: str

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# In-memory storage (for development)
canvas_contexts: Dict[str, CanvasContext] = {}

def build_agent_instructions(context: Optional[CanvasContext] = None) -> str:
    """ChatKit Agent용 시스템 지침 생성"""
    base_prompt = BusinessAdvisorAgent.get_system_prompt()
    
    if context:
        context_prompt = BusinessAdvisorAgent.get_context_prompt({
            'active_section': context.active_section,
            'completion_rate': context.completion_rate,
            'sections': context.sections,
            'canvas_id': context.canvas_id
        })
        return f"{base_prompt}\n\n{context_prompt}"
    
    return base_prompt

@app.get("/")
async def root():
    """루트 엔드포인트"""
    return {
        "service": "AI Business Canvas ChatKit Backend",
        "status": "healthy",
        "chatkit_ready": bool(os.getenv("OPENAI_API_KEY")) and bool(os.getenv("OPENAI_ORG_ID")),
        "message": "OpenAI ChatKit 연동으로 AI 채팅 지원",
        "timestamp": datetime.now().isoformat(),
        "chatkit_endpoint": "/api/chatkit/session"
    }

@app.get("/health")
async def health_check():
    """헬스 체크"""
    return {
        "status": "healthy", 
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/canvas/context")
async def update_canvas_context_endpoint(context: CanvasContext):
    """캔버스 컨텍스트 업데이트"""
    try:
        canvas_contexts[context.canvas_id] = context
        return {
            "status": "success", 
            "canvas_id": context.canvas_id,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"컨텍스트 업데이트 실패: {str(e)}"
        )

@app.get("/api/canvas/context/{canvas_id}")
async def get_canvas_context(canvas_id: str):
    """캔버스 컨텍스트 조회"""
    context = canvas_contexts.get(canvas_id)
    if not context:
        raise HTTPException(
            status_code=404, 
            detail="캔버스를 찾을 수 없습니다"
        )
    return context

@app.post("/api/chatkit/session")
async def create_chatkit_session(request: ChatKitSessionRequest):
    """실제 ChatKit 세션 생성"""
    try:
        # 캔버스 컨텍스트가 있으면 저장
        if request.canvas_context:
            canvas_contexts[request.canvas_context.canvas_id] = request.canvas_context
            canvas_id = request.canvas_context.canvas_id
            context_prompt = build_agent_instructions(request.canvas_context)
        else:
            canvas_id = "default_canvas"
            context_prompt = build_agent_instructions()
        
        # 개발용 더미 세션 반환
        print(f"개발 모드: ChatKit 더미 세션 생성 (canvas_id: {canvas_id})")
        dummy_client_secret = f"dev_secret_{canvas_id}_{datetime.now().timestamp()}"
        dummy_session_id = f"session_{canvas_id}_{int(datetime.now().timestamp())}"
        
        return ChatKitSessionResponse(
            client_secret=dummy_client_secret,
            session_id=dummy_session_id
        )
        
    except Exception as e:
        print(f"ChatKit 세션 생성 실패: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"ChatKit 세션 생성 실패: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")