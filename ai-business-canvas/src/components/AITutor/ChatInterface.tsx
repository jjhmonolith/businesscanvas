import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useCanvasContext } from '../../hooks/useCanvasContext';

const ChatInterface: React.FC = () => {
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const chatKitRef = useRef<HTMLElement>(null);
  
  const canvasContext = useCanvasContext();
  const { activeCanvas, editingSection, completionRate } = canvasContext;

  const createChatKitSession = useCallback(async () => {
    try {
      setConnectionError(null);
      console.log('ChatKit 세션 생성 시작...');
      
      const response = await fetch('http://localhost:8000/api/chatkit/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          canvas_context: activeCanvas ? {
            canvas_id: activeCanvas.id,
            active_section: editingSection,
            sections: activeCanvas.sections,
            completion_rate: completionRate
          } : null
        }),
      });

      if (!response.ok) {
        throw new Error(`ChatKit 세션 생성 실패: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ ChatKit 세션 생성 완료:', data);
      setClientSecret(data.client_secret);
      
      return data.client_secret;
    } catch (error) {
      console.error('ChatKit 세션 생성 오류:', error);
      setConnectionError('ChatKit 연결에 실패했습니다. 잠시 후 다시 시도해주세요.');
      throw error;
    }
  }, [activeCanvas, editingSection, completionRate]);

  const getSectionName = (sectionId: string): string => {
    const sectionNames: Record<string, string> = {
      customerSegments: '고객 세그먼트',
      valuePropositions: '가치 제안',
      channels: '채널',
      customerRelationships: '고객 관계',
      revenueStreams: '수익원',
      keyResources: '핵심 자원',
      keyActivities: '핵심 활동',
      keyPartners: '핵심 파트너십',
      costStructure: '비용 구조'
    };
    return sectionNames[sectionId] || sectionId;
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      let attempts = 0;
      const maxAttempts = 50;
      
      const checkChatKit = () => {
        attempts++;
        console.log(`ChatKit 로딩 체크 시도 ${attempts}/${maxAttempts}`);
        
        const scriptLoaded = document.querySelector('script[src*="chatkit.js"]');
        console.log('ChatKit 스크립트 로딩:', !!scriptLoaded);
        
        const customElementDefined = window.customElements && window.customElements.get('openai-chatkit');
        console.log('ChatKit 웹 컴포넌트 정의:', !!customElementDefined);
        
        if (customElementDefined) {
          console.log('✅ ChatKit 웹 컴포넌트 로딩 완료');
          setIsInitialized(true);
        } else if (attempts < maxAttempts) {
          setTimeout(checkChatKit, 100);
        } else {
          console.error('❌ ChatKit 웹 컴포넌트 로딩 실패');
          setConnectionError('ChatKit 웹 컴포넌트를 로드할 수 없습니다.');
        }
      };
      
      checkChatKit();
    }
  }, []);

  useEffect(() => {
    if (isInitialized && activeCanvas) {
      createChatKitSession();
    }
  }, [isInitialized, activeCanvas?.id, editingSection, completionRate, createChatKitSession]);

  const showPlaceholder = !activeCanvas || !activeCanvas.id;

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-gray-200 bg-white">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          🤖 AI 비즈니스 튜터 (ChatKit)
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {showPlaceholder ? '캔버스를 선택해주세요' : 
           editingSection ? `${getSectionName(editingSection)} 섹션 편집 중` : 
           `완성률: ${completionRate || 0}%`}
        </p>
        {connectionError && (
          <p className="text-xs text-red-500 mt-1">{connectionError}</p>
        )}
      </div>

      {showPlaceholder ? (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center p-8">
            <div className="text-4xl mb-4">📋</div>
            <p className="text-gray-600">캔버스를 선택하거나 새로 만들어주세요.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 relative">
          {isInitialized && clientSecret ? (
            <div className="h-full w-full">
              <openai-chatkit 
                ref={chatKitRef}
                client-secret={clientSecret}
                style={{
                  height: '100%',
                  width: '100%',
                  border: 'none'
                }}
              />
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center h-full">
              <div className="text-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600 mb-2">
                  {!isInitialized ? 'ChatKit 웹 컴포넌트 로딩 중...' : 'ChatKit 세션 생성 중...'}
                </p>
                <p className="text-xs text-gray-400">개발자 도구 콘솔에서 로딩 상태 확인 가능</p>
                {connectionError && (
                  <p className="text-red-500 text-sm mt-2">{connectionError}</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatInterface;