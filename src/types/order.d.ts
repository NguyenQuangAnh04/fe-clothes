export interface OrderDTO {
  firstName: string;
  lastName: string;
  fullName: string;
  address: string;
  email: string;
  phone: string;
  status: string;
  orderId: number;
  paymentMethod: PaymentMethod;
  subtotal: number;
  cartId: number;
  orderItemDTOS: OrderItemDTO[];
}

export type PaymentMethod =
  | "CREDIT_CARD"
  | "BANK"
  | "DEBIT_CARD"
  | "PAYPAL"
  | "CASH_ON_DELIVERY"
  | "COD";

export interface OrderItemDTO {
  id: number;
  productName: string;
  image_url: string;
  productId: number;
  totalAmount: number
  quantity: number;
  note: string;
  create_at: string; // ISO format date
  price: number;
  size: string;
  color: string;
}
