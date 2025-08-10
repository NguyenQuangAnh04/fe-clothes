import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductDTO } from "../../types/product";
import { updateProduct } from "../../api/productService";


export default function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      product,
      deletedVariantIds,
    }: {
      product: ProductDTO;
      deletedVariantIds: number[];
    }) => {
      return await updateProduct(product, deletedVariantIds);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
}
