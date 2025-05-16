import { BaseInterface, DataWithPagination, SeoKeywords, Slug } from './global';

export interface LessonsMedia extends BaseInterface {
  image: string;
}

export interface LessonsAttributes extends BaseInterface {
  key: string;
  value: string;
}

export interface LessonsAllInterface extends BaseInterface {
  title: string;
  description: string;
  image: string;
  attributes: LessonsAttributes[];
  slug: Slug;
  media: LessonsMedia[];
  seo_keywords: SeoKeywords[];
  seo_description: string;
}

export interface LessonsAllResponse extends DataWithPagination {
  data: LessonsAllInterface[];
}
