export interface OrderResponse {
  status: string;
  message: string;
  data: {
    order_id: number;
    url: string;
    session_id: string;
  };
}