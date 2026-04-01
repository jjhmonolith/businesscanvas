import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useCanvasStore } from '../../store/canvasStore';
import { useAutoSave } from '../../utils/canvas';
// TODO: ChatKit 클라이언트 구현 시 활성화
// import { chatKitClient } from '../../services/chatkit-client';

interface SectionEditorProps {
  sectionId: string;
  content: string;
  isEditing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  placeholder?: string;
  className?: string;
}

export const SectionEditor: React.FC<SectionEditorProps> = ({
  sectionId,
  content,
  isEditing,
  onStartEdit,
  onStopEdit,
  placeholder = '내용을 입력하세요...',
  className = ''
}) => {
  const [localContent, setLocalContent] = useState(content);
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const { updateSection, getActiveCanvas } = useCanvasStore();

  // Auto-save with debounce
  const saveContent = useAutoSave((value: string) => {
    const activeCanvas = getActiveCanvas();
    if (activeCanvas) {
      setIsSaving(true);
      updateSection(activeCanvas.id, sectionId, value);
      setTimeout(() => setIsSaving(false), 200);
    }
  }, 500);

  useEffect(() => {
    setLocalContent(content);
  }, [content]);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(
        textareaRef.current.value.length,
        textareaRef.current.value.length
      );
      
      // AI에게 편집 시작을 알림
      const activeCanvas = getActiveCanvas();
      if (activeCanvas) {
        // TODO: ChatKit 구현 후 활성화
        // chatKitClient.updateCanvasContext(activeCanvas.id, sectionId);
      }
    }
  }, [isEditing, sectionId, getActiveCanvas]);

  const handleContentChange = (value: string) => {
    setLocalContent(value);
    saveContent(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setLocalContent(content);
      // AI에게 편집 취소를 알림
      const activeCanvas = getActiveCanvas();
      if (activeCanvas) {
        // TODO: ChatKit 구현 후 활성화
        // chatKitClient.updateCanvasContext(activeCanvas.id, undefined);
      }
      onStopEdit();
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      // AI에게 편집 완료를 알림
      const activeCanvas = getActiveCanvas();
      if (activeCanvas) {
        // TODO: ChatKit 구현 후 활성화
        // chatKitClient.updateCanvasContext(activeCanvas.id, undefined);
      }
      onStopEdit();
    }
  };

  const handleBlur = () => {
    // AI에게 편집 종료를 알림
    const activeCanvas = getActiveCanvas();
    if (activeCanvas) {
      // TODO: ChatKit 구현 후 활성화
      // chatKitClient.updateCanvasContext(activeCanvas.id, undefined);
    }
    onStopEdit();
  };

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      const maxHeight = Math.max(100, Math.min(300, textarea.scrollHeight));
      textarea.style.height = `${maxHeight}px`;
    }
  };

  useEffect(() => {
    if (isEditing) {
      adjustTextareaHeight();
    }
  }, [isEditing, localContent]);

  if (isEditing) {
    return (
      <div 
        className={className}
        style={{ 
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <textarea
          ref={textareaRef}
          value={localContent}
          onChange={(e) => handleContentChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          onInput={adjustTextareaHeight}
          placeholder={placeholder}
          style={{
            width: '100%',
            height: '100%',
            minHeight: '100px',
            padding: '0',
            border: 'none',
            borderRadius: '0',
            resize: 'none',
            overflow: 'hidden',
            background: 'transparent',
            color: '#374151',
            fontSize: '0.875rem',
            lineHeight: '1.5',
            outline: 'none',
            fontFamily: 'inherit'
          }}
        />
        {isSaving && (
          <div style={{
            position: 'absolute',
            bottom: '0.5rem',
            right: '0.5rem',
            fontSize: '0.75rem',
            color: '#3b82f6',
            background: 'rgba(255, 255, 255, 0.9)',
            padding: '0.25rem 0.5rem',
            borderRadius: '0.25rem'
          }}>
            저장 중...
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={className}
      onClick={onStartEdit}
      style={{
        flex: 1,
        cursor: 'pointer',
        minHeight: '80px'
      }}
    >
      {content.trim() ? (
        <div style={{
          color: '#374151',
          fontSize: '0.875rem',
          lineHeight: '1.5',
          whiteSpace: 'pre-wrap'
        }}>
          {content}
        </div>
      ) : (
        <div className="section-placeholder">
          {placeholder}
        </div>
      )}
    </div>
  );
};