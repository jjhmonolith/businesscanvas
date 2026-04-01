from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse, StreamingResponse, Response
from pydantic import BaseModel
import os
import json
from typing import Dict, Any, List, Optional, AsyncIterator
from datetime import datetime
import uuid
import openai

from chatkit.server import ChatKitServer, ThreadMetadata, UserMessageItem, ThreadStreamEvent, StreamingResult
from chatkit.store import Store, default_generate_id, StoreItemType, Page
from chatkit.agents import AgentContext, stream_agent_response, simple_to_agent_input
from chatkit.types import ThreadItem, Attachment
from agents import Agent, Runner, function_tool, RunContextWrapper

app = FastAPI(title="AI Business Canvas ChatKit Backend")

# Environment variables
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
CHATKIT_DOMAIN_KEY = os.getenv("CHATKIT_DOMAIN_KEY", "local-dev")

# OpenAI client setup
openai_client = None
if OPENAI_API_KEY and OPENAI_API_KEY != "demo_key_for_testing":
    openai_client = openai.OpenAI(api_key=OPENAI_API_KEY)

class SessionRequest(BaseModel):
    user_id: Optional[str] = None

class CanvasContext(BaseModel):
    canvas_id: str
    active_section: Optional[str] = None
    sections: Dict[str, str] = {}
    completion_rate: float = 0.0

# Canvas context storage
canvas_contexts: Dict[str, CanvasContext] = {}

# 간단한 메모리 기반 Store 구현
class SimpleMemoryStore(Store[AgentContext]):
    def __init__(self):
        self.threads: Dict[str, ThreadMetadata] = {}
        self.thread_items: Dict[str, List[ThreadItem]] = {}
        self.attachments: Dict[str, Attachment] = {}

    async def load_thread(self, thread_id: str, context: AgentContext) -> ThreadMetadata:
        if thread_id not in self.threads:
            thread = ThreadMetadata(id=thread_id, created_at=datetime.now().isoformat())
            self.threads[thread_id] = thread
            self.thread_items[thread_id] = []
        return self.threads[thread_id]

    async def save_thread(self, thread: ThreadMetadata, context: AgentContext) -> None:
        self.threads[thread.id] = thread

    async def load_thread_items(
        self, thread_id: str, after: str | None, limit: int, order: str, context: AgentContext,
    ) -> Page[ThreadItem]:
        items = self.thread_items.get(thread_id, [])
        return Page(items=items[:limit], has_next=False)

    async def add_thread_item(self, thread_id: str, item: ThreadItem, context: AgentContext) -> None:
        if thread_id not in self.thread_items:
            self.thread_items[thread_id] = []
        self.thread_items[thread_id].append(item)

    async def save_item(self, thread_id: str, item: ThreadItem, context: AgentContext) -> None:
        if thread_id not in self.thread_items:
            self.thread_items[thread_id] = []
        
        for i, existing_item in enumerate(self.thread_items[thread_id]):
            if existing_item.id == item.id:
                self.thread_items[thread_id][i] = item
                return
        
        self.thread_items[thread_id].append(item)

    async def load_item(self, thread_id: str, item_id: str, context: AgentContext) -> ThreadItem:
        items = self.thread_items.get(thread_id, [])
        for item in items:
            if item.id == item_id:
                return item
        raise ValueError(f"Item {item_id} not found")

    async def delete_thread(self, thread_id: str, context: AgentContext) -> None:
        if thread_id in self.threads:
            del self.threads[thread_id]
        if thread_id in self.thread_items:
            del self.thread_items[thread_id]

    async def delete_thread_item(self, thread_id: str, item_id: str, context: AgentContext) -> None:
        if thread_id in self.thread_items:
            self.thread_items[thread_id] = [
                item for item in self.thread_items[thread_id] if item.id != item_id
            ]

    async def save_attachment(self, attachment: Attachment, context: AgentContext) -> None:
        self.attachments[attachment.id] = attachment

    async def load_attachment(self, attachment_id: str, context: AgentContext) -> Attachment:
        if attachment_id not in self.attachments:
            raise ValueError(f"Attachment {attachment_id} not found")
        return self.attachments[attachment_id]

    async def delete_attachment(self, attachment_id: str, context: AgentContext) -> None:
        if attachment_id in self.attachments:
            del self.attachments[attachment_id]

    async def load_threads(
        self, limit: int, after: str | None, order: str, context: AgentContext,
    ) -> Page[ThreadMetadata]:
        threads = list(self.threads.values())
        return Page(items=threads[:limit], has_next=False)

@function_tool(description_override="캔버스 컨텍스트를 받아서 AI가 현재 비즈니스 캔버스 상태를 파악할 수 있게 함", strict_mode=False)
async def update_canvas_context(
    ctx: RunContextWrapper[AgentContext],
    canvas_id: str,
    active_section: Optional[str] = None,
    sections: Optional[Dict[str, str]] = None,
    completion_rate: float = 0.0
) -> Dict[str, str]:
    canvas_contexts[canvas_id] = CanvasContext(
        canvas_id=canvas_id,
        active_section=active_section,
        sections=sections or {},
        completion_rate=completion_rate
    )
    
    return {
        "status": "success",
        "canvas_id": canvas_id,
        "active_section": active_section or "없음",
        "completion_rate": f"{completion_rate:.1f}%",
        "sections_filled": str(len([s for s in (sections or {}).values() if s.strip()]))
    }

@function_tool(description_override="현재 편집 중인 섹션에 대한 전문적인 비즈니스 가이드를 제공", strict_mode=False)
async def provide_section_guide(
    ctx: RunContextWrapper[AgentContext],
    canvas_id: str,
    section_id: Optional[str] = None
) -> Dict[str, str]:
    section_guides = {
        "keyPartners": "핵심 파트너: 비즈니스 성공을 위해 필수적인 전략적 파트너들을 식별합니다.",
        "keyActivities": "핵심 활동: 가치 제안을 실현하기 위해 반드시 수행해야 하는 주요 활동들입니다.",
        "keyResources": "핵심 자원: 비즈니스 모델 실행에 필요한 가장 중요한 자산들입니다.",
        "valuePropositions": "가치 제안: 고객에게 제공하는 독특한 가치와 이익입니다.",
        "customerRelationships": "고객 관계: 고객과 구축하고 유지하려는 관계의 유형입니다.",
        "channels": "채널: 고객에게 가치 제안을 전달하고 소통하는 방법입니다.",
        "customerSegments": "고객 세그먼트: 서로 다른 특성을 가진 고객 그룹들을 정의합니다.",
        "costStructure": "비용 구조: 비즈니스 모델 운영에 발생하는 모든 비용들입니다.",
        "revenueStreams": "수익 모델: 각 고객 세그먼트로부터 수익을 창출하는 방법입니다."
    }
    
    current_section = section_id or canvas_contexts.get(canvas_id, CanvasContext(canvas_id="")).active_section
    guide = section_guides.get(current_section, "전체 비즈니스 캔버스의 균형과 일관성을 확인하세요.")
    
    return {
        "section": current_section or "전체",
        "guide": guide,
        "tip": "각 섹션은 서로 연관되어 있습니다."
    }

# AI Agent 설정
business_canvas_agent = Agent[AgentContext](
    name="AI Business Canvas Tutor",
    instructions="""
    당신은 전문적인 비즈니스 캔버스 작성 튜터입니다.
    비즈니스 모델 캔버스 9개 섹션에 대한 전문적 조언을 제공하고,
    각 섹션 간의 논리적 연관성을 검토하며,
    실용적이고 구체적인 가이드라인을 제시합니다.
    """,
    tools=[update_canvas_context, provide_section_guide],
    model="gpt-4o-mini"
)

# ChatKit 서버 클래스
class BusinessCanvasChatKitServer(ChatKitServer):
    def __init__(self):
        store = SimpleMemoryStore()
        super().__init__(store)
    
    async def respond(
        self,
        thread: ThreadMetadata,
        input: UserMessageItem | None,
        context: Any,
    ) -> AsyncIterator[ThreadStreamEvent]:
        agent_context = AgentContext(
            thread=thread,
            store=self.store,
            request_context=context,
        )
        
        result = Runner.run_streamed(
            business_canvas_agent,
            await simple_to_agent_input(input) if input else [],
            context=agent_context,
        )
        
        async for event in stream_agent_response(agent_context, result):
            yield event

# ChatKit 서버 인스턴스
chatkit_server = BusinessCanvasChatKitServer()

@app.post("/api/chatkit/session")
async def create_chatkit_session(request: SessionRequest):
    try:
        user_id = request.user_id or f"user_{uuid.uuid4().hex[:8]}"
        client_secret = f"cs_{uuid.uuid4().hex}"
        
        return JSONResponse(content={
            "client_secret": client_secret,
            "user_id": user_id,
            "domain_key": CHATKIT_DOMAIN_KEY
        })
    except Exception as e:
        print(f"Session creation error: {e}")
        raise HTTPException(status_code=500, detail=f"세션 생성 실패: {str(e)}")

@app.post("/chatkit")
async def chatkit_endpoint(request: Request):
    try:
        context = {"request": request}
        payload = await request.body()
        result = await chatkit_server.process(payload, context)
        
        if isinstance(result, StreamingResult):
            return StreamingResponse(result, media_type="text/event-stream")
        if hasattr(result, "json"):
            return Response(content=result.json, media_type="application/json")
        return JSONResponse(result)
            
    except Exception as e:
        print(f"ChatKit endpoint error: {e}")
        raise HTTPException(status_code=500, detail=f"ChatKit 처리 실패: {str(e)}")

@app.post("/api/canvas/context")
async def update_canvas_context_endpoint(context: CanvasContext):
    try:
        canvas_contexts[context.canvas_id] = context
        return {"status": "success", "canvas_id": context.canvas_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"컨텍스트 업데이트 실패: {str(e)}")

@app.get("/api/canvas/context/{canvas_id}")
async def get_canvas_context(canvas_id: str):
    context = canvas_contexts.get(canvas_id)
    if not context:
        raise HTTPException(status_code=404, detail="캔버스를 찾을 수 없습니다")
    return context

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

# CORS 핸들링을 위한 미들웨어 추가
@app.middleware("http")
async def add_cors_header(request, call_next):
    response = await call_next(request)
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "*"
    return response

@app.options("/{path:path}")
async def options_handler():
    return Response(headers={
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "*",
        "Access-Control-Allow-Headers": "*",
    })

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)