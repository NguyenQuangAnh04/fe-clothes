import api from "./axiosClient";

const uploadImageProductMain = (file: File, productId: number) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post(`/upload/${productId}`, formData);
};

const uploadImageVariant = (formData: FormData) => {
  return api.post(`/upload/upload-multiple-variant`, formData);
};
export { uploadImageProductMain, uploadImageVariant };
