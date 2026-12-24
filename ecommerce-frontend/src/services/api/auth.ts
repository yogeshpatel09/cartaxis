
import type { IAuthResponse, IGetMeResponse, ILoginRequest, ISignupRequest } from "../../interfaces/auth";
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
  return http.get<IGetMeResponse>("/auth/me");
};

// Logout
export const logout = () => {
  return http.post("/auth/logout");
};