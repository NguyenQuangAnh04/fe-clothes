import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editStatus } from "../../api/orderService";

export default function useEditStatusOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return await editStatus(id, status);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["ordersAdmin"] }),
    onError: (err) => console.error(err.message),
  });
}
