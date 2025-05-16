import { BaseInterface, SeoKeywords } from "./global";

export interface LessonsHeroInterface extends BaseInterface {
    title: string;
    description: string;
    seo_description: string;
    seo_keywords: SeoKeywords[];
    image: string;       
}

