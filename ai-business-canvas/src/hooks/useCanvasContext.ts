import { useEffect } from 'react';
import { useCanvasStore } from '../store/canvasStore';

export const useCanvasContext = () => {
  const { 
    getActiveCanvas, 
    editingSection,
    canvases,
    getCompletionRate
  } = useCanvasStore();

  const activeCanvas = getActiveCanvas();

  // 캔버스 상태 변경 시 ChatKit에 컨텍스트 전달
  useEffect(() => {
    if (activeCanvas) {
      const updateContext = async () => {
        try {
          await fetch('http://localhost:8000/api/canvas/context', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              canvas_id: activeCanvas.id,
              active_section: editingSection,
              sections: activeCanvas.sections,
              completion_rate: getCompletionRate(activeCanvas.id),
            }),
          });
        } catch (error) {
          console.error('Failed to update canvas context:', error);
        }
      };

      // 디바운스를 위해 약간의 지연
      const timeoutId = setTimeout(updateContext, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [activeCanvas?.id, activeCanvas?.sections, editingSection, getCompletionRate, activeCanvas]);

  // 섹션 편집 시작 시 컨텍스트 즉시 업데이트
  const notifySectionEdit = async (sectionId: string) => {
    if (activeCanvas) {
      try {
        await fetch('http://localhost:8000/api/canvas/context', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            canvas_id: activeCanvas.id,
            active_section: sectionId,
            sections: activeCanvas.sections,
            completion_rate: getCompletionRate(activeCanvas.id),
          }),
        });
      } catch (error) {
        console.error('Failed to notify section edit:', error);
      }
    }
  };

  // Quick Action 트리거 (ChatKit 구현 시 사용)
  const triggerQuickAction = (action: 'guide' | 'analyze' | 'review') => {
    const actions = {
      guide: editingSection 
        ? `"${editingSection}" 섹션에 대한 전문적인 가이드를 제공해주세요.`
        : '현재 비즈니스 캔버스 작성에 대한 전반적인 가이드를 제공해주세요.',
      analyze: `${activeCanvas?.name || '현재 비즈니스'}의 경쟁사와 시장을 분석해주세요. 특히 차별화 요소와 기회 요소를 중심으로 분석해주세요.`,
      review: '전체 비즈니스 캔버스의 논리적 일관성과 완성도를 검토해주세요. 각 섹션 간의 연결성과 개선할 점을 알려주세요.'
    };

    return actions[action];
  };

  return {
    activeCanvas,
    editingSection,
    notifySectionEdit,
    triggerQuickAction,
    canvasCount: canvases.length,
    completionRate: activeCanvas ? getCompletionRate(activeCanvas.id) : 0
  };
};