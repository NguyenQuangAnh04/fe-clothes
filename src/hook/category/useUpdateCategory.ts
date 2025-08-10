import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CategoryDTO } from "../../types/category";
import { updateCategory } from "../../api/categoryService";


export default function useUpdateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (category: CategoryDTO) => {
      return await updateCategory(category);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["categories"] }),
  });
}
