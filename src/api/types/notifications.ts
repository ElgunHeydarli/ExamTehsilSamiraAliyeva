export type NotificationMessage = {
  message: string;
  additional_info: string;
};

export interface NotificationInterface {
  id: number;
  user_id: number;
  type: string;
  data: NotificationMessage;
  read_at: string | null;
  created_at: string;
  updated_at: string;
}
