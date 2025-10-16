import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  deleteGroupById,
  fetchCompany,
} from "../services/companyGroupService";

export const fetchCompanyGroup = createAsyncThunk("companyGroup/fetchCompany", async () => {
  const response = await fetchCompany();
  return response.data;
});

export const deleteCompanyGroup = createAsyncThunk("companyGroup/deleteCompanyGroup", async (id) => {
  await deleteGroupById(id);
  return id;
});
const companyGroupSlice = createSlice({
  name: "companyGroup",
  initialState: {
    dataCompany: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
     
      .addCase(fetchCompanyGroup.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCompanyGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.dataCompany = action.payload;
      })
      .addCase(fetchCompanyGroup.rejected, (state) => {
        state.loading = false;
      })
     
  },
});

export default companyGroupSlice.reducer;