import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCart } from "../../api/cartService";
import type { CreateCartDTO } from "../../types/Cart";

export default function useCreateCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (cartDTO: CreateCartDTO) => {
      return await addCart(cartDTO);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}
