import axios, {
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";

const http = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.DEV ? "http://localhost:5000/api" : undefined),
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const get = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await http.get(url, config);
  return response.data;
};

const post = async <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await http.post(url, data, config);
  return response.data;
};

const put = async <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await http.put(url, data, config);
  return response.data;
};

const patch = async <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await http.patch(url, data, config);
  return response.data;
};

const remove = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await http.delete(url, config);
  return response.data;
};

const httpMethods = {
  get,
  post,
  put,
  patch,
  delete: remove,
};

export { http };
export default httpMethods;