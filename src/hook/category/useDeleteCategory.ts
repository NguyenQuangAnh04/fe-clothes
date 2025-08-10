import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategory } from "../../api/categoryService";

export default function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (categoryId: number) => {
      return await deleteCategory(categoryId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["categories"] }),
  });
}
