export interface ICategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  image_public_id: string | null;
  is_active: boolean;
}
export interface ICategoryResponse {
  success: boolean;
  message: string;
  data: ICategory[];
}
export interface ICreateCategory {
  name: string;
  slug: string;
  description?: string;
  image_url?: string | null;
  image_public_id?: string | null;
  is_active?: boolean;
}

export type IUpdateCategory = Partial<ICreateCategory>;

export interface ICategoryResponse {
  success: boolean;
  message: string;
  data: ICategory[];
}