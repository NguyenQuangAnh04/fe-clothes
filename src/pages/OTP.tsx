import { ArrowLeft } from "lucide-react";
import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { verifyOtpRegister } from "../api/userService";

const OTP = () => {
  const location = useLocation();
  const email = location.state?.email || "";
  const [inputOTP, setInputOTP] = useState(Array(6).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const navigate = useNavigate();
  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...inputOTP];
    newOtp[index] = value;
    setInputOTP(newOtp);
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };
  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !inputOTP[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };
  const handleSubmit = async () => {
    if (inputOTP.some((d) => d === "")) {
      toast.error("Vui lòng nhập đủ mã OTP");
      return;
    }
    try {
      await verifyOtpRegister(email, inputOTP.join(""));
      toast.success("Đăng kí tài khoản thành công!");
      window.location.href = "/login";
    } catch {
      toast.error("Mã xác thực không đúng");
    }
  };
  if (!email) return;
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="max-w-md w-full bg-white shadow-lg rounded p-3">
        <button onClick={() => navigate("/register")}>
          <ArrowLeft />
        </button>
        <h1 className="text-center">Xác thực mã OTP</h1>
        <p className="text-center text-sm text-gray-500">
          Mã OTP đã được gửi đến {email} của bạn
        </p>
        <div className="flex gap-2 items-center justify-center mb-4">
          {inputOTP.map((digit, idx) => (
            <input
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              key={idx}
              maxLength={1}
              value={digit}
              name=""
              id=""
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-10 h-12 text-center border border-gray-400 rounded text-lg"
            />
          ))}
        </div>
        <button
          onClick={() => handleSubmit()}
          className="bg-blue-500 text-white text-center w-full py-2 rounded  cursor-pointer my-2 "
        >
          Xác thực{" "}
        </button>
      </div>
    </div>
  );
};

export default OTP;
