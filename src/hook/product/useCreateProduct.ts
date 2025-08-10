import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductDTO } from "../../types/product";
import { createProduct } from "../../api/productService";

export default function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product: ProductDTO) => {
      const res = await createProduct(product);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
