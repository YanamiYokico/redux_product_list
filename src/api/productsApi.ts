import { client } from "./axiosClient";
import type { Product } from "../types/Product";

export const getProducts = () => {
  return client.get<Product[]>('/products');
}

export const getProduct = (id: string) => {
  return client.get<Product>(`/products/${id}`);
}

export const createProduct = (product: Product) => {
  return client.post<Product>('/products', product);
}

export const updateProduct = (id: string, product: Partial<Product>) => {
  return client.patch<Product>(`/products/${id}`, product);
}

export const deleteProduct = (id: string) => {
  return client.delete(`/products/${id}`);
}
