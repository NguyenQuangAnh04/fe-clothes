import { Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { findBySlug } from "../api/productService";
import Cart from "../components/Cart";
import Footer from "../components/Footer";
import HeaderProp from "../components/HeaderProp";
import useCreateCart from "../hook/cart/useCreateCart";
import type { CreateCartDTO, CreateCartItemDTO } from "../types/Cart";
import type { ProductDTO } from "../types/product";

const ProductDetail = () => {
  const [selectImageIndex, setSelectImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const location = useLocation();
  const slug = location.pathname.split("/").pop();
  const [products, setProducts] = useState<ProductDTO>();

  useEffect(() => {
    const getProductBySlug = async () => {
      if (!slug) return;
      const res = await findBySlug(slug);
      setProducts(res.data);
      if (res.data?.variants?.length > 0) {
        setActiveColor(res.data.variants[0].color);
        setActiveSize(res.data.variants[0].size);
      }
    };
    getProductBySlug();
  }, [slug]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSize, setActiveSize] = useState<string>("");
  const [activeColor, setActiveColor] = useState<string>("");
  const { mutateAsync: createCart } = useCreateCart();

  // Calculate max quantity and stock status
  const maxQuantity = products?.stock || 0;
  const isOutOfStock = maxQuantity <= 1;

  // Reset quantity if it exceeds available stock
  useEffect(() => {
    if (maxQuantity > 0 && quantity > maxQuantity) {
      setQuantity(maxQuantity);
    } else if (maxQuantity > 0 && quantity < 1) {
      setQuantity(1);
    }
  }, [maxQuantity, quantity]);

  const handleAddProductToCart = async () => {
    if (isOutOfStock) {
      toast.error("Sản phẩm đã hết hàng");
      return;
    }

    if (!products || !activeColor || !activeSize) {
      toast.error("Vui lòng chọn màu sắc và kích thước");
      return;
    }

    const cartItem: CreateCartItemDTO = {
      productId: products.id,
      color: activeColor,
      size: activeSize,
      price: products.price,
      image_url: products.image_url,
      quantity: quantity,
      productName: products.productName
    };

    const cartDTO: CreateCartDTO = {
      carts: [cartItem],
    };

    try {
      await createCart(cartDTO);
    } catch {
      console.error("");
    }
  };
  const navigate = useNavigate();

  const handleBuyNow = () => {
    if (isOutOfStock) {
      toast.error("Sản phẩm đã hết hàng");
      return;
    }

    if (!products || !activeColor || !activeSize) {
      toast.error("Vui lòng chọn màu sắc và kích thước");
      return;
    }

    const cartItem: CreateCartItemDTO = {
      productId: products.id,
      color: activeColor,
      size: activeSize,
      image_url: products.image_url,
      price: products.price,
      quantity: quantity,
      productName: products.productName
    };

    navigate("/check-out", { state: { buyNowItem: cartItem } });
  };
  return (
    <div>
      <HeaderProp onCartOpen={() => setIsCartOpen(true)} />
      <div className="container flex items-center justify-center px-4 py-8 mt-10 mx-auto">
        <div className="grid grid-cols-[100px_1fr_400px] gap-7 items-start">
          <div className="flex flex-col gap-2">
            {products?.variants?.[0]?.images?.map((item, index) => (
              <img
                key={index}
                src={item?.image_url}
                onClick={() => setSelectImageIndex(index)}
                alt=""
                className="max-w-[55px] max-h-[77px] object-cover border border-gray-200 cursor-pointer hover:border-black"
              />
            ))}
          </div>
          <div>
            <img
              src={products?.variants?.[0]?.images[selectImageIndex]?.image_url}
              alt=""
              className="w-[631px] max-h-[750px] object-contain"
            />
          </div>
          <div className="flex flex-col space-y-5">
            <div className="flex flex-col space-y-3">
              <h2 className="text-2xl font-bold">
                {products?.productName || "Striped Athletic Shorts"}
              </h2>
              <p className="text-xl text-gray-400">
                ${products?.price || "22.99"}
              </p>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {isOutOfStock ? (
                  <span className="text-red-600 font-medium text-sm">
                    Hết hàng
                  </span>
                ) : (
                  <span className="text-green-600 font-medium text-sm">
                    Còn hàng ({maxQuantity} sản phẩm)
                  </span>
                )}
              </div>

              <div className="border border-gray-300 mt-2"></div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">Details</h3>
              <p className="text-gray-500 text-[10px] mt-5">
                {products?.description}
              </p>
            </div>

            <div>
              <p className="text-[12px]">Color</p>
              <div className="flex gap-2">
                {products?.variants.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveColor(item.color)}
                    disabled={isOutOfStock}
                    className={`w-[33px] h-[33px] border ${
                      activeColor === item.color
                        ? "border-black"
                        : "border-gray-400"
                    } cursor-pointer ${
                      isOutOfStock ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    style={{ backgroundColor: item.color }}
                    title={item.color}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px]">Size:</p>
              <div className="flex gap-2 mt-2">
                {products?.variants.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSize(item.size)}
                    disabled={isOutOfStock}
                    className={`w-[33px] h-[33px] border ${
                      activeSize === item.size
                        ? "border-black"
                        : "border-gray-400"
                    } cursor-pointer ${
                      isOutOfStock ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <span className="text-center text-sm">{item.size}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector - Hide when out of stock */}
            {!isOutOfStock && (
              <div className="relative max-w-[128px] h-[45px]">
                <button
                  disabled={quantity >= maxQuantity}
                  className={`absolute right-3 top-0 bottom-0 ${
                    quantity >= maxQuantity
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    if (quantity < maxQuantity) {
                      setQuantity(quantity + 1);
                    }
                  }}
                >
                  <Plus size={15} />
                </button>

                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "") {
                      setQuantity(1);
                      return;
                    }
                    const number = Number(value);

                    if (
                      !isNaN(number) &&
                      number >= 1 &&
                      number <= maxQuantity
                    ) {
                      setQuantity(number);
                    }
                  }}
                  className="no-spinner text-center w-full border border-gray-300 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  min="1"
                  max={maxQuantity}
                />

                <button
                  disabled={quantity <= 1}
                  className={`absolute top-0 bottom-0 left-3 ${
                    quantity <= 1
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() =>
                    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
                  }
                >
                  <Minus size={15} />
                </button>
              </div>
            )}

            {/* Add to Cart / Out of Stock Button */}
            <div className="flex justify-center">
              {isOutOfStock ? (
                <button
                  disabled
                  className="bg-gray-300 text-gray-500 px-4 py-2 rounded w-full cursor-not-allowed"
                >
                  SẢN PHẨM ĐÃ HẾT HÀNG
                </button>
              ) : (
                <button
                  className="bg-white text-black px-4 py-2 rounded group relative transition-all duration-500 w-full border border-gray-300 hover:border-black"
                  onClick={handleAddProductToCart}
                >
                  <span className="absolute inset-0 bg-black w-0 opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-500"></span>
                  <span className="z-10 relative group-hover:text-white text-gray-500">
                    THÊM VÀO GIỎ HÀNG
                  </span>
                </button>
              )}
            </div>

            {/* Buy Button - Hide when out of stock */}
            {!isOutOfStock && (
              <div className="flex justify-center">
                <button
                  className="bg-blue-500 w-full px-4 py-2 rounded text-white hover:bg-blue-600 transition-colors"
                  onClick={handleBuyNow}
                >
                  MUA NGAY
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Footer />
    </div>
  );
};

export default ProductDetail;
