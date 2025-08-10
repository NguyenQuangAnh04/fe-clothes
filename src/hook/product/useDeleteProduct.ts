import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../../api/productService";
export default function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await deleteProduct(id);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
