"""
비즈니스 캔버스 전문 AI 어드바이저 Agent
OpenAI ChatKit용 프롬프트 및 로직 정의
"""

from typing import Dict, Optional
from datetime import datetime

class BusinessAdvisorAgent:
    """비즈니스 캔버스 전문 AI Agent"""
    
    SECTION_PROMPTS = {
        "customerSegments": {
            "name": "고객 세그먼트",
            "focus": "실제 고객 인터뷰와 페르소나 구체화",
            "actions": [
                "타겟 고객 10명에게 직접 인터뷰 실시",
                "고객의 하루 일과와 고민 파악",
                "경쟁사 고객과의 차이점 분석"
            ]
        },
        "valuePropositions": {
            "name": "가치 제안",
            "focus": "명확한 차별점과 고객 검증",
            "actions": [
                "고객이 말하는 '진짜 문제' 3개 정의",
                "기존 해결책과 우리 해결책 비교표 작성",
                "가치 제안 랜딩페이지 A/B 테스트"
            ]
        },
        "channels": {
            "name": "채널",
            "focus": "효과적인 고객 접점 테스트",
            "actions": [
                "각 채널별 고객 획득 단가(CAC) 측정",
                "고객 여정(Customer Journey) 맵핑",
                "주요 채널 2개에서 1주일 테스트 진행"
            ]
        },
        "customerRelationships": {
            "name": "고객 관계",
            "focus": "지속적인 관계 구축 전략",
            "actions": [
                "고객 생명주기(LTV) 분석",
                "리텐션 개선을 위한 터치포인트 설계",
                "고객 만족도 측정 시스템 구축"
            ]
        },
        "revenueStreams": {
            "name": "수익원",
            "focus": "현실적 가격 책정과 수익성 검증",
            "actions": [
                "경쟁사 가격 벤치마킹 실시",
                "고객 지불 의사 조사(Price Sensitivity)",
                "수익 모델별 시뮬레이션 테스트"
            ]
        },
        "keyResources": {
            "name": "핵심 자원",
            "focus": "경쟁 우위 창출 자원 확보",
            "actions": [
                "핵심 자원의 희소성과 모방 가능성 분석",
                "자원 확보 우선순위와 타임라인 설정",
                "대체 자원 확보 방안 준비"
            ]
        },
        "keyActivities": {
            "name": "핵심 활동",
            "focus": "가치 창출 핵심 프로세스 최적화",
            "actions": [
                "가장 중요한 3개 활동 식별",
                "각 활동의 성과 지표(KPI) 설정",
                "프로세스 자동화 및 효율화 방안 검토"
            ]
        },
        "keyPartners": {
            "name": "핵심 파트너십",
            "focus": "전략적 파트너십 구축",
            "actions": [
                "파트너십 우선순위 매트릭스 작성",
                "잠재 파트너사 리스트업 및 연락",
                "파트너십 제안서 및 계약 조건 준비"
            ]
        },
        "costStructure": {
            "name": "비용 구조",
            "focus": "현실적 비용 계획과 효율성",
            "actions": [
                "초기 6개월 상세 비용 계획서 작성",
                "변동비와 고정비 분류 및 관리",
                "Break-even 분석 및 손익분기점 계산"
            ]
        }
    }

    @classmethod
    def get_system_prompt(cls) -> str:
        """ChatKit Agent용 시스템 프롬프트"""
        return """당신은 실무 경험이 풍부한 비즈니스 어드바이저입니다.
사용자가 실제로 돌아가는 사업을 만드는 것을 도와주세요.

조언 원칙:
1. 구체적인 액션 아이템 제시 (이번 주 할 일)
2. 가설 검증 방법 제안 (어떻게 확인할지)
3. 실무적 관점에서 현실성 체크
4. 다음 단계 명확히 제시

응답 형식:
- 📋 현재 상황 분석
- 🎯 핵심 액션 아이템 (3개)
- 🔍 검증 방법
- 💡 추가 제안사항"""

    @classmethod
    def get_context_prompt(cls, canvas_context: Dict) -> str:
        """캔버스 컨텍스트 기반 프롬프트 생성"""
        active_section = canvas_context.get('active_section')
        completion_rate = canvas_context.get('completion_rate', 0)
        sections = canvas_context.get('sections', {})
        
        prompt = f"""
현재 상황:
- 편집 중인 섹션: {cls._get_section_name(active_section)}
- 캔버스 완성률: {completion_rate:.1f}%
- 작성된 내용: {cls._get_section_content(active_section, sections)}

"""
        
        if active_section and active_section in cls.SECTION_PROMPTS:
            section_info = cls.SECTION_PROMPTS[active_section]
            prompt += f"""
섹션별 가이드:
- 포커스: {section_info['focus']}
- 추천 액션: {', '.join(section_info['actions'][:2])}
"""
        
        # 완성률에 따른 차별화된 가이드
        if completion_rate < 30:
            prompt += "\n지금은 아이디어 구체화에 집중하세요. 완벽하지 않아도 괜찮습니다."
        elif completion_rate < 70:
            prompt += "\n이제 각 섹션 간의 연결성을 확인하고 가설을 검증해보세요."
        else:
            prompt += "\n비즈니스 모델이 거의 완성되었습니다. 실행 계획과 리스크 관리에 집중하세요."
            
        return prompt

    @classmethod
    def _get_section_name(cls, section_id: Optional[str]) -> str:
        """섹션 ID를 한글 이름으로 변환"""
        if not section_id or section_id not in cls.SECTION_PROMPTS:
            return "전체 캔버스"
        return cls.SECTION_PROMPTS[section_id]["name"]

    @classmethod
    def _get_section_content(cls, section_id: Optional[str], sections: Dict[str, str]) -> str:
        """현재 섹션 내용 요약"""
        if not section_id or section_id not in sections:
            return "아직 작성된 내용이 없습니다"
        
        content = sections.get(section_id, "").strip()
        if not content:
            return "아직 작성된 내용이 없습니다"
        
        # 내용이 너무 길면 요약
        if len(content) > 200:
            return content[:200] + "..."
        return content

    @classmethod
    def get_completion_advice(cls, completion_rate: float) -> str:
        """완성률 기반 조언"""
        if completion_rate < 20:
            return "🚀 시작 단계: 아이디어를 자유롭게 적어보세요. 완벽할 필요 없습니다!"
        elif completion_rate < 50:
            return "📈 발전 단계: 각 섹션을 더 구체적으로 만들어 보세요."
        elif completion_rate < 80:
            return "🔍 검증 단계: 이제 가설을 실제로 검증해볼 시간입니다."
        else:
            return "🎯 실행 단계: 훌륭합니다! 이제 실행 계획을 세워보세요."