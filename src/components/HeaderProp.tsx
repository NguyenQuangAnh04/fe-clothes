interface HeaderProps {
  onCartOpen: () => void;
}
import { Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useQuerytCart from "../hook/cart/useQueryCart";

const HeaderProp = ({ onCartOpen }: HeaderProps) => {
  const navigate = useNavigate();

  const item = [
    "WOMEN",
    "PLUS",
    "MEN",
    "KIDS",
    "SHOES",
    "ACCESSORIES",
    "BRAND",
    "SALE",
  ];
  const { data } = useQuerytCart();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-white z-50">
      <div className="mx-auto flex items-center w-full max-w-[1650px] justify-between px-4 bg-white lg:px-6 xl:px-8">
        <div className="flex gap-4 py-4 items-center">
          <h1 className="cursor-pointer">
            <a href="/">
              <img
                src="//www.forever21.com/cdn/shop/files/f21_logo_black_31b7a61d-a67e-4b96-af50-077092fb819b.svg?v=1752001519&width=450"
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
                className="cursor-pointer text-[12px]  text-black
                "
                key={index}
              >
                {item}
              </h2>
            ))}
          </div>
        </div>
        <div
          className={`flex gap-4 
            text-black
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
          </button>{" "}
          <Search className="cursor-pointer" />
          <div className="relative">
            <ShoppingCart className="cursor-pointer " onClick={onCartOpen} />
            {data?.carts && data?.carts.length > 0 && (
              <p className="absolute top-0 -right-1 text-white bg-black w-3 h-3 rounded-full flex items-center justify-center text-[10px] z-10">
                {data?.carts.length}
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderProp;
