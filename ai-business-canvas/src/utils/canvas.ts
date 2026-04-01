import { useCallback, useEffect, useRef } from 'react';

export const useDebounce = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedCallback as T;
};

export const useAutoSave = (
  saveFunction: (value: string) => void,
  delay: number = 500
) => {
  return useDebounce(saveFunction, delay);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getSectionDisplayName = (sectionId: string): string => {
  const sectionNames = {
    keyPartners: '핵심 파트너',
    keyActivities: '핵심 활동',
    keyResources: '핵심 자원',
    valuePropositions: '가치 제안',
    customerRelationships: '고객 관계',
    channels: '채널',
    customerSegments: '고객 세그먼트',
    costStructure: '비용 구조',
    revenueStreams: '수익원'
  };
  
  return sectionNames[sectionId as keyof typeof sectionNames] || sectionId;
};