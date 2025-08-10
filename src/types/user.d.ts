export interface UserLogin {
  phone: string;
  password: string;
}

export interface UserRegister {
  fullName: string;
  password: string;
  confirmPassword: string;
  email: string;
  phone: string;
}
