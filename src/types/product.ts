export const ProductStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;

export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus];

export interface ProductDTO {
  id: number;
  productName: string;
  description: string;
  slug: string;
  stock: number;
  createdAt: string;
  image_url: string;
  categoryName: string;
  categoryId: number;
  sex: string;
  price: number;
  brand: string;
  status: ProductStatus;
  variants: ProductVariantDTO[];
}

export interface ProductVariantDTO {
  id: number;
  color: string;
  size: string;
  quantity: number;
  variantId: number[];
  images: ProductVariantImageDTO[];
}

interface ProductVariantImageDTO {
  id: number;
  image_url: string;
}
