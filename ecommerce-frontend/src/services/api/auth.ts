import type { IAuthResponse, ILoginRequest, ISignupRequest, IUser } from "../../interfaces/auth";
import { http } from "../http";


// Signup
export const signup = (data: ISignupRequest) => {
  return http.post<IAuthResponse>("/auth/signup", data);
};

// Login
export const login = (data: ILoginRequest) => {
  return http.post<IAuthResponse>("/auth/login", data);
};

// Get Current User
export const getMe = () => {
  return http.get<IUser>("/auth/me");
};

// Logout
export const logout = () => {
  return http.post("/auth/logout");
};