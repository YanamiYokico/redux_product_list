import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/Product";
import * as api from '../api/productsApi';

type productsState = {
  items: Product[];
  loading: boolean;
  error: string | null;
  selectedProduct: Product | null;
  sortBy: 'name' | 'count';
}

const initialState: productsState = {
  items: [],
  loading: false,
  error: null,
  selectedProduct: null,
  sortBy: 'name',
}

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  return await api.getProducts();
})

export const fetchProduct = createAsyncThunk(
  "products/fetchOne",
  async (id: string) => {
    return await api.getProduct(id);
  }
)

export const addProduct = createAsyncThunk("products/add", async (product: Product) => {
  return await api.createProduct(product);
})

export const editProduct = createAsyncThunk(
  "products/edit",
  async ({ id, data }: { id: string; data: Partial<Product> }) => {
    return await api.updateProduct(id, data);
  }
)

export const removeProduct = createAsyncThunk("products/delete", async (id: string) => {
  await api.deleteProduct(id);
  return id;
})

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSortBy(state, action: PayloadAction<'name' | 'count'>) {
      state.sortBy = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.sort((a, b) => state.sortBy === 'name'
          ? a.name.localeCompare(b.name)
          : a.count - b.count
        );
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => { 
        state.items.push(action.payload); 
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;

        if (state.selectedProduct?.id === action.payload.id) {
          state.selectedProduct = action.payload;
        }
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
      });
  },
})

export const { setSortBy } = productsSlice.actions;
export default productsSlice.reducer;
