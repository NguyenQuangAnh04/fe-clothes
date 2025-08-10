import { X } from "lucide-react";
import React from "react";
import type { OrderDTO } from "../../types/order";

interface ModalViewOrderProps {
  open: boolean;
  onClose: () => void;
  order: OrderDTO | null;
}

const ModalViewOrder: React.FC<ModalViewOrderProps> = ({
  open,
  onClose,
  order,
}) => {
  if (!open || !order) return null;
  const statusMapper = [
    { status: "pending", label: "Đang xử lý" },
    { status: "processing", label: "Đang xác nhận" },
    { status: "shipped", label: "Đang giao hàng" },
    { status: "delivered", label: "Đã giao" },
    { status: "cancelled", label: "Đã hủy" },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-6xl p-6 relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
          onClick={onClose}
        >
          <X />
        </button>
        <h2 className="text-xl font-semibold mb-4">
          Chi tiết đơn hàng #{order.orderId}
        </h2>
        <div className="mb-4">
          <div>
            <b>Khách hàng:</b> {order.fullName}
          </div>
          <div>
            <b>Địa chỉ:</b> {order.address}
          </div>
          <div>
            <b>Email:</b> {order.email}
          </div>
          <div>
            <b>Số điện thoại:</b> {order.phone}
          </div>
          <div>
            <b>Trạng thái:</b> {statusMapper.find(s => s.status === order.status.toLowerCase())?.label}
          </div>

          <div>
            <b>Phương thức thanh toán:</b> {order.paymentMethod || "Không có"}
          </div>
          <div>
            <b>Tổng tiền:</b> {order.subtotal.toLocaleString()}₫
          </div>
        </div>
        <h3 className="font-semibold mb-2">Sản phẩm trong đơn hàng</h3>
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border px-2 py-1">Ảnh</th>
              <th className="border px-2 py-1">Tên sản phẩm</th>
              <th className="border px-2 py-1">Màu</th>
              <th className="border px-2 py-1">Size</th>
              <th className="border px-2 py-1">Số lượng</th>
              <th className="border px-2 py-1">Đơn giá</th>
              <th className="border px-2 py-1">Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {order.orderItemDTOS.map((item) => (
              <tr key={item.id}>
                <td className="border px-2 py-1">
                  <img
                    src={item.image_url}
                    alt={item.productName}
                    className="w-12 h-12 object-cover rounded"
                  />
                </td>
                <td className="border px-2 py-1">{item.productName}</td>
                <td className="border px-2 py-1">{item.color}</td>
                <td className="border px-2 py-1">{item.size}</td>
                <td className="border px-2 py-1">{item.quantity}</td>
                <td className="border px-2 py-1">
                  {item.price.toLocaleString()}₫
                </td>
                <td className="border px-2 py-1">
                  {item.totalAmount.toLocaleString()}₫
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModalViewOrder;
