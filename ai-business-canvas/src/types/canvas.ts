export interface CanvasSection {
  id: string;
  title: string;
  content: string;
  placeholder: string;
  className?: string;
}

export interface BusinessCanvas {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  sections: {
    keyPartners: string;
    keyActivities: string;
    keyResources: string;
    valuePropositions: string;
    customerRelationships: string;
    channels: string;
    customerSegments: string;
    costStructure: string;
    revenueStreams: string;
  };
}

export interface CanvasStore {
  canvases: Record<string, BusinessCanvas>;
  activeCanvasId: string | null;
  activeSectionId: string | null;
  
  // Actions
  createCanvas: (name: string) => string;
  deleteCanvas: (id: string) => void;
  setActiveCanvas: (id: string) => void;
  setActiveSection: (id: string | null) => void;
  updateSection: (canvasId: string, sectionId: string, content: string) => void;
  getActiveCanvas: () => BusinessCanvas | null;
  getCompletionRate: (canvasId: string) => number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatStore {
  messages: ChatMessage[];
  isLoading: boolean;
  
  // Actions
  addMessage: (role: 'user' | 'assistant', content: string) => void;
  setLoading: (loading: boolean) => void;
  clearMessages: () => void;
}

export const CANVAS_SECTIONS: CanvasSection[] = [
  {
    id: 'keyPartners',
    title: '핵심 파트너',
    content: '',
    placeholder: '주요 파트너와 공급업체는 누구인가요?',
    className: 'key-partnerships'
  },
  {
    id: 'keyActivities',
    title: '핵심 활동',
    content: '',
    placeholder: '핵심 비즈니스 활동은 무엇인가요?',
    className: 'key-activities'
  },
  {
    id: 'keyResources',
    title: '핵심 자원',
    content: '',
    placeholder: '필요한 핵심 자원은 무엇인가요?',
    className: 'key-resources'
  },
  {
    id: 'valuePropositions',
    title: '가치 제안',
    content: '',
    placeholder: '고객에게 어떤 가치를 제공하나요?',
    className: 'value-propositions'
  },
  {
    id: 'customerRelationships',
    title: '고객 관계',
    content: '',
    placeholder: '고객과 어떤 관계를 구축할 것인가요?',
    className: 'customer-relationships'
  },
  {
    id: 'channels',
    title: '채널',
    content: '',
    placeholder: '고객에게 어떻게 다가갈 것인가요?',
    className: 'channels'
  },
  {
    id: 'customerSegments',
    title: '고객 세그먼트',
    content: '',
    placeholder: '주요 고객층은 누구인가요?',
    className: 'customer-segments'
  },
  {
    id: 'costStructure',
    title: '비용 구조',
    content: '',
    placeholder: '주요 비용 요소는 무엇인가요?',
    className: 'cost-structure'
  },
  {
    id: 'revenueStreams',
    title: '수익 모델',
    content: '',
    placeholder: '어떻게 수익을 창출할 것인가요?',
    className: 'revenue-streams'
  }
];