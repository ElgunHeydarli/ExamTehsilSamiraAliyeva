import { BaseInterface, Slug } from '../global';

export interface TestsCategoriesItems extends BaseInterface {
  title: string;
  subtitle: string;
  megasubtitle: string;
  slug: Slug;
  duration: number;
  questions_count: number;
}

export interface TestsCategories {
  category_id: number;
  category_title: string;
  items: TestsCategoriesItems[];
}

export interface TestsDataInterface {
  type: number;
  type_name: string;
  categories: TestsCategories[];
}