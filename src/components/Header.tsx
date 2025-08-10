import { Search, ShoppingCart, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useQuerytCart from "../hook/cart/useQueryCart";
interface HeaderProps {
  onCartOpen: () => void;
  onModalSearch: () => void;
  modalSearch: boolean;
}

const Header = ({ onCartOpen, onModalSearch, modalSearch }: HeaderProps) => {
  const item = ["Trang chủ ", "Sản phẩm", "Thương hiệu"];
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { data } = useQuerytCart();
  const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  const totalCart =
    data?.carts.reduce((total, item) => total + item.quantity, 0) || 0;
  return (
    <header
      className={`fixed  left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow top-0"
          : isHovered
          ? "bg-white shadow-md "
          : ""
      }`}
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        if (!modalSearch) {
          setIsHovered(false);
        }
      }}
    >
      <div className="mx-auto flex items-center w-full max-w-[1650px] justify-between px-4 lg:px-6 xl:px-8">
        <div className="flex gap-4 py-4 items-center">
          <h1 className="cursor-pointer">
            <a href="/">
              <img
                src={
                  isScrolled || isHovered
                    ? "//www.forever21.com/cdn/shop/files/f21_logo_black_31b7a61d-a67e-4b96-af50-077092fb819b.svg?v=1752001519&width=450"
                    : "//www.forever21.com/cdn/shop/files/f21_logo_white.svg?v=1752001541&width=450"
                }
                alt=""
                width="450"
                height="75"
                sizes="140px"
                className="h-[23px] w-[140px]"
              />
            </a>
          </h1>
          <div className="flex gap-10">
            {item.map((item, index) => (
              <h2
                className={`cursor-pointer text-[12px] ${
                  isScrolled || isHovered ? "text-black" : "text-white"
                }`}
                key={index}
              >
                {item.toUpperCase()}
              </h2>
            ))}
          </div>
        </div>
        <div
          className={`flex gap-4 ${
            isScrolled || isHovered ? "text-black" : "text-white"
          }`}
        >
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="relative"
          >
            <User className="cursor-pointer" />

            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 text-black w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50">
                <div className="flex flex-col">
                  <button
                    className="text-left cursor-pointer px-2 py-1"
                    onClick={() => navigate("/order-history")}
                  >
                    Lịch sử đơn hàng
                  </button>
                  <button className="text-left cursor-pointer px-2 py-1">
                    Profile
                  </button>
                  <button
                    onClick={() => handleLogout()}
                    className="text-left cursor-pointer px-2 py-1"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            )}
          </button>
          <button onClick={onModalSearch}>
            <Search className="cursor-pointer" />
          </button>
          <div className="relative">
            <ShoppingCart className="cursor-pointer " onClick={onCartOpen} />
            {totalCart > 0 && (
              <p
                className={`absolute top-0 -right-1  w-3 h-3 rounded-full flex items-center justify-center text-[10px] ${
                  isScrolled ? "bg-black text-white" : "text-black bg-white"
                }`}
              >
                {totalCart}
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
