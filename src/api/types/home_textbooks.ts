import { Slug } from './global';

export interface HomeTextBooks {
  title: string;
  subtitle: string;
  image: string;
  slug: Slug;
}

export interface HomeTextBooksResponse {
  data: HomeTextBooks[];
  whatsapp_textbook_number: string;
}
