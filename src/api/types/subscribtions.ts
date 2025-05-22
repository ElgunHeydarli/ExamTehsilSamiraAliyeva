import { BaseInterface, DataWithPagination, Slug } from './global';

export interface SubscribeInterface extends BaseInterface {
  package_name: string;
  package_icon: string;
  date: string;
  order_text: string;
  subCategoryName: string;
  active: boolean;
  slug: Slug;
}

export interface SubscribeResponseInterface extends DataWithPagination {
  data: SubscribeInterface[];
}
