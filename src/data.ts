export type CategoryId = 'novel' | 'essay' | 'self' | 'it'

export interface Book {
  id: string
  title: string
  author: string
  price: number
  coverColor: string
}

export interface Category {
  id: CategoryId
  name: string
  description: string
  accent: string
  accentSoft: string
  bgFrom: string
  bgTo: string
  books: Book[]
}

export const CATEGORIES: Category[] = [
  {
    id: 'novel',
    name: '소설',
    description: '인물과 서사를 통해 새로운 세계로 빠져드는 이야기들.',
    accent: 'text-rose-700',
    accentSoft: 'bg-rose-100 text-rose-700',
    bgFrom: 'from-rose-50',
    bgTo: 'to-rose-100',
    books: [
      {
        id: 'novel-1',
        title: '붉은 저녁의 약속',
        author: '김소연',
        price: 15800,
        coverColor: 'bg-rose-300',
      },
      {
        id: 'novel-2',
        title: '사라진 골목의 서점',
        author: '박진우',
        price: 14500,
        coverColor: 'bg-rose-200',
      },
      {
        id: 'novel-3',
        title: '달빛 아래의 기록',
        author: '이유진',
        price: 17200,
        coverColor: 'bg-rose-400',
      },
    ],
  },
  {
    id: 'essay',
    name: '에세이',
    description: '조용한 한 페이지가 하루의 온도를 바꾸는 순간들.',
    accent: 'text-sky-700',
    accentSoft: 'bg-sky-100 text-sky-700',
    bgFrom: 'from-sky-50',
    bgTo: 'to-sky-100',
    books: [
      {
        id: 'essay-1',
        title: '오늘은 조금 느리게 걷겠습니다',
        author: '정하늘',
        price: 13800,
        coverColor: 'bg-sky-200',
      },
      {
        id: 'essay-2',
        title: '커피 한 잔과 밤 산책',
        author: '유지원',
        price: 13200,
        coverColor: 'bg-sky-300',
      },
      {
        id: 'essay-3',
        title: '사소하지만 확실한 기록',
        author: '한민수',
        price: 14900,
        coverColor: 'bg-sky-100',
      },
    ],
  },
  {
    id: 'self',
    name: '자기계발',
    description: '하루 한 장, 방향을 잡아주는 성장의 도구들.',
    accent: 'text-emerald-700',
    accentSoft: 'bg-emerald-100 text-emerald-700',
    bgFrom: 'from-emerald-50',
    bgTo: 'to-emerald-100',
    books: [
      {
        id: 'self-1',
        title: '루틴의 힘',
        author: '이도윤',
        price: 16500,
        coverColor: 'bg-emerald-300',
      },
      {
        id: 'self-2',
        title: '작은 결정이 쌓여 인생이 된다',
        author: '서지우',
        price: 15800,
        coverColor: 'bg-emerald-200',
      },
      {
        id: 'self-3',
        title: '집중력의 재발견',
        author: '오현민',
        price: 17800,
        coverColor: 'bg-emerald-400',
      },
    ],
  },
  {
    id: 'it',
    name: 'IT / 기술',
    description: '다음 세대를 준비하는 개발자와 창작자를 위한 책들.',
    accent: 'text-amber-700',
    accentSoft: 'bg-amber-100 text-amber-800',
    bgFrom: 'from-amber-50',
    bgTo: 'to-amber-100',
    books: [
      {
        id: 'it-1',
        title: '프론트엔드 아키텍처 가이드',
        author: '김태현',
        price: 29800,
        coverColor: 'bg-amber-200',
      },
      {
        id: 'it-2',
        title: '실전 타입스크립트',
        author: '정현우',
        price: 27500,
        coverColor: 'bg-amber-300',
      },
      {
        id: 'it-3',
        title: '서비스를 만드는 사람들',
        author: '이채린',
        price: 25200,
        coverColor: 'bg-amber-100',
      },
    ],
  },
]



