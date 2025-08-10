import { Minus, Plus, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useDeleteCart from "../hook/cart/useDeleteCart";
import useDescreased from "../hook/cart/useDescreased";
import useIncreased from "../hook/cart/useIncreased";
import useQueryCart from "../hook/cart/useQueryCart"; // Fix import name

type CartProps = {
  isOpen: boolean;
  onClose: () => void;
};

const Cart = ({ onClose, isOpen }: CartProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  const { data, error, isLoading } = useQueryCart(); // Fix hook name and get error state
  const { mutateAsync: mutateIncreased, isPending: isIncreasing } =
    useIncreased();
  const { mutateAsync: mutateDecreased, isPending: isDecreasing } =
    useDescreased();
  const { mutateAsync: deleteCart, isPending: isDeleting } = useDeleteCart();

  const lastClickTime = useRef<{ [key: string]: number }>({});
  const navigate = useNavigate();
  const CLICK_DELAY = 500;

  const increased = async (id: number) => {
    const now = Date.now();
    const lastTime = lastClickTime.current[`inc-${id}`] || 0;

    if (now - lastTime < CLICK_DELAY) {
      console.log("Too fast! Please wait...");
      return;
    }

    lastClickTime.current[`inc-${id}`] = now;

    const item = data?.carts.find((cart) => cart.id === id);
    if (!item || item.quantity >= item.maxQuantity) {
      console.log("Cannot increase: Max quantity reached");
      return;
    }

    return await mutateIncreased(id);
  };

  const decreased = async (id: number) => {
    const now = Date.now();
    const lastTime = lastClickTime.current[`dec-${id}`] || 0;

    if (now - lastTime < CLICK_DELAY) {
      console.log("Too fast! Please wait...");
      return;
    }

    lastClickTime.current[`dec-${id}`] = now;

    const item = data?.carts.find((cart) => cart.id === id);
    if (!item || item.quantity <= 1) {
      console.log("Cannot decrease: Minimum quantity is 1");
      return;
    }

    return await mutateDecreased(id);
  };

  const handleDeleteCart = async (id: number) => {
    return await deleteCart(id);
  };

  const handleCheckout = () => {
    onClose(); // Close cart first
    navigate("/check-out");
  };

  const handleContinueShopping = () => {
    onClose(); // Close cart
    navigate("/"); // Go to home page
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
          style={{ pointerEvents: "auto" }}
        />
      )}

      {/* Cart panel */}
      <div
        className={`fixed top-0 right-0 h-screen w-96 bg-white z-50 p-5 transition-transform duration-300 ease-in-out transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Giỏ hàng</h2>
          <button
            className="cursor-pointer p-1 hover:bg-gray-100 rounded"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center h-32">
            <p className="text-gray-500">Đang tải...</p>
          </div>
        )}

        {/* Error or Empty Cart State */}
        {(error ||
          (!isLoading &&
            (!data || !data.carts || data.carts.length === 0))) && (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="text-center">
              <p className="text-gray-500 mb-2">
                Chưa có sản phẩm trong giỏ hàng
              </p>
              <p className="text-sm text-gray-400">
                Hãy thêm sản phẩm vào giỏ hàng của bạn
              </p>
            </div>
            <button
              onClick={handleContinueShopping}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        )}

        {/* Cart Items */}
        {data?.carts && data.carts.length > 0 && (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto">
              <div className="space-y-4">
                {data.carts.map((item, index) => (
                  <div
                    key={item.id || index}
                    className="flex gap-3 pb-4 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex-shrink-0">
                      <img
                        src={item.image_url}
                        alt={item.productName}
                        className="w-20 h-24 object-cover rounded"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div>
                        <h3 className="font-medium text-sm leading-tight">
                          {item.productName}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {item.color} / {item.size}
                        </p>
                        <p className="font-semibold">${item.price}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gray-300 rounded">
                          <button
                            disabled={item.quantity <= 1 || isDecreasing}
                            className={`w-7 h-7 flex items-center justify-center ${
                              item.quantity <= 1 || isDecreasing
                                ? "cursor-not-allowed text-gray-300 opacity-50"
                                : "cursor-pointer hover:bg-gray-100"
                            }`}
                            onClick={() => decreased(item.id)}
                          >
                            <Minus size={12} />
                          </button>

                          <input
                            type="number"
                            className="w-10 text-center border-0 focus:ring-0 focus:outline-none text-sm no-spinner"
                            value={item.quantity}
                            readOnly
                          />

                          <button
                            disabled={
                              item.quantity >= item.maxQuantity || isIncreasing
                            }
                            className={`w-7 h-7 flex items-center justify-center ${
                              item.quantity >= item.maxQuantity || isIncreasing
                                ? "cursor-not-allowed text-gray-300 opacity-50"
                                : "cursor-pointer hover:bg-gray-100"
                            }`}
                            onClick={() => increased(item.id)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          disabled={isDeleting}
                          className={`text-xs text-red-500 hover:text-red-700 ${
                            isDeleting ? "opacity-50 cursor-not-allowed" : ""
                          }`}
                          onClick={() => handleDeleteCart(item.id)}
                        >
                          {isDeleting ? "Đang xóa..." : "Xóa"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Footer */}
            <div className="border-t pt-4 mt-4 mb-7 space-y-3">
              {data.totalMoney && data.totalMoney > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Tổng cộng:</span>
                    <span>${data.totalMoney.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="bg-black text-white w-full py-3 font-semibold hover:bg-gray-800 transition-colors"
                  >
                    THANH TOÁN • ${data.totalMoney.toFixed(2)}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
