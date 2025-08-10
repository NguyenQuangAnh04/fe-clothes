import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadImageProductMain } from "../../api/uploadImageService";

export default function useUploadMainProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      file,
      productId,
    }: {
      file: File;
      productId: number;
    }) => {
      const res = await uploadImageProductMain(file, productId);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
