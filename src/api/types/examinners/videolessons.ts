import { BaseInterface } from '../global';

export type VideoType = 'iframe' | 'local';

export interface VideoLessonsItemsInterface extends BaseInterface {
  title: string;
  description: string;
  video_url: string;
  video_type: VideoType;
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
  video_type: VideoType;
  thumbnail: string;
  date: string;
}

export interface VideoRolicsResponse {
  data: VideoRolicsInterface[];
}
