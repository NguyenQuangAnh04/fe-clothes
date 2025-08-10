import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCart } from "../../api/cartService";

export default function useDeleteCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return await deleteCart(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}
