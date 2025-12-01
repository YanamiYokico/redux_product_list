import axios from "axios";

export const instance = axios.create({
  baseURL: "http://localhost:3001"
})

export const client = {
  async get<T>(url: string) {
    const responce = await instance.get<T>(url);

    return responce.data;
  },

  async post<T>(url: string, data: unknown) {
    const responce = await instance.post<T>(url, data);

    return responce.data;
  },

  async put<T>(url: string, data: unknown) {
    const responce = await instance.put<T>(url, data);

    return responce.data;
  },

  async patch<T>(url: string, data: unknown) {
    const responce = await instance.patch<T>(url, data);

    return responce.data;
  },

  async delete(url: string) {
    await instance.delete(url);
  }
}