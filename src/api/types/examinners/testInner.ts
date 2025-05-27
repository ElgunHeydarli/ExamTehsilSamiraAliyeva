import { Slug } from "../global";

export type QuestionType = 1 | 2;

export interface ExamWithTest {
    id: number;
    title: string;
    subtitle: string;
    megasubtitle: string;
    slug: Slug;
    duration: number;
    questions_count: number;
}

export interface ExamQuestionsVariants {
    id: number;
    title: string;
    variant: string | null;
}

export interface ExamQuestions {
    id: number;
    title: string;
    type: QuestionType;
    variants: ExamQuestionsVariants[];
}

export interface TestInnerInterface {
    exam: ExamWithTest;
    questions: ExamQuestions[];
}