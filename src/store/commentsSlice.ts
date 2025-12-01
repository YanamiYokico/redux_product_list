import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Comment } from "../types/Comment";
import * as api from '../api/commentsApi';

type CommentsState = {
  items: Comment[];
  loading: boolean;
};

const initialState: CommentsState = {
  items: [],
  loading: false,
};

export const fetchComments = createAsyncThunk<Comment[], string>(
  'comments/fetch',
  async (productId: string) => {
    return await api.getComments(String(productId));
  }
);

export const createComment = createAsyncThunk<Comment, Comment>(
  'comments/add',
  async (comment: Comment) => {
    return await api.createComment(comment);
  }
);

export const deleteComment = createAsyncThunk<string, string>(
  'comments/delete',
  async (id: string) => {
    await api.deleteComment(id);
    return id;
  }
);

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => 
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchComments.fulfilled, (state, action: PayloadAction<Comment[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(createComment.fulfilled, (state, action: PayloadAction<Comment>) => {
        state.items.push(action.payload);
      })
      .addCase(deleteComment.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter(c => c.id !== action.payload);
      })
});

export default commentsSlice.reducer;
