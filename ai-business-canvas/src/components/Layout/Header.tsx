import React from 'react';
import { useCanvasStore } from '../../store/canvasStore';

const Header: React.FC = () => {
  const { getActiveCanvas, getCompletionRate, createCanvas } = useCanvasStore();
  const activeCanvas = getActiveCanvas();
  
  const canvasName = activeCanvas?.name || "캔버스를 선택하세요";
  const completionRate = activeCanvas ? getCompletionRate(activeCanvas.id) : 0;

  const handleNewCanvas = () => {
    createCanvas();
  };

  return (
    <header className="app-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h1 style={{ 
          fontSize: '1.25rem', 
          fontWeight: '700', 
          color: '#111827', 
          margin: 0 
        }}>
          📊 AI 비즈니스 캔버스
        </h1>
        <span style={{ 
          color: '#6b7280', 
          fontSize: '0.875rem' 
        }}>
          {canvasName}
        </span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ 
            fontSize: '0.875rem', 
            color: '#6b7280' 
          }}>
            진행률
          </span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <span style={{ 
            fontSize: '0.875rem', 
            fontWeight: '500', 
            color: '#374151' 
          }}>
            {completionRate}%
          </span>
        </div>
        
        <button className="btn-primary" onClick={handleNewCanvas}>
          + 새 캔버스
        </button>
      </div>
    </header>
  );
};

export default Header;