export type BusinessType = 'hairdresser' | 'restaurant';
export type TargetAudience = 'premium' | 'normal' | 'cheap';
export type PackageTier = 169 | 249 | 499;
export type Language = 'pl' | 'en';

export interface CategoryQuestion {
  key: string;
  type: 'text' | 'boolean' | 'select' | 'multi' | 'number' | 'openingHours';
  labelKey: string;
  placeholderKey?: string;
  options?: string[];
  required: boolean;
}

export interface CategoryQuestions {
  [key: string]: CategoryQuestion[];
}

export interface WizardState {
  step: number;
  language: Language;
  businessType: BusinessType | null;
  location: string;
  pricingModel: string;
  target: TargetAudience;
  socialMedia: string[];
  package: PackageTier | null;
  categoryAnswers: Record<string, string | boolean | string[] | Record<string, { open: boolean; start: string; end: string }>>;
  paymentId: string | null;
  isDemo: boolean;
}

export interface SocialMediaPlatform {
  id: string;
  labelKey: string;
  icon: string;
}

export interface PackageOption {
  price: PackageTier;
  labelKey: string;
  descriptionKey: string;
}

export interface Post {
  week: number;
  day: string;
  date: string;
  platform: string;
  type: 'carousel' | 'video' | 'story' | 'post' | 'reel';
  copy: string;
  hashtags: string[];
  ideas: string;
}

export interface GeneratedContent {
  posts: Post[];
  isDemo: boolean;
  generatedAt: string;
}

export interface SavedPropositions {
  id: string;
  timestamp: number;
  userInput: {
    businessType: string;
    location: string;
    pricingModel: string;
    target: string;
    socialMedia: string[];
    package: number;
    language: 'pl' | 'en';
    categoryAnswers: Record<string, string | boolean | string[] | Record<string, { open: boolean; start: string; end: string }>>;
  };
  content: GeneratedContent;
}
