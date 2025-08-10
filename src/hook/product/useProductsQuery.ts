import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { findAll } from "../../api/productService";
import type { ProductResponse } from "../../components/dashboard/Product";

export default function useProductsQuery(
  page?: number,
  limit?: number,
  filterName?: string,
  filterCategoryId?: number,
  sex?: string,
  size?: string,
  minPrice?: number,
  maxPrice?: number,
  brand?: number
) {
  return useQuery<ProductResponse, Error>({
    queryKey: [
      "products",
      page,
      limit,
      filterName,
      filterCategoryId,
      sex,
      size,
      minPrice,
      maxPrice,
      brand,
    ],
    queryFn: async () => {
      const response = await findAll(
        page,
        limit,
        filterName,
        filterCategoryId,
        sex,
        size,
        minPrice,
        maxPrice,
        brand
      );
      return response.data;
    },
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });
}

