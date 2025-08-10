import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Eye, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  FaClipboardCheck,
  FaHourglassHalf,
  FaShoppingCart,
  FaTimesCircle,
  FaTruck,
} from "react-icons/fa";
import { findAllOrder } from "../../api/orderService";
import useDeleteOrder from "../../hook/order/useDeleteOrder";
import useEditStatusOrder from "../../hook/order/useEditStatusOrder";
import type { OrderDTO } from "../../types/order";
import ModalViewOrder from "./ModalViewOrder";
interface OrderResponse {
  totalItems: number;
  totalPages: number;
  orders: OrderDTO[];
  statusCounts: {
    [key: string]: number;
  };
}
const Order = () => {
  const [page, setPage] = useState(0);
  const [fullname, setFullname] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const { mutateAsync: mutateEditStatusOrder } = useEditStatusOrder();
  const { mutateAsync: mutateDeleteOrder } = useDeleteOrder();
  const { data: orderResponse } = useQuery<OrderResponse>({
    queryKey: ["ordersAdmin", page, fullname, status, orderId],
    queryFn: async () => {
      const res = await findAllOrder(
        page,
        status ?? undefined,
        orderId ?? undefined,
        fullname ?? undefined,
        phone ?? undefined
      );

      return res.data;
    },
    placeholderData: keepPreviousData,
  });
  const [isOpen, setIsOpen] = useState(false);
  const [selectOrder, setSelectOrder] = useState<OrderDTO>();
  const statusMapper = [
    { status: "pending", label: "Đang xử lý" },
    { status: "processing", label: "Đang xác nhận" },
    { status: "shipped", label: "Đang giao hàng" },
    { status: "delivered", label: "Đã giao" },
    { status: "cancelled", label: "Đã hủy" },
  ];

  const handleStatusChange = async (id: number, status: string) => {
    return await mutateEditStatusOrder({ id, status });
  };
  const handleDelete = async (id:number) => {
    return await mutateDeleteOrder(id);
  }
  return (
    <div className="p-4">
      <h1 className="text-2xl font-medium mb-4">Quản lý đơn hàng</h1>
      <div className="grid grid-cols-5 gap-3">
        <div className="shadow-lg px-4 py-3 flex items-center gap-3 rounded-xl border border-gray-300">
          <FaShoppingCart className="text-blue-500 text-xl" />
          <p>Tổng đơn hàng</p>
          <p>{orderResponse?.totalItems ?? 0}</p>
        </div>
        <div className="shadow-lg px-4 py-3 flex items-center gap-3 rounded-xl border border-gray-300">
          <FaHourglassHalf className="text-yellow-500 text-xl" />
          <p>Đơn hàng đang xử lý</p>
          <p>{orderResponse?.statusCounts?.PENDING ?? 0}</p>
        </div>
        <div className="shadow-lg px-4 py-3 flex items-center gap-3 rounded-xl border border-gray-300">
          <FaClipboardCheck className="text-purple-500 text-xl" />
          <p>Đơn hàng đang xác nhận</p>
          <p>{orderResponse?.statusCounts?.PROCESSING ?? 0}</p>
        </div>
        <div className="shadow-lg px-4 py-3 flex items-center gap-3 rounded-xl border border-gray-300">
          <FaTruck className="text-green-500 text-xl" />
          <p>Đơn hàng đã giao</p>
          <p>{orderResponse?.statusCounts?.DELIVERED ?? 0}</p>
        </div>
        <div className="shadow-lg px-4 py-3 flex items-center gap-3 rounded-xl border border-gray-300">
          <FaTimesCircle className="text-red-500 text-xl" />
          <p>Đơn hàng đã hủy</p>
          <p>{orderResponse?.statusCounts?.CANCELLED ?? 0}</p>
        </div>
      </div>
      {/* Filter */}
      <div className="  border border-gray-300 shadow-lg rounded mt-4 p-4  flex gap-3">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1" htmlFor="">
            Mã đơn hàng{" "}
          </label>
          <input
            type="number"
            value={orderId ?? ""}
            onChange={(e) => {
              const val = e.target.value;
              setOrderId(val === "" ? null : Number(val));
            }}
            placeholder="Nhập mã đơn hàng "
            className="focus:ring-0 focus:outline-none px-3 border border-gray-300 rounded"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1" htmlFor="">
            Tên khách hàng
          </label>
          <input
            type="text"
            value={fullname || ""}
            onChange={(e) => setFullname(e.target.value || null)}
            placeholder="Nhập tên khách hàng"
            name=""
            id=""
            className="focus:ring-0 focus:outline-none px-3 border border-gray-300 rounded"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1" htmlFor="">
            Số điện thoại
          </label>
          <input
            type="text"
            placeholder="Nhập số điện thoại"
            value={phone || ""}
            onChange={(e) => setPhone(e.target.value || null)}
            name=""
            id=""
            className="focus:ring-0 focus:outline-none px-3 border border-gray-300 rounded"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="" className="text-sm font-medium mb-1">
            Trạng thái
          </label>
          <select
            value={status || ""}
            onChange={(e) => setStatus(e.target.value || null)}
            name=""
            id=""
            className="px-4 text-sm rounded border border-gray-300 py-1"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="PENDING">Đang chờ xử lý</option>
            <option value="PROCESSING">Đang chờ xác nhận</option>
            <option value="SHIPPED">Đang giao hàng</option>
            <option value="DELIVERED">Đã giao hàng</option>
            <option value="CANCELLED">Đơn hàng đã bị hủy</option>
          </select>
        </div>
      </div>
      <div className="mt-4 bg-white p-4 rounded shadow-lg border border-gray-300">
        <table className="w-full">
          <thead className="border-b border-gray-300">
            <tr className="">
              <th className="text-left py-2">ID</th>
              <th className="text-left py-2">Họ tên</th>
              <th className="text-left py-2">Địa chỉ</th>
              <th className="text-left py-2">Số điện thoại</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Trạng thái</th>
              <th className="text-left py-2">Thao tác</th>
            </tr>
          </thead>
          <tbody className="">
            {orderResponse?.orders.map((item) => (
              <tr className="border-b border-gray-300 ">
                <td className=" py-2">{item.orderId}</td>
                <td>{item.fullName}</td>
                <td>{item.address}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td className="">
                  <select
                    name=""
                    value={item.status}
                    id=""
                    onChange={(e) =>
                      handleStatusChange(item.orderId, e.target.value)
                    }
                    className={`text-[10px] focus:ring-0 focus:outline-none px-3 py-2 rounded-2xl text-white ${
                      item.status === "PENDING"
                        ? "bg-yellow-500"
                        : item.status === "PROCESSING"
                        ? "bg-blue-500"
                        : item.status === "SHIPPED"
                        ? "bg-purple-500"
                        : item.status === "DELIVERED"
                        ? "bg-green-600"
                        : "bg-red-500"
                    }`}
                  >
                    {statusMapper.map((statusItem) => (
                      <option
                        value={statusItem.status.toUpperCase()}
                        style={{ backgroundColor: "white", color: "black" }}
                        key={statusItem.status}
                      >
                        {statusItem.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  {" "}
                  <div className="flex gap-3 items-center justify-start">
                    <button
                      onClick={() => {
                        setIsOpen(true);
                        setSelectOrder(item);
                      }}
                      className="text-blue-400 cursor-pointer"
                    >
                      <Eye size={16} />
                    </button>

                    <button onClick={() => handleDelete(item.orderId)} className="text-red-400 cursor-pointer">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <div className="flex gap-2 mt-4 ">
            <button disabled={page == 0} onClick={() => setPage(page - 1)}>
              Trước
            </button>
            <div className="flex gap-2">
              {orderResponse &&
                Array.from({ length: orderResponse?.totalPages }, (_, i) => (
                  <button
                    onClick={() => setPage(i)}
                    className={`cursor-pointer w-6 h-6 rounded  ${
                      page === i
                        ? "bg-blue-500 text-white"
                        : "border border-gray-300"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
            </div>
            <button
              disabled={
                orderResponse?.orders && page >= orderResponse?.totalPages - 1
              }
              onClick={() => setPage(page + 1)}
            >
              Sau
            </button>
          </div>
        </table>
      </div>
      {isOpen && selectOrder && (
        <ModalViewOrder
          onClose={() => setIsOpen(false)}
          open={isOpen}
          order={selectOrder}
        />
      )}
    </div>
  );
};

export default Order;
