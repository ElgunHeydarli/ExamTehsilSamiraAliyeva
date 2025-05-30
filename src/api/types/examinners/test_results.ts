import { Slug } from "../global";

/** ResultsInterface - Nəticələr Səhifəsi Üçün Hazırlanmış Dataların Tip Tanımlaması İmtahanı bitir düyməsi sıxıldıqdan sonra atılan səhifə Əlavə Olaraq Tətbiq Kartı Daxilindəki Dataların Tip Tanımlamaları
 * @author azadev
 */
export interface ResultsInterface {
  user: ResultUser;
  answers: AnswersMain;
  results: Results;
}

export interface ResultUser {
  name: string;
  surname: string | null;
  topic: string;
  start_date: string;
  end_date: string;
}

export interface BaseAnswers {
  id: number;
  variant: string;
  type: number;
  typeName: 'Qapalı' | 'Açıq sual';
}

export interface CorrectAnswers {
  id: number;
  value: string | null;
}

export interface AnswersMain {
  user_answers: BaseAnswers[];
  system: BaseAnswers[];
  correct_answers: CorrectAnswers[];
}

export interface Results {
  correctOptionsCount: number;
  unCorrectOptionsCount: number;
  notAnswersCount: number;
  resultPercentage: string;
}

/** ResultsForComparison - Suallara Baxış Səhifəsi Üçün Hazırlanmış Dataların Tip Tanımlaması
 * @author azadev
 */
export interface ResultsForComparison {
  exam: ResultsForComparisonQuestionsExam;
  questions: ResultsForComparisonQuestions[];
}

export interface ResultsForComparisonQuestions {
  id: number;
  title: string;
  type: number;
  variants: ResultsForComparisonQuestionsVariants[];
  checkUserAnswer: boolean;
}

export interface ResultsForComparisonQuestionsExam {
  id: number;
  title: string;
  subtitle: string;
  megasubtitle: string;
  slug: {
    az: string;
    en: string;
    ru: string;
  };
  duration: number;
  questions_count: number;
}

export interface ResultsForComparisonQuestionsVariants {
  id: number;
  title: string;
  isCorrect: boolean;
  userSelected: boolean;
}

/** **Dashboard** (Şəxsi kabinet) Üzərindəki "**Test Nəticələrim**" Bölməsi Üçün Nəzərdə Tutulub
 * @author **azadev**
 */
export interface ResultsForDashboard {
  id: number;
  topic: string;
  questionCount: number;
  questionCorrect: number;
  unQuestionCorrect: number;
  unAnswers: number;
  percentage: string;
  examSlug: Slug;
  active: boolean;
}
