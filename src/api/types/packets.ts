import { BaseInterface } from './global';

export interface UnChooseElements extends BaseInterface {
  value: string;
}

export interface ChooseElements extends BaseInterface {
  value: string;
}

export interface PacketsDataInterface extends BaseInterface {
  duration_months: number;
  title: string;
  subtitle: string;
  icon: string;
  price: string;
  discountPrice: string | null;
  chooseElements: ChooseElements[];
  unChooseElements: UnChooseElements[];
}

export interface PacketsInterface extends BaseInterface {
  title: string;
  items: PacketsDataInterface[];
}

export interface PacketsResponseInterface {
  data: PacketsInterface[];
}
