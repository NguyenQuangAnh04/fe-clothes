import {
  FolderOpen,
  Home,
  Landmark,
  Package,
  ShoppingCart,
  Tag,
  UserCog,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ isMenuOpen }: { isMenuOpen: boolean }) => {
  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: Home },
    { path: "/dashboard/products", label: "Products", icon: Package },
    { path: "/dashboard/categories", label: "Categories", icon: FolderOpen },
    { path: "/dashboard/orders", label: "Orders", icon: ShoppingCart },
    { path: "/dashboard/brands", label: "Brands", icon: Landmark },
    {
      path: "/dashboard/discounts",
      label: "Discounts / Coupons",
      icon: Tag,
    },
    { path: "/dashboard/users", label: "Users / Admins", icon: UserCog },
  ];
  const location = useLocation();
  return (
    <div
      className={`h-screen  transition-all duration-500 ease-in-out ${
        isMenuOpen
          ? "w-0 overflow-hidden p-0"
          : "bg-[#222e3c] w-auto sm:w-[264px] p-5 "
      } `}
    >
      <div
        className={`transition-opacity duration-300 ${
          isMenuOpen ? "opacity-0 " : "opacity-100"
        }`}
      >
        <h1 className="text-white font-semibold">Dashboard</h1>

        <div className="flex items-center gap-3 mt-9">
          <img
            className="w-10 h-10 rounded "
            src="https://demo.adminkit.io/img/avatars/avatar.jpg"
            alt=""
          />
          <div className="text-white">
            <p>Nguyễn Quang Anh</p>
            <p className="text-[#5a6e81]">Admin</p>
          </div>
        </div>
        <nav className="space-y-2 mt-5">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-[#5a6e81] hover:bg-[#2c3e50] hover:text-white"
                }`}
              >
                <IconComponent
                  size={20}
                  className={`transition-colors duration-200 ${
                    isActive ? "text-white" : "group-hover:text-white"
                  }`}
                />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}

        <div className=" absolute bottom-0 left-5 right-5">
          <button className="flex gap-3 px-3 py-3 text-[#5a6e81] items-center   hover:text-white rounded-lg transition-all duration-200 cursor-pointer">
            <svg
              className="w-5 h-5 "
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>
              <a href="/">Logout</a>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
