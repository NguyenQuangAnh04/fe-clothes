import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { increased } from "../../api/cartService";

export default function useIncreased() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return await increased(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: (err) => toast.error(err.message),
  });
}
