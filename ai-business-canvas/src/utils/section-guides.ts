export interface SectionGuide {
  id: string;
  title: string;
  description: string;
  keyQuestions: string[];
  examples: string[];
  tips: string[];
  commonMistakes: string[];
  connections: string[];
}

export const SECTION_GUIDES: Record<string, SectionGuide> = {
  keyPartners: {
    id: 'keyPartners',
    title: '핵심 파트너',
    description: '비즈니스 모델 실행을 위해 필요한 핵심적인 파트너와 공급업체 네트워크입니다.',
    keyQuestions: [
      '우리의 핵심 파트너는 누구인가요?',
      '핵심 공급업체는 누구인가요?',
      '파트너로부터 어떤 핵심 자원을 확보하나요?',
      '파트너와 어떤 핵심 활동을 수행하나요?'
    ],
    examples: [
      '기술 파트너 (개발, 인프라 제공)',
      '공급업체 (원자재, 제품 공급)',
      '유통 파트너 (판매, 마케팅 채널)',
      '전략적 제휴 (브랜드, 고객 접근)'
    ],
    tips: [
      '비용 절감을 위한 파트너십과 위험 분산을 고려하세요',
      '파트너의 신뢰성과 장기적 관계 가능성을 평가하세요',
      '상호 이익이 되는 win-win 구조를 설계하세요'
    ],
    commonMistakes: [
      '너무 많은 파트너로 인한 복잡성',
      '파트너 의존도가 너무 높은 경우',
      '계약 조건이 명확하지 않은 경우'
    ],
    connections: ['keyActivities', 'keyResources', 'costStructure']
  },
  
  keyActivities: {
    id: 'keyActivities',
    title: '핵심 활동',
    description: '가치 제안을 실현하고 비즈니스 모델을 성공시키기 위해 반드시 수행해야 하는 주요 활동들입니다.',
    keyQuestions: [
      '우리의 가치 제안을 위해 어떤 핵심 활동이 필요한가요?',
      '고객 관계 유지를 위해 어떤 활동이 필요한가요?',
      '수익원을 위해 어떤 활동이 필요한가요?'
    ],
    examples: [
      '제품 개발 및 생산',
      '마케팅 및 브랜딩',
      '고객 서비스 및 지원',
      '플랫폼 운영 및 관리',
      '연구 개발'
    ],
    tips: [
      '가치 제안과 직접 연결되는 활동을 우선 순위로 하세요',
      '외주 가능한 활동과 내부에서 해야 할 활동을 구분하세요',
      '경쟁 우위를 만드는 활동에 집중하세요'
    ],
    commonMistakes: [
      '너무 많은 활동을 나열하여 집중력 부족',
      '가치 제안과 연결되지 않는 활동 포함',
      '실행 가능성을 고려하지 않은 활동'
    ],
    connections: ['valuePropositions', 'keyResources', 'keyPartners']
  },

  keyResources: {
    id: 'keyResources',
    title: '핵심 자원',
    description: '비즈니스 모델이 작동하기 위해 필요한 가장 중요한 자산들입니다.',
    keyQuestions: [
      '우리의 가치 제안을 위해 어떤 핵심 자원이 필요한가요?',
      '고객 관계를 위해 어떤 자원이 필요한가요?',
      '수익원을 위해 어떤 자원이 필요한가요?'
    ],
    examples: [
      '물리적 자원 (설비, 장비, 재고)',
      '지적 자원 (특허, 저작권, 데이터)',
      '인적 자원 (전문가, 개발팀)',
      '재정적 자원 (자금, 신용 한도)'
    ],
    tips: [
      '자원의 희소성과 경쟁 우위를 고려하세요',
      '내부 보유와 외부 확보의 장단점을 비교하세요',
      '자원의 효율적 활용 방안을 계획하세요'
    ],
    commonMistakes: [
      '과도한 자원 확보로 인한 비용 증가',
      '핵심이 아닌 자원에 과투자',
      '자원 확보의 실현 가능성 미고려'
    ],
    connections: ['keyActivities', 'valuePropositions', 'costStructure']
  },

  valuePropositions: {
    id: 'valuePropositions',
    title: '가치 제안',
    description: '특정 고객 세그먼트를 위해 가치를 창출하는 제품과 서비스의 번들입니다.',
    keyQuestions: [
      '고객에게 어떤 가치를 제공하나요?',
      '어떤 고객 문제를 해결하나요?',
      '어떤 고객 니즈를 충족하나요?',
      '각 고객 세그먼트에게 어떤 제품과 서비스를 제공하나요?'
    ],
    examples: [
      '새로운 기능이나 성능',
      '맞춤화 및 개인화',
      '편의성 및 사용성',
      '가격 경쟁력',
      '접근성 개선'
    ],
    tips: [
      '고객의 실제 pain point에 집중하세요',
      '경쟁사와 차별화되는 요소를 강조하세요',
      '정량적으로 측정 가능한 가치를 제시하세요'
    ],
    commonMistakes: [
      '고객 관점이 아닌 회사 관점에서 기술',
      '모호하고 추상적인 가치 제안',
      '너무 많은 가치를 나열하여 핵심 메시지 부재'
    ],
    connections: ['customerSegments', 'channels', 'customerRelationships', 'revenueStreams']
  },

  customerRelationships: {
    id: 'customerRelationships',
    title: '고객 관계',
    description: '각 고객 세그먼트와 구축하고 유지하려는 관계의 유형을 설명합니다.',
    keyQuestions: [
      '각 고객 세그먼트가 어떤 관계를 기대하나요?',
      '어떤 관계를 구축했나요?',
      '비용은 얼마나 드나요?',
      '비즈니스 모델과 어떻게 통합되나요?'
    ],
    examples: [
      '개인 맞춤 서비스',
      '셀프 서비스',
      '자동화된 서비스',
      '커뮤니티 구축',
      '공동 창작'
    ],
    tips: [
      '고객 획득, 유지, 확장 전략을 구분하세요',
      '각 관계 유형의 비용과 효과를 고려하세요',
      '고객 생애 가치를 극대화하는 관계를 설계하세요'
    ],
    commonMistakes: [
      '모든 고객에게 동일한 관계 적용',
      '관계 구축 비용 과소평가',
      '고객의 실제 기대와 불일치'
    ],
    connections: ['customerSegments', 'channels', 'revenueStreams']
  },

  channels: {
    id: 'channels',
    title: '채널',
    description: '고객 세그먼트에 도달하여 소통하고 가치 제안을 전달하는 방법입니다.',
    keyQuestions: [
      '고객이 우리를 어떻게 알기를 원하나요?',
      '어떻게 평가하나요?',
      '어떻게 구매하나요?',
      '어떻게 가치 제안을 전달하나요?',
      '구매 후 지원을 어떻게 제공하나요?'
    ],
    examples: [
      '직접 채널 (온라인, 오프라인 매장)',
      '간접 채널 (파트너, 리셀러)',
      '디지털 채널 (앱, 웹사이트, SNS)',
      '전통적 채널 (TV, 라디오, 인쇄물)'
    ],
    tips: [
      '고객의 구매 여정을 단계별로 매핑하세요',
      '채널별 효율성과 비용을 분석하세요',
      '채널 간 일관된 경험을 제공하세요'
    ],
    commonMistakes: [
      '너무 많은 채널로 인한 복잡성',
      '채널별 일관성 부족',
      '고객 선호도 무시'
    ],
    connections: ['customerSegments', 'valuePropositions', 'customerRelationships']
  },

  customerSegments: {
    id: 'customerSegments',
    title: '고객 세그먼트',
    description: '도달하고 서비스하려는 서로 다른 사람들이나 조직의 그룹입니다.',
    keyQuestions: [
      '누구를 위해 가치를 창출하나요?',
      '가장 중요한 고객은 누구인가요?',
      '고객의 특성과 행동은 어떤가요?',
      '어떻게 세분화할 수 있나요?'
    ],
    examples: [
      '대중 시장 (일반 소비자)',
      '틈새 시장 (특정 전문 분야)',
      '세분화된 시장 (유사한 니즈)',
      '다변화된 시장 (다양한 니즈)',
      '다면적 시장 (서로 다른 세그먼트)'
    ],
    tips: [
      '명확하고 측정 가능한 기준으로 세분화하세요',
      '각 세그먼트의 크기와 수익성을 평가하세요',
      '페르소나를 만들어 구체화하세요'
    ],
    commonMistakes: [
      '너무 광범위한 타겟 설정',
      '세분화 기준이 모호함',
      '실현 불가능한 세그먼트 타겟팅'
    ],
    connections: ['valuePropositions', 'channels', 'customerRelationships', 'revenueStreams']
  },

  costStructure: {
    id: 'costStructure',
    title: '비용 구조',
    description: '비즈니스 모델 운영에 발생하는 모든 비용을 설명합니다.',
    keyQuestions: [
      '비즈니스 모델에서 가장 중요한 고유 비용은 무엇인가요?',
      '가장 비싼 핵심 자원은 무엇인가요?',
      '가장 비싼 핵심 활동은 무엇인가요?'
    ],
    examples: [
      '고정 비용 (임대료, 급여)',
      '변동 비용 (원자재, 수수료)',
      '규모의 경제 (대량 구매 할인)',
      '범위의 경제 (다양한 제품 활용)'
    ],
    tips: [
      '비용 동인을 명확히 파악하세요',
      '고정비와 변동비의 비율을 고려하세요',
      '비용 최적화 방안을 지속적으로 모색하세요'
    ],
    commonMistakes: [
      '숨은 비용 간과',
      '비용 구조가 비즈니스 모델과 불일치',
      '경쟁력 있는 비용 구조 미고려'
    ],
    connections: ['keyResources', 'keyActivities', 'keyPartners']
  },

  revenueStreams: {
    id: 'revenueStreams',
    title: '수익 모델',
    description: '각 고객 세그먼트로부터 창출되는 현금 수익을 나타냅니다.',
    keyQuestions: [
      '고객이 진정으로 지불할 의향이 있는 가치는 무엇인가요?',
      '현재 무엇에 대해 지불하고 있나요?',
      '어떻게 지불하나요?',
      '어떻게 지불하는 것을 선호하나요?',
      '각 수익원이 전체 수익에서 차지하는 비중은?'
    ],
    examples: [
      '자산 판매 (일회성 결제)',
      '사용료 (사용량 기반)',
      '구독료 (정기 결제)',
      '대여/임대 (임시 사용권)',
      '라이선싱 (지적재산권 사용)',
      '중개 수수료 (거래 중개)',
      '광고료 (광고 공간 제공)'
    ],
    tips: [
      '가격 책정 메커니즘을 명확히 정의하세요',
      '고객의 지불 의향과 능력을 고려하세요',
      '다양한 수익원의 조합을 고려하세요'
    ],
    commonMistakes: [
      '단일 수익원에 과도한 의존',
      '고객 가치와 가격의 불일치',
      '수익 모델의 지속가능성 미고려'
    ],
    connections: ['customerSegments', 'valuePropositions', 'customerRelationships']
  }
};

export const getSectionGuide = (sectionId: string): SectionGuide | null => {
  return SECTION_GUIDES[sectionId] || null;
};

export const getSectionTitle = (sectionId: string): string => {
  const guide = getSectionGuide(sectionId);
  return guide?.title || '알 수 없는 섹션';
};

export const generateSectionPrompt = (
  sectionId: string, 
  currentContent: string = '',
  allSections: Record<string, string> = {}
): string => {
  const guide = getSectionGuide(sectionId);
  if (!guide) return `${sectionId} 섹션에 대한 가이드를 제공해주세요.`;

  let prompt = `"${guide.title}" 섹션에 대한 전문적인 가이드를 제공해주세요.\n\n`;
  
  if (currentContent.trim()) {
    prompt += `현재 작성된 내용: "${currentContent}"\n\n`;
    prompt += `이 내용을 바탕으로 개선 방향이나 보완할 점을 알려주세요.\n\n`;
  } else {
    prompt += `이 섹션의 목적: ${guide.description}\n\n`;
    prompt += `고려해야 할 핵심 질문들:\n`;
    guide.keyQuestions.forEach((q, i) => {
      prompt += `${i + 1}. ${q}\n`;
    });
    prompt += '\n';
  }

  // 연관된 섹션의 내용이 있으면 참고하도록 안내
  const filledConnections = guide.connections.filter(id => allSections[id]?.trim());
  if (filledConnections.length > 0) {
    prompt += `참고할 다른 섹션들:\n`;
    filledConnections.forEach(id => {
      const connectedGuide = getSectionGuide(id);
      if (connectedGuide && allSections[id]) {
        prompt += `- ${connectedGuide.title}: ${allSections[id].substring(0, 100)}...\n`;
      }
    });
    prompt += '\n';
  }

  prompt += `구체적이고 실행 가능한 조언을 해주세요.`;
  
  return prompt;
};