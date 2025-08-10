import axios from "axios";
import type { UserLogin, UserRegister } from "../types/user";

const login = (userLogin: UserLogin) => {
  return axios.post("http://localhost:8080/api/login", userLogin);
};

const sendOtpRegister = (userRegister: UserRegister) => {
  return axios.post(
    "http://localhost:8080/api/register/send-otp",
    userRegister
  );
};
const verifyOtpRegister = (email: string, otp: string) => {
  return axios.post(
    "http://localhost:8080/api/register/verify",
    {},
    {
      params: { email, otp },
    }
  );
};
export { login, sendOtpRegister, verifyOtpRegister };
