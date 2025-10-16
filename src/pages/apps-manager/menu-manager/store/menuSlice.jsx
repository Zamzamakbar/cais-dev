// src/store/slices/menuSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchMenuManager,
  fetchMenuManagerById,
  createMenuManager,
  updateMenuManager,
  deleteMenuManager,
} from "../services/menuManagerService";
import { getCurrentUser } from "../../../auth/services/authServices";

export const fetchMenus = createAsyncThunk("menu/fetchMenus", async () => {
  const response = await fetchMenuManager();
  return response.data;
});

export const fetchMenuById = createAsyncThunk("menu/fetchMenuById", async (id) => {
  const response = await fetchMenuManagerById(id);
  return response.data;
});

export const createMenu = createAsyncThunk("menu/createMenu", async (menuData) => {
  const newMenu = {
    ...menuData,
    created_at: new Date().toISOString().split("T")[0],
    created_by: getCurrentUser(),
  };
  const response = await createMenuManager(newMenu);
  return response.data;
});

export const updateMenu = createAsyncThunk("menu/updateMenu", async (menuData) => {
  const updatedMenu = {
    ...menuData,
    updated_at: new Date().toISOString().split("T")[0],
    updated_by: getCurrentUser(),
  };
  const response = await updateMenuManager(updatedMenu);
  dispatch(fetchMenus());
  return response.data;
});

export const deleteMenu = createAsyncThunk("menu/deleteMenu", async (id) => {
  await deleteMenuManager(id);
  return id;
});

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    data: [],
    formData: {},
    menuOptions: [],
    selectedId: null,
    loading: false,
    error: null,
  },
  reducers: {
    resetForm: (state) => {
      state.formData = {};
      state.selectedId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenus.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMenus.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.menuOptions = action.payload.map((item) => ({
          label: item.nama,
          value: item.id,
        }));
      })
      .addCase(fetchMenus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchMenuById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMenuById.fulfilled, (state, action) => {
        state.loading = false;
        state.formData = action.payload;
        state.selectedId = action.payload.id;
      })
      .addCase(fetchMenuById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.data.push(action.payload);
        state.menuOptions.push({ label: action.payload.nama, value: action.payload.id, url:action.payload.url });
      })
      .addCase(updateMenu.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.data.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) state.data[index] = action.payload;
        const optionIndex = state.menuOptions.findIndex((opt) => opt.value === action.payload.id);
        if (optionIndex !== -1) state.menuOptions[optionIndex].label = action.payload.nama;

      })
      .addCase(deleteMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter((item) => item.id !== action.payload);
        state.menuOptions = state.menuOptions.filter((opt) => opt.value !== action.payload);
      })
      .addCase(createMenu.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateMenu.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteMenu.pending, (state) => {
        state.loading = true;
      })
      .addCase(createMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { resetForm } = menuSlice.actions;
export default menuSlice.reducer;