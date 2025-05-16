import { BaseInterface, Slug } from './global';

export interface HomeCategoriesInterface extends BaseInterface {
    id: number;
    title: string;
    slug: Slug;
    icon: string;
}
