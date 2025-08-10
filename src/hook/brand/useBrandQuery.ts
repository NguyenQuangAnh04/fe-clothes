import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getBrands } from "../../api/brandService";
import type { BrandResponse } from "../../components/dashboard/Brands";

const useBrandQuery = (page?: number, name?: string, limit?: number) => {
  return useQuery<BrandResponse>({
    queryKey: ["brands", page, name, limit],
    queryFn: async () => {
      const res = await getBrands(page, name, limit);
      return res.data;
    },
    placeholderData: keepPreviousData,
  });
};

export default useBrandQuery;
