/**
 * BaseInterface - id əlavə edir 
 */
export interface BaseInterface {
  id: number;
}

export interface Slug {
  az: string;
  en: string;
  ru: string;
}

export interface SeoKeywords extends BaseInterface {
  value: string;
}

export interface PaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
}

export interface DataWithPagination {
  meta: PaginationMeta;
}

export interface BaseSeo {
  id: number;
  seo_description: string;
  seo_keywords: SeoKeywords[];
}