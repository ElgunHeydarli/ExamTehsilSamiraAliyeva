import { BaseInterface, DataWithPagination, SeoKeywords, Slug } from './global';

export interface NewsMedia extends BaseInterface {
    image: string;
}

export interface NewsDataInterface {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  date: string;
  view: number;
  media: NewsMedia[];
  slug: Slug;
  seo_keywords: SeoKeywords[];
  seo_description: string;
}

export interface NewsResponseInterface extends DataWithPagination {
  data: NewsDataInterface[];
}

