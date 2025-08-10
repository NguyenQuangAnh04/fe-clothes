export interface CartDTO {
  id: number;
  carts: CartItemDTO[];
  totalMoney: number;
}

interface CartItemDTO {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  image_url: string;
  size: string;
  color: string;
  maxQuantity: number;
  carts: CartItemDTO[];
}

export interface CreateCartItemDTO {
  productId: number;
  quantity: number;
  price: number;
  size: string;
  color: string;
  image_url: string;
  productName: string,
}

export interface CreateCartDTO {
  carts: CreateCartItemDTO[];
}
