import { BaseInterface } from '../global';

/**
 * topic icerisinde gelen butun ic ve daxili datalar fayllar ve s.
 * @author azadev
 */

export interface TopicItemsInnerFiles {
  id: number;
  file_path: string;
  original_name: string;
  title: string;
}

/**
 * topic icerisinde gelen basliq ve ona aid files[]
 * @author azadev
 */

export interface TopicItemsInnerInterface {
  id: number;
  title: string;
  files: TopicItemsInnerFiles[];
}

/**
 * topic icerisinde gelen basliq ve ona aid files[]
 * @author azadev
 */

export interface TopicItemsInterface {
  type: number;
  type_name: string;
  items: TopicItemsInnerInterface[];
}

/**
 * topic daxili struktur
 * @author azadev
 */

export interface TopicInterface extends BaseInterface {
  title: string;
  subtitle: string;
  subcontent: string;
  icon: string;
  topic_items: TopicItemsInterface[];
}

/**
 * topic (movzu) api response struktur
 * @author azadev
 */

export interface TopicResponse {
  data: TopicInterface;
}
