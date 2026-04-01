import React from 'react';
import Header from './Header';
import CanvasList from '../Sidebar/CanvasList';
import BusinessCanvas from '../Canvas/BusinessCanvas';
import ChatInterface from '../AITutor/ChatInterface';
import { useLayoutStore } from '../../store/layoutStore';

const AppLayout: React.FC = () => {
  const { leftSidebarVisible, rightSidebarVisible, toggleLeftSidebar, toggleRightSidebar } = useLayoutStore();

  // Generate dynamic grid template columns based on sidebar visibility
  const getGridColumns = () => {
    const columns = [];
    if (leftSidebarVisible) columns.push('400px');
    columns.push('1fr');
    if (rightSidebarVisible) columns.push('450px');
    return columns.join(' ');
  };

  return (
    <div className="app-layout">
      <Header />
      <main 
        className="app-main" 
        style={{ 
          gridTemplateColumns: getGridColumns(),
          transition: 'grid-template-columns 0.3s ease'
        }}
      >
        {leftSidebarVisible && (
          <aside className="sidebar">
            <CanvasList />
          </aside>
        )}
        
        <section className="canvas-area">
          {/* 좌측 사이드바 토글 */}
          <button
            onClick={toggleLeftSidebar}
            className="sidebar-toggle left-toggle"
            title={leftSidebarVisible ? '캔버스 목록 숨기기' : '캔버스 목록 보기'}
            style={{
              position: 'absolute',
              left: '0',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 20,
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              color: 'white',
              border: 'none',
              width: '1.75rem',
              height: '3rem',
              cursor: 'pointer',
              boxShadow: '2px 0 8px rgba(0, 0, 0, 0.15)',
              borderTopRightRadius: '0.5rem',
              borderBottomRightRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.875rem',
              transition: 'transform 0.2s ease-in-out'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1)'}
          >
            {leftSidebarVisible ? '◀' : '▶'}
          </button>

          {/* 우측 사이드바 토글 */}
          <button
            onClick={toggleRightSidebar}
            className="sidebar-toggle right-toggle"
            title={rightSidebarVisible ? 'AI 튜터 숨기기' : 'AI 튜터 보기'}
            style={{
              position: 'absolute',
              right: '0',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 20,
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: 'white',
              border: 'none',
              width: '1.75rem',
              height: '3rem',
              cursor: 'pointer',
              boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.15)',
              borderTopLeftRadius: '0.5rem',
              borderBottomLeftRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.875rem',
              transition: 'transform 0.2s ease-in-out'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1)'}
          >
            {rightSidebarVisible ? '▶' : '◀'}
          </button>
          
          <BusinessCanvas />
        </section>
        
        {rightSidebarVisible && (
          <aside className="chat-area">
            <ChatInterface />
          </aside>
        )}
      </main>
    </div>
  );
};

export default AppLayout;