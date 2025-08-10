import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { descreased } from "../../api/cartService";

export default function useDescreased() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return await descreased(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: (err) => toast.error(err.message),
  });
}
