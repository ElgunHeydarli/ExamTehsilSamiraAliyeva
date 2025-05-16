import { BaseInterface, DataWithPagination, SeoKeywords, Slug } from './global';

export interface GalleryImagesMedia extends BaseInterface {
  image: string;
}

export interface GalleryImagesInterface extends BaseInterface {
  title: string;
  slug: Slug;
  seo_keywords: SeoKeywords[];
  seo_description: string;
  description: string;
  image: string;
  date: string;
  media_count: number;
  media: GalleryImagesMedia[];
}

export interface GalleryResponseInterface extends DataWithPagination {
  data: GalleryImagesInterface[];
}
