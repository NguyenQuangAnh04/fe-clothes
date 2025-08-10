import { Eye, EyeOff, Lock, Phone, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../api/userService";
import type { UserLogin } from "../types/user";

const Login = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [formData, setFormData] = useState<UserLogin>({
    phone: "",
    password: "",
  });
  const handleChangeInput = (field: keyof UserLogin, value: string) => {
    return setFormData((prev) => ({ ...prev, [field]: value }));
  };
  const navigate = useNavigate();
  const handleSubmit = async () => {
    try {
      const res = await login(formData);
      localStorage.setItem("token", res.data);
      navigate("/");
      toast.success("Đăng nhập thành công");
    } catch {
      toast.error("Kiểm tra lại tài khoản hoặc mật khẩu");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-sm">
        {/* Header Section with Icon and Title */}
        <div className="flex flex-col items-center justify-center mb-6">
          <User size={48} className="text-blue-500 mb-2" />
          <h2 className="text-2xl font-bold text-gray-800">Đăng Nhập</h2>
          <p className="text-sm text-gray-500 mt-1">
            Vui lòng nhập thông tin của bạn
          </p>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <label
              htmlFor="phone"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Số điện thoại
            </label>
            <div className="relative">
              <Phone
                size={20}
                className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400"
              />
              <input
                id="phone"
                value={formData?.phone}
                onChange={(e) => handleChangeInput("phone", e.target.value)}
                type="text"
                className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                placeholder="Nhập số điện thoại"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Mật khẩu
            </label>
            <div className="relative">
              <Lock
                size={20}
                className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400"
              />
              <input
                id="password"
                value={formData?.password}
                onChange={(e) => handleChangeInput("password", e.target.value)}
                type={passwordVisible ? "text" : "password"}
                className="border border-gray-300 rounded-lg pl-10 pr-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                placeholder="Nhập mật khẩu"
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                aria-label={passwordVisible ? "Hide password" : "Show password"}
              >
                {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Login Button */}
        <button
          onClick={() => handleSubmit()}
          className="bg-blue-500 cursor-pointer text-white font-semibold w-full mt-6 rounded-lg py-3 hover:bg-blue-600 transition-colors"
        >
          Đăng nhập
        </button>

        <p className="text-sm text-gray-500 text-center mt-5">
          Chưa có tài khoản?{" "}
          <a href="/register" className="text-sm text-blue-600">
            Đăng ký ngay
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
