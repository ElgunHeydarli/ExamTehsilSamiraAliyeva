import { BaseInterface, DataWithPagination, SeoKeywords, Slug } from './global';

export interface ServicesInterface extends BaseInterface {
  title: string;
  subtitle: string;
  slug: Slug;
  description: string;
  image: string;
  icon: string;
  date: string;
  seo_keywords: SeoKeywords[];
  seo_description: string;
}

export interface ServicesResponseInterface extends DataWithPagination {
  data: ServicesInterface[];
}
