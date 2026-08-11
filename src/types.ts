export type CategoryType = 'ALL' | 'FARM' | 'RECIPE' | 'REPORT' | 'HEALTH';

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryType;
  categoryName: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  coverImage: string;
  summary: string;
  content: string[];
  tags: string[];
  featured?: boolean;
  likes: number;
  relatedProduce?: string[];
}

export interface AuctionItem {
  id: string;
  name: string;
  category: 'FRUIT' | 'VEGETABLE' | 'SPECIAL';
  unit: string;
  currentPrice: number;
  prevPrice: number;
  changePercent: number;
  volumeTons: number;
  mainOrigin: string;
  grade: '특' | '상' | '보통';
  auctioneerNote: string;
  updatedAt: string;
}

export interface SeasonalProduce {
  id: string;
  name: string;
  englishName: string;
  category: 'FRUIT' | 'VEGETABLE' | 'SPECIAL';
  season: string;
  brix?: number; // Sweetness Brix degree for fruits
  firmness?: string;
  origin: string;
  farmerName: string;
  image: string;
  description: string;
  tastingNotes: string[];
  selectionTip: string;
  storageTip: string;
  estimatedAuctionPrice: string;
  isHot?: boolean;
}

export interface ConsignmentInquiry {
  farmerName: string;
  phone: string;
  produceName: string;
  region: string;
  estimatedQuantity: string;
  preferredAuctionDate: string;
  notes: string;
}

export interface Auctioneer {
  id: string;
  name: string;
  department: 'FRUIT' | 'VEGETABLE' | 'LEAFY' | 'SEASONING';
  departmentName: string;
  title: string;
  assignedItems: string[];
  phoneDirect: string;
  email?: string;
  yearsExperience: number;
  specialty: string;
  profileImage: string;
  greetingQuote: string;
  isFeatured?: boolean;
}

