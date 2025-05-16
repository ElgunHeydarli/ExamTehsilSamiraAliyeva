import { BaseInterface, SeoKeywords } from './global';

export interface AboutDataInterface extends BaseInterface {
  name: string;
  position: string;
  biography_title: string;
  title: string;
  biography_content: string;
  description: string;
  seo_description: string;
  seo_keywords: SeoKeywords[];
  image: string;
  pdf: string;
  published_books_count: number;
  certificates_count: number;
  years_in_profession: number;
}

export interface AboutDataResponseInterface {
    data: AboutDataInterface;
}