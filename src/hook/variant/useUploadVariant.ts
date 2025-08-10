import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadImageVariant } from "../../api/uploadImageService";

export default function useUploadVariant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      await uploadImageVariant(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
