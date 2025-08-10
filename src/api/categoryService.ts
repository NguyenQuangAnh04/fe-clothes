import type { CategoryDTO } from "../types/category";
import api from "./axiosClient";

const findAllCategoies = (page?: number) => {
  return api.get("/category", { params: { page } });
};

const createCategory = (category: CategoryDTO) => {
  return api.post("/category/add-category", category);
};

const updateCategory = (category: CategoryDTO) => {
  return api.put("/category/update", category);
};

const deleteCategory = (categoryId: number) => {
  return api.delete(`/category/delete/${categoryId}`);
};
export { createCategory, deleteCategory, findAllCategoies, updateCategory };
