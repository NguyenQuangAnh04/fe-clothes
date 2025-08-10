import type { BrandDTO } from "../types/brand";
import api from "./axiosClient";

const getBrands = (page?: number, name?: string, limit?: number) => {
  return api.get("/brand", { params: { page, name, limit } });
};
const createBrand = (brandDTO: BrandDTO) => {
  return api.post("/brand", brandDTO);
};

const updateBrand = (id: number, brandDTO: BrandDTO) => {
  return api.put(`/brand/${id}`, brandDTO);
};

const deleteBrand = (id: number) => {
  return api.delete(`/brand/${id}`);
};
export { createBrand, deleteBrand, getBrands, updateBrand };
