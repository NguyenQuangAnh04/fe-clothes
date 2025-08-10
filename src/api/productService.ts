import type { ProductDTO } from "../types/product";
import api from "./axiosClient";

const findAll = (
  page?: number,
  limit?: number,
  name?: string,
  categoryId?: number,
  sex?: string,
  size?: string,
  minPrice?: number,
  maxPrice?: number,
  brand?: number
) => {
  return api.get("/product", {
    params: {
      page,
      limit,
      name,
      categoryId,
      sex,
      size,
      minPrice,
      maxPrice,
      brand,
    },
  });
};

const createProduct = (product: ProductDTO) => {
  return api.post("/product/create-product", product);
};

const updateProduct = (product: ProductDTO, deletedVariantIds: number[]) => {
  return api.put("/product/update-product", product, {
    params: { ids: deletedVariantIds },
  });
};

const deleteProduct = (id: number) => {
  return api.delete(`/product/delete/${id}`);
};

const findBySlug = (slug: string) => {
  return api.get("/product/search", { params: { slug } });
};

const suggest = (keywords: string) => {
  return api.get("/product/suggestions", { params: { keywords } });
};
export {
  createProduct,
  deleteProduct,
  findAll,
  findBySlug,
  updateProduct,
  suggest,
};
