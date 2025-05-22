import { BaseInterface, BaseSeo, Slug } from './global';

// CATEGORIES
export interface ExamSubCategories extends BaseInterface {
  title: string;
  image: string;
  hasActiveSubscription: boolean;
  hasTopic: boolean | null;
  hasVideo: boolean | null;
  hasExam: boolean | null;
  hasEssayExample: boolean | null;
  hasInterviewPreparation: boolean | null;
  hasCriticalReading: boolean | null;
  topicIcon: string | null;
  videoIcon: string | null;
  examIcon: string | null;
  essayExampleIcon: string | null;
  interviewPreparationIcon: string | null;
  criticalReadingIcon: string | null;
  subscriptionsCount: number;
  slug: Slug;
}

export interface ExamCategoriesInterface extends BaseSeo {
  title: string;
  image: string;
  description: string;
  slug: Slug;
  subcategories: ExamSubCategories[];
}

// CATEGORIES SUB WITH AUTH
export interface ExamSubCategoriesWithAuth extends BaseSeo {
  title: string;
  slug: Slug;
  image: string;
  description: string;
  subcategories: ExamSubCategories[];
}

// EXAM BANNER
export interface ExamBannerInterface extends BaseSeo {
  title: string;
  exam_online_title: string;
  description: string;
  image: string;
  exam_online_image: string;
  categoryCount: number;
  subscriptionsCount: number;
}
