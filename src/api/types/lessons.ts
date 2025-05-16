import { DataWithPagination } from './global';

export interface LessonsDataInterface {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  url: string;
}

export interface LessonsResponseInterface extends DataWithPagination {
  data: LessonsDataInterface[];
}
