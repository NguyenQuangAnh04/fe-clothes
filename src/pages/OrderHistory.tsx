import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { findAllOrderUser } from "../api/orderService";
import Cart from "../components/Cart";
import HeaderProp from "../components/HeaderProp";
import useCancelledOrder from "../hook/order/useCancelledOrder";
import type { OrderItemDTO } from "../types/order";

interface OrderResponse {
  orderId: number;
  firstName: string | null;
  lastName: string | null;
  fullName: string;
  address: string | null;
  email: string;
  phone: string;
  note: string | null;
  paymentMethod: string | null;
  subtotal: number | null;
  status: string;
  cartId: number | null;
  create_at: string | null;
  orderItemDTOS: OrderItemDTO[];
}

const OrderHistory = () => {
  const {
    data: orders,
    isLoading,
    error,
  } = useQuery<OrderResponse[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await findAllOrderUser();
      return res.data;
    },
  });
  const { mutateAsync: mutateCancelled } = useCancelledOrder();
  const handleCancelled = async (orderId: number) => {
    return await mutateCancelled(orderId);
  };
  const statusList = [
    { key: "all", label: "Tất cả" },
    {
      key: "pending",
      label: "Chờ xác nhận",
    },
    {
      key: "processing",
      label: "Chờ xử lý",
    },

    {
      key: "shipped",
      label: "Đang giao",
    },
    {
      key: "delivered",
      label: "Đã giao",
    },
    {
      key: "cancelled",
      label: "Đã hủy",
    },
    {
      key: "returned",
      label: "Trả hàng / Hoàn tiền",
    },
  ];
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const filteredOrders =
    orders?.filter((item) => {
      if (activeTab === "all") return true;
      else return item.status.toLowerCase() === activeTab;
    }) ?? [];


  return (
    <div>
      <HeaderProp onCartOpen={() => setIsCartOpen(true)} />
      <div className="max-w-6xl mx-auto w-full bg-white flex flex-col mt-20 px-4 pb-10">
        {/* Tabs */}
        <div className="flex gap-4 overflow-x-auto border-b border-gray-200">
          {statusList.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveTab(s.key)}
              className={`relative px-4 py-3 text-sm whitespace-nowrap transition-colors
                ${
                  activeTab === s.key
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600"
                }
                after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-blue-600 after:transition-all
                ${activeTab === s.key ? "after:w-full" : "after:w-0"}`}
            >
              {s.label}
              <span className="ml-1 text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                {/* {s.count} */}
              </span>
            </button>
          ))}
        </div>

        {/* States */}
        {isLoading && (
          <div className="py-10 text-center text-gray-600">Đang tải...</div>
        )}
        {error && (
          <div className="py-10 text-center text-red-600">Lỗi tải đơn hàng</div>
        )}

        {/* Orders */}
        <div className="mt-6 space-y-6">
          {filteredOrders.map((order) => {
            return (
              <div
                key={order.orderId}
                className=" rounded-lg shadow-sm bg-gray-50"
              >
                {/* Header */}
                <div className="flex flex-wrap justify-between gap-4 items-start p-4 border-b bg-white rounded-t-lg">
                  <div>
                    <p className="font-semibold">Đơn hàng #{order.orderId}</p>
                    <p className="text-sm text-gray-600">
                      {order.fullName} • {order.phone}
                    </p>
                    {order.address && (
                      <p className="text-xs text-gray-500">{order.address}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium
                      ${
                        order.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "DELIVERED"
                          ? "bg-green-100 text-green-700"
                          : order.status === "SHIPPING"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {statusList.find(
                        (s) => s.key === order.status.toLowerCase()
                      )?.label || order.status}
                    </span>
                    <p className="mt-1 text-sm font-semibold">
                      Tổng: ${order.subtotal}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="p-4 space-y-4">
                  {order.orderItemDTOS.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 bg-white p-3 rounded-md "
                    >
                      <img
                        src={item.image_url}
                        alt={item.productName}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-xs text-gray-500">
                          {item.color} / {item.size} • x{item.quantity}
                        </p>
                      </div>
                      <div className="text-right text-sm">
                        <p>${item.price}</p>
                        <p>${item.totalAmount}</p>
                      </div>
                    </div>
                  ))}

                  {/* Actions */}
                  <div className="flex justify-end gap-2 pt-2">
                    {/* <button className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded">
                      Chi tiết
                    </button> */}
                    {(order.status === "PENDING" ||
                      order.status === "PROCESSING") && (
                      <button
                        onClick={() => handleCancelled(order.orderId)}
                        className="px-3 py-1.5 text-sm bg-red-100 text-red-600 hover:bg-red-200 rounded"
                      >
                        Hủy đơn
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default OrderHistory;
