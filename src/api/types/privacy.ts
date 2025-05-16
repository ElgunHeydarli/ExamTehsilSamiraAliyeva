import { BaseInterface, DataWithPagination, SeoKeywords } from './global';

export interface PrivacyDataInterface extends BaseInterface {
  title: string;
  description: string;
  seo_description: string;
  seo_keywords: SeoKeywords[];
  image: string;
}

export interface PrivacyResponseInterface extends DataWithPagination {
  data: PrivacyDataInterface;
}
