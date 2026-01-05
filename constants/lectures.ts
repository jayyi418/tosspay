export interface Lecture {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  tag?: string;
  curriculum?: string[];
}

export const lectures: Lecture[] = [
  {
    id: '1',
    title: 'Next.js 마스터 클래스',
    description: 'Next.js 14 App Router를 활용한 현대적인 웹 애플리케이션 개발을 배웁니다. 서버 컴포넌트, 라우팅, 데이터 페칭 등 핵심 개념을 실전 프로젝트와 함께 학습합니다.',
    price: 99000,
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
    tag: '웹 개발',
    curriculum: [
      'Next.js 14 개요 및 환경 설정',
      'App Router 이해하기',
      '서버 컴포넌트 vs 클라이언트 컴포넌트',
      '라우팅 및 네비게이션',
      '데이터 페칭 (Server & Client)',
      '상태 관리 및 폼 처리',
      '배포 및 최적화',
    ],
  },
  {
    id: '2',
    title: 'TypeScript 실전 프로그래밍',
    description: 'TypeScript의 고급 타입 시스템과 실무에서 활용하는 패턴들을 학습합니다. 제네릭, 유틸리티 타입, 타입 가드 등을 통해 타입 안정성을 높이는 방법을 배웁니다.',
    price: 79000,
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=600&fit=crop',
    tag: '프로그래밍 언어',
    curriculum: [
      'TypeScript 기본 타입 시스템',
      '인터페이스와 타입 별칭',
      '제네릭 프로그래밍',
      '유틸리티 타입 활용',
      '타입 가드와 타입 단언',
      '고급 타입 패턴',
      '실전 프로젝트 적용',
    ],
  },
  {
    id: '3',
    title: 'React 심화 개발',
    description: 'React의 고급 개념과 패턴을 학습합니다. 커스텀 훅, Context API, 성능 최적화, 테스팅 등 실무에 필요한 스킬을 익힙니다.',
    price: 80,
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
    tag: '프론트엔드',
    curriculum: [
      'React Hooks 심화',
      '커스텀 훅 만들기',
      'Context API와 상태 관리',
      '성능 최적화 기법',
      '메모이제이션 전략',
      'React Testing Library',
      '실전 프로젝트',
    ],
  },
];

