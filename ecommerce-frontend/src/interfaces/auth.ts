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
  user: IUser;
  message?: string;
}