import { BaseInterface } from '../global';

export interface VideoLessonsItemsInterface extends BaseInterface {
  title: string;
  description: string;
  video_url: string;
  thumbnail: string;
  date: string;
}

export interface VideoLessonsInterface {
  type: number;
  type_name: string;
  items: VideoLessonsItemsInterface[];
}

// little video rolics
export interface VideoRolicsInterface extends BaseInterface {
  title: string;
  description: string;
  video_url: string;
  thumbnail: string;
  date: string;
}

export interface VideoRolicsResponse {
  data: VideoRolicsInterface[];
}
