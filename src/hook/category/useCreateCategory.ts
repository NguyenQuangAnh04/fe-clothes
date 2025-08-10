import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CategoryDTO } from "../../types/category";
import { createCategory } from "../../api/categoryService";


export default function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (category: CategoryDTO) => {
      return await createCategory(category);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["categories"] }),
  });
}
