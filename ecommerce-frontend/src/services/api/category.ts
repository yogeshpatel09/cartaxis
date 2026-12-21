import type { ICategory, ICategoryResponse } from "../../interfaces/category";
import { http } from "../http";


// Get All Categories
export const getCategories = () => {
  return http.get<ICategoryResponse>("/categories");
};

// Get Category By ID
export const getCategory = (id: number) => {
  return http.get<ICategoryResponse>(`/categories/${id}`);
};

// Create Category
export const createCategory = (data: FormData) => {
  return http.post<ICategory>("/categories", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Update Category
export const updateCategory = (id: number, data: FormData) => {
  return http.put<ICategory>(`/categories/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Delete Category
export const deleteCategory = (id: number) => {
  return http.delete(`/categories/${id}`);
};