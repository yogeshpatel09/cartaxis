export interface IApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface IApiMessageResponse {
  success: boolean;
  message: string;
}
