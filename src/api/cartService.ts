import type { CreateCartDTO } from "../types/Cart";
import api from "./axiosClient";

const addCart = (cartDTO: CreateCartDTO) => {
  return api.post("/cart/add", cartDTO);
};

const increased = (id: number) => {
  return api.put(`/cart/cart-items/${id}/increase`);
};
const descreased = (id: number) => {
  return api.put(`/cart/cart-items/${id}/decrease`);
};

const deleteCart = (id: number) => {
  return api.delete(`/cart/delete/${id}`);
};
const findByCart = () => {
  return api.get("/cart/cart-detail");
};

export { addCart, deleteCart, findByCart, increased, descreased };
