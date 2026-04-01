import React from 'react';
import { CANVAS_SECTIONS } from '../../types/canvas';
import { useCanvasStore } from '../../store/canvasStore';
import { SectionEditor } from './SectionEditor';

const BusinessCanvas: React.FC = () => {
  const { 
    getActiveCanvas, 
    editingSection, 
    setEditingSection,
    createCanvas 
  } = useCanvasStore();

  const activeCanvas = getActiveCanvas();

  // Create a default canvas if none exists
  React.useEffect(() => {
    if (!activeCanvas) {
      createCanvas();
    }
  }, [activeCanvas, createCanvas]);

  if (!activeCanvas) {
    return (
      <div className="business-canvas flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-500 mb-4">캔버스를 불러오고 있습니다...</p>
        </div>
      </div>
    );
  }

  const sections = CANVAS_SECTIONS.map(section => ({
    ...section,
    content: activeCanvas.sections[section.id as keyof typeof activeCanvas.sections] || ''
  }));

  const handleSectionClick = (sectionId: string) => {
    if (editingSection !== sectionId) {
      setEditingSection(sectionId);
    }
  };

  const handleStopEdit = () => {
    setEditingSection(null);
  };

  return (
    <div className="business-canvas">
      {sections.map(section => (
        <div 
          key={section.id} 
          className={`canvas-section ${section.className} ${section.content.trim() ? 'filled' : 'empty'} ${editingSection === section.id ? 'editing' : ''}`}
        >
          <h3 className="section-title">{section.title}</h3>
          <SectionEditor
            sectionId={section.id}
            content={section.content}
            isEditing={editingSection === section.id}
            onStartEdit={() => handleSectionClick(section.id)}
            onStopEdit={handleStopEdit}
            placeholder={`${section.title} 내용을 입력하세요...`}
            className="section-content"
          />
        </div>
      ))}
    </div>
  );
};

export default BusinessCanvas;