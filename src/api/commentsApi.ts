import { client } from "./axiosClient";
import type { Comment } from "../types/Comment";

export const getComments = (productId: string) =>
  client.get<Comment[]>(`/comments?productId=${productId}`);

export const createComment = (comment: Comment) =>
  client.post<Comment>('/comments', comment);

export const deleteComment = (id: string) =>
  client.delete(`/comments/${id}`);
