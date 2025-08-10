import type { OrderDTO } from "./../types/order.d";
import api from "./axiosClient";
const createOrder = (orderDTO: OrderDTO) => {
  return api.post("/order/add-order", orderDTO);
};

const findAllOrderUser = () => {
  return api.get("/order/user");
};

const cancelled = (orderId: number) => {
  return api.put(`/order/cancelled/${orderId}`);
};

const findAllOrder = (
  page?: number,
  status?: string,
  orderId?: number,
  fullName?: string,
  phone?: string
) => {
  return api.get("/order", {
    params: { page, status, orderId, fullName, phone },
  });
};

const editStatus = (id: number, status: string) => {
  return api.put(`/order/editStatus/${id}`, undefined, { params: { status } });
};

const deleteOrder = (id: number) => {
  return api.delete(`/order/delete/${id}`);
};
export {
  cancelled,
  createOrder,
  editStatus,
  findAllOrder,
  findAllOrderUser,
  deleteOrder,
};
