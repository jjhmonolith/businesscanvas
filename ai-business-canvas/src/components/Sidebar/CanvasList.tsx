import React from 'react';
import { useCanvasStore } from '../../store/canvasStore';
import { formatDate } from '../../utils/canvas';

const CanvasList: React.FC = () => {
  const { 
    canvases, 
    activeCanvasId, 
    setActiveCanvas, 
    createCanvas, 
    deleteCanvas,
    getCompletionRate 
  } = useCanvasStore();

  const handleCanvasClick = (canvasId: string) => {
    setActiveCanvas(canvasId);
  };

  const handleNewCanvas = () => {
    createCanvas();
  };

  const handleDeleteCanvas = (e: React.MouseEvent, canvasId: string) => {
    e.stopPropagation();
    if (window.confirm('정말로 이 캔버스를 삭제하시겠습니까?')) {
      deleteCanvas(canvasId);
    }
  };

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '1.5rem' 
      }}>
        <h3 style={{ 
          fontSize: '1rem', 
          fontWeight: '600', 
          color: '#111827',
          margin: 0 
        }}>
          캔버스 목록
        </h3>
        <button 
          className="btn-secondary"
          onClick={handleNewCanvas}
          style={{ padding: '0.375rem 0.75rem', fontSize: '0.75rem' }}
        >
          + 새로 만들기
        </button>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        {canvases.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '2rem', 
            color: '#6b7280', 
            fontSize: '0.875rem' 
          }}>
            아직 생성된 캔버스가 없습니다.
            <br />
            새 캔버스를 만들어보세요!
          </div>
        ) : (
          canvases.map(canvas => {
            const completionRate = getCompletionRate(canvas.id);
            return (
              <div
                key={canvas.id}
                className={`canvas-list-item ${canvas.id === activeCanvasId ? 'active' : ''}`}
                onClick={() => handleCanvasClick(canvas.id)}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  marginBottom: '0.25rem'
                }}>
                  <h4 style={{ 
                    fontSize: '0.875rem', 
                    fontWeight: '500', 
                    margin: 0,
                    lineHeight: '1.25',
                    flex: 1,
                    marginRight: '0.5rem'
                  }}>
                    {canvas.name}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      color: '#6b7280' 
                    }}>
                      {completionRate}%
                    </span>
                    <button
                      onClick={(e) => handleDeleteCanvas(e, canvas.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ef4444',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        padding: '0.25rem'
                      }}
                      title="캔버스 삭제"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center' 
                }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: '#9ca3af' 
                  }}>
                    {formatDate(canvas.updatedAt)}
                  </span>
                  
                  <div style={{ 
                    width: '60px', 
                    height: '4px', 
                    background: '#e5e7eb', 
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <div 
                      style={{ 
                        width: `${completionRate}%`, 
                        height: '100%',
                        background: completionRate >= 80 ? '#10b981' : 
                                   completionRate >= 50 ? '#f59e0b' : '#3b82f6'
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div style={{ 
        padding: '1rem', 
        background: '#f8fafc', 
        borderRadius: '0.5rem',
        marginTop: '2rem'
      }}>
        <h4 style={{ 
          fontSize: '0.875rem', 
          fontWeight: '600', 
          color: '#374151', 
          margin: '0 0 0.5rem 0' 
        }}>
          💡 팁
        </h4>
        <p style={{ 
          fontSize: '0.75rem', 
          color: '#6b7280', 
          margin: 0,
          lineHeight: '1.4'
        }}>
          각 섹션을 클릭하여 편집할 수 있습니다. AI 튜터가 실시간으로 도움을 드립니다.
        </p>
      </div>
    </div>
  );
};

export default CanvasList;