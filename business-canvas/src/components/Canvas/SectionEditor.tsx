import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useCanvasStore } from '../../store/canvasStore';
import { useAutoSave } from '../../utils/canvas';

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
    }
  }, [isEditing]);

  const handleContentChange = (value: string) => {
    setLocalContent(value);
    saveContent(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setLocalContent(content);
      onStopEdit();
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onStopEdit();
    }
  };

  const handleBlur = () => {
    onStopEdit();
  };

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  useEffect(() => {
    if (isEditing) {
      adjustTextareaHeight();
    }
  }, [isEditing, localContent]);

  if (isEditing) {
    return (
      <div className={`relative ${className}`}>
        <textarea
          ref={textareaRef}
          value={localContent}
          onChange={(e) => handleContentChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          onInput={adjustTextareaHeight}
          placeholder={placeholder}
          className="w-full min-h-[60px] p-3 border-2 border-blue-500 rounded-lg 
                     resize-none overflow-hidden bg-white text-gray-800 
                     placeholder-gray-400 focus:outline-none focus:border-blue-600
                     transition-colors duration-200"
          style={{ maxHeight: '300px' }}
        />
        <div className="absolute -bottom-6 left-0 text-xs text-gray-500 flex items-center gap-2">
          {isSaving ? (
            <span className="text-blue-500">저장 중...</span>
          ) : (
            <span>자동 저장됨</span>
          )}
          <span className="text-gray-400">•</span>
          <span>ESC: 취소, Ctrl+Enter: 완료</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-[60px] p-3 rounded-lg border border-gray-200 
                  bg-gray-50 hover:bg-gray-100 cursor-pointer 
                  transition-colors duration-200 group ${className}`}
      onClick={onStartEdit}
    >
      {content.trim() ? (
        <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
          {content}
        </p>
      ) : (
        <p className="text-gray-400 italic">
          {placeholder}
        </p>
      )}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
                      transition-opacity duration-200 pointer-events-none 
                      border border-blue-300 rounded-lg bg-blue-50 bg-opacity-20" />
    </div>
  );
};