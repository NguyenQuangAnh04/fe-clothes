import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelled } from "../../api/orderService";

export default function useCancelledOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (orderId: number) => {
      return await cancelled(orderId);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
    onError: (err) => console.error(err.message),
  });
}
