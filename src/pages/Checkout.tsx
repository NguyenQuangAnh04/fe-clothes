import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useQueryCart from "../hook/cart/useQueryCart"; // Fix import name
import useCreateOrder from "../hook/order/useCreateOrder";
import type { OrderDTO } from "../types/order";

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "QR">("COD");
  const navigate = useNavigate();
  const { mutateAsync: createOrder } = useCreateOrder();
  const { data } = useQueryCart(); // Fix hook name
  const location = useLocation();
  const buyNowItem = location.state?.buyNowItem;
  const isBuyNow = !!buyNowItem;
  const [formData, setFormData] = useState<OrderDTO>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    phone: "",
    paymentMethod: "COD",
    status: "",
    fullName: "",
    subtotal: 0,
    orderId: 0,
    cartId: 0,
    orderItemDTOS: [],
  });
  // Add validation errors state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const checkoutItems = isBuyNow ? [buyNowItem] : data?.carts || [];
  const totalMoney = isBuyNow
    ? buyNowItem.quantity * buyNowItem.price
    : data?.totalMoney || 0;
  useEffect(() => {
    if (isBuyNow && buyNowItem) {
      setFormData((prev) => ({
        ...prev,
        subtotal: totalMoney,
        orderItemDTOS: [
          {
            id: 0,
            productName: "",
            size: buyNowItem.size,
            quantity: buyNowItem.quantity,
            image_url: "",
            note: "",
            totalAmount: totalMoney,
            create_at: "",
            color: buyNowItem.color,
            productId: buyNowItem.productId,
            price: buyNowItem.price,
            status: "",
          },
        ],
      }));
    } else if (data?.id) {
      setFormData((prev) => ({
        ...prev,
        cartId: data?.id,
        subtotal: data.totalMoney || 0,
      }));
    }
  }, [data?.id, data?.totalMoney, buyNowItem, isBuyNow, totalMoney]);
  const handleOnChange = (field: keyof OrderDTO, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    // Vietnamese phone number validation
    const phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    // Required field validation
    if (!formData.email.trim()) {
      newErrors.email = "Email là bắt buộc";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Họ là bắt buộc";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Tên là bắt buộc";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Địa chỉ là bắt buộc";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Số điện thoại là bắt buộc";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Số điện thoại không hợp lệ (VD: 0912345678)";
    }

    if ((!data?.id || !data?.totalMoney) && !buyNowItem) {
      toast.error("Giỏ hàng không hợp lệ");
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error("Vui lòng điền đầy đủ thông tin hợp lệ");
      return;
    }
    await createOrder(formData);

    toast.success("Đặt hàng thành công");
    navigate("/order-history");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate(-1)}
              className="mr-4 p-2 hover:bg-gray-100 rounded-full"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold">Checkout</h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 px-4">
        <div className="flex flex-col space-y-4">
          <div className="shadow-sm rounded p-4 bg-white">
            <h2 className="text-xl font-semibold mb-3">Thông tin liên hệ</h2>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleOnChange("email", e.target.value)}
                placeholder="john@example.com"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                required
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white shadow-sm rounded p-4 flex flex-col space-y-3">
            <h2 className="text-xl font-semibold">Địa chỉ giao hàng</h2>
            <div className="flex gap-4">
              <div className="flex-1 space-y-2">
                <label className="block text-[15px] text-gray-500">Họ *</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleOnChange("firstName", e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                    errors.firstName
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  }`}
                  required
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs">{errors.firstName}</p>
                )}
              </div>
              <div className="flex-1 space-y-2">
                <label className="block text-[15px] text-gray-500">Tên *</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleOnChange("lastName", e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                    errors.lastName
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  }`}
                  required
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[15px] text-gray-500">
                Địa chỉ *
              </label>
              <input
                type="text"
                value={formData.address}
                placeholder="Xã Phúc Thịnh, Hà Nội"
                onChange={(e) => handleOnChange("address", e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                  errors.address
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                required
              />
              {errors.address && (
                <p className="text-red-500 text-xs">{errors.address}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-[15px] text-gray-500">
                Số điện thoại *
              </label>
              <input
                type="tel"
                placeholder="0912345678"
                value={formData.phone}
                onChange={(e) => handleOnChange("phone", e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                  errors.phone
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                required
              />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Phương thức thanh toán */}
          <div className="bg-white shadow-sm rounded p-4 space-y-3">
            <h2 className="text-xl font-semibold">Phương thức thanh toán</h2>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={() => {
                    setPaymentMethod("COD");
                    handleOnChange("paymentMethod", "COD");
                  }}
                />
                <span>Thanh toán khi nhận hàng (COD)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="QR"
                  checked={paymentMethod === "QR"}
                  onChange={() => {
                    setPaymentMethod("QR");
                    handleOnChange("paymentMethod", "BANK");
                  }}
                />
                <span>Quét mã QR</span>
              </label>
            </div>

            {paymentMethod === "QR" && (
              <div className="mt-3 text-center">
                <img
                  src="https://via.placeholder.com/150x150?text=QR+Code"
                  alt="QR Code"
                  className="w-[150px] h-[150px] mx-auto"
                />
                <p className="text-sm text-gray-600 mt-1">
                  Quét mã để thanh toán
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Danh sách sản phẩm */}
        <div className="bg-white shadow-sm rounded p-4 h-fit">
          <h2 className="text-xl font-semibold mb-3">
            Sản phẩm trong giỏ hàng ({data?.carts?.length || 0})
          </h2>

          {checkoutItems.length ? (
            <>
              <div className="space-y-3 mb-4">
                {checkoutItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 pb-2 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="relative">
                      <img
                        src={item.image_url}
                        alt={item.productName}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <span className="absolute -top-2 -right-1 text-[10px] w-4 h-4 bg-gray-500 rounded-full flex justify-center items-center text-white font-medium">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-gray-500 text-sm">
                        {item.color} / {item.size}
                      </p>
                    </div>
                    <p className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex mb-4">
                <input
                  type="text"
                  placeholder="Discount code"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button className="px-4 py-2 bg-gray-200 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-300 transition-colors">
                  Apply
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="text-right font-semibold text-lg mb-3">
                  Tổng: ${totalMoney}
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-black text-white px-4 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Đặt hàng
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Giỏ hàng trống</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
