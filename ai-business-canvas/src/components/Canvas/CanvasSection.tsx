import React from 'react';
import { CanvasSection as CanvasSectionType } from '../../types/canvas';

interface CanvasSectionProps {
  section: CanvasSectionType;
  onClick?: () => void;
}

const CanvasSection: React.FC<CanvasSectionProps> = ({ section, onClick }) => {
  const isEmpty = !section.content || section.content.trim().length === 0;
  
  return (
    <div
      className={`canvas-section ${section.id} ${isEmpty ? 'empty' : 'filled'}`}
      onClick={onClick}
    >
      <div className="section-title">
        {section.title}
      </div>
      
      <div className="section-content">
        {isEmpty ? (
          <div className="section-placeholder">
            {section.placeholder}
          </div>
        ) : (
          <div>
            {section.content}
          </div>
        )}
      </div>
    </div>
  );
};

export default CanvasSection;