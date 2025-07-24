export interface Slug {
    az: string;
    en: string;
    ru: string;
}

export type InnerType = "subject" | "video_lessons" | "short_videos" | "test" | "interview" | "esse" | "critical_reading" | "old_questions";

export interface BaseContent {
    id: number;
    type: InnerType;
    title: string;
    relatedTopics: any;
}

export interface SubjectType extends BaseContent {
    type: "subject",
}

export interface VideoLessons extends BaseContent {
    type: "video_lessons",
}

export interface ShortVideos extends BaseContent {
    type: "short_videos",
}

export interface Test extends BaseContent {
    type: "test",
}

export interface Interview extends BaseContent {
    type: "interview",
}

export interface Esse extends BaseContent {
    type: "esse",
}

export interface CriticalReading extends BaseContent {
    type: "critical_reading",
}

export interface OldQuestions extends BaseContent {
    type: "old_questions",
}

export type CategoryContent = SubjectType | VideoLessons | ShortVideos | Test | Interview | Esse | CriticalReading | OldQuestions;

export interface CategoryForInners {
    id: number;
    category_name: string;
    categoryContent?: CategoryContent[];
}

export interface Inners {
    id: number;
    name: string;
    icon: string;
    iconColor: string;
    category?: CategoryForInners[];
}

export type ExamCategory = {
    id: number;
    title: string;
    description: string;
    subscriberCount: number;
    inners?: Inners[];
    slug: Slug;
    isSubscribe: boolean;
    isSubscribeMonth: number;
}

export interface ExamInterface {
    id: number;
    title: string;
    icon: string;
    description: string;
    alt_categories?: ExamCategory[];
    slug: Slug;
}
