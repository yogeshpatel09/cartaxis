export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ISignupRequest {
  name: string;
  email: string;
  mobile: string;
  password: string;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  mobile: string;
  role: string;
}

export interface IAuthResponse {
  success: boolean;
  message: string;
  data: IUser;
}

export interface IGetMeResponse {
  success: boolean;
  message?: string;
  data: IUser;
}

export interface IApiError {
  success: false;
  message: string;
}