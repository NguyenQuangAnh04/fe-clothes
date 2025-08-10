import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { sendOtpRegister } from "../api/userService";
import type { UserRegister } from "../types/user";

const Register = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [comfirmPasswordVisible, setComfirmPasswordVisible] = useState(false);
  const [formData, setFormData] = useState<UserRegister>({
    fullName: "",
    phone: "",
    password: "",
    confirmPassword: "",
    email: "",
  });
  const navigate = useNavigate();

  const handleChangeInput = (field: keyof UserRegister, value: string) => {
    return setFormData((prev) => ({ ...prev, [field]: value }));
  };
  const handleRegister = async () => {
    try {
      await sendOtpRegister(formData);
      navigate("/verify-otp", { state: { email: formData.email } });
    } catch (err: any) {
      const msg = err?.response?.data?.message;
      toast.error(msg);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white p-4 flex flex-col space-y-3 rounded shadow-lg">
        <h1 className="text-xl font-semibold text-center">Đăng ký tài khoản</h1>
        <div className="">
          <label htmlFor="">Họ tên</label>
          <div className="relative">
            <label htmlFor="" className="absolute top-3 left-2">
              <User size={20} className="text-gray-600" />
            </label>
            <input
              type="text"
              value={formData?.fullName}
              onChange={(e) => handleChangeInput("fullName", e.target.value)}
              className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
              placeholder="Nhập số họ tên"
            />
          </div>
        </div>
        <div className="">
          <label htmlFor="">Số điện thoại</label>
          <div className="relative">
            <label htmlFor="" className="absolute top-3 left-2">
              <Phone size={20} className="text-gray-600" />
            </label>
            <input
              type="text"
              value={formData?.phone}
              onChange={(e) => handleChangeInput("phone", e.target.value)}
              className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
              placeholder="Nhập số điện thoại"
            />
          </div>
        </div>
        <div className="">
          <label htmlFor="">Email</label>
          <div className="relative">
            <label htmlFor="" className="absolute top-3 left-2">
              <Mail size={20} className="text-gray-600" />
            </label>
            <input
              type="email"
              value={formData?.email}
              onChange={(e) => handleChangeInput("email", e.target.value)}
              className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
              placeholder="Nhập email"
            />
          </div>
        </div>
        <div className="">
          <label htmlFor="">Mật khẩu</label>
          <div className="relative">
            <label htmlFor="" className="absolute top-3 left-2">
              <Lock size={20} className="text-gray-600" />
            </label>
            <input
              type={passwordVisible ? "text" : "password"}
              value={formData?.password}
              onChange={(e) => handleChangeInput("password", e.target.value)}
              className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
              placeholder="Nhập mật khẩu"
            />
            <button
              className="absolute top-3 right-2"
              onClick={() => setPasswordVisible(!passwordVisible)}
            >
              {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <div className="">
          <label htmlFor="">Nhập lại mật khẩu</label>
          <div className="relative">
            <label htmlFor="" className="absolute top-3 left-2">
              <Lock size={20} className="text-gray-600" />
            </label>
            <input
              type={comfirmPasswordVisible ? "text" : "password"}
              value={formData?.confirmPassword}
              onChange={(e) =>
                handleChangeInput("confirmPassword", e.target.value)
              }
              className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
              placeholder="Nhập lại mật khẩu"
            />
            <button
              onClick={() => setComfirmPasswordVisible(!comfirmPasswordVisible)}
              className="absolute top-3 right-2"
            >
              {comfirmPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        <button
          onClick={() => handleRegister()}
          className="mt-4 bg-blue-400 w-full rounded  py-3 text-white cursor-pointer"
        >
          Đăng ký
        </button>
        <p className="text-sm text-gray-400 text-center">
          Quay lại ?{" "}
          <a className="text-blue-600" href="/login">
            Đăng nhập
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
