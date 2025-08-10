import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createBrand, deleteBrand, updateBrand } from "../../api/brandService";
import type { BrandDTO } from "../../types/brand";

export const useCreateBrand = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (brandDTO: BrandDTO) => {
      return createBrand(brandDTO);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] });
      toast.success("Tạo thương hiệu thành công");
    },
  });
};

export const useUpdateBrand = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, brandDTO }: { id: number; brandDTO: BrandDTO }) =>
      updateBrand(id, brandDTO),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] });
      toast.success("Cập nhật thương hiệu thành công");
    },
  });
};

export const useDeleteBrand = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => {
      return deleteBrand(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] });
      toast.success("Xóa thương hiệu thành công");
    },
  });
};
