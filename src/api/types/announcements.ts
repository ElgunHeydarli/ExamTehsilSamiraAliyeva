import { BaseInterface, DataWithPagination, SeoKeywords, Slug } from './global';

export interface AnnouncementsInterface extends BaseInterface {
  title: string;
  subtitle: string;
  slug: Slug;
  seo_keywords: SeoKeywords[];
  seo_description: string;
  description: string;
  image: string;
  date: string;
  view: number;
}

export interface AnnouncementsResponseInterface extends DataWithPagination {
  data: AnnouncementsInterface[];
}
