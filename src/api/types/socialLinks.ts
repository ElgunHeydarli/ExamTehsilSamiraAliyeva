import { BaseInterface } from './global';

export interface SocialLinksInterface extends BaseInterface {
    title: string;
    icon: string;
    url: string;
}

export interface SocialLinksResponse {
  data: SocialLinksInterface[];
}
