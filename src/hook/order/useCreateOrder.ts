import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder } from "../../api/orderService";
import type { OrderDTO } from "./../../types/order.d";

export default function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (orderDTO: OrderDTO) => {
      return await createOrder(orderDTO);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: (err) => console.error(err.message),
  });
}
