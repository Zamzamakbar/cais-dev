import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addPerusahaan, deletePerusahaan, fetchGroup, fetchLeadsData, updateCompanyGroup } from "../services/companyGroupViewService ";

export const fetchCompanyGroupById = createAsyncThunk("companyGroupView/fetchCompanyGroupById", async (id) => {
  const response = await fetchGroup(id);
  console.log("Fetched group data:", response.data);
  return response.data;
});

export const fetchLeads = createAsyncThunk("companyGroupView/fetchLeads", async () => {
  const response = await fetchLeadsData();
  return response.data;
});
export const addPerusahaanToGroup = createAsyncThunk("companyGroupView/addPerusahaan", async (data) => {
  const response = await addPerusahaan(data);
  return response.data;
});
export const editCompanyGroup = createAsyncThunk("companyGroupView/editCompanyGroup", async (data) => {
  const response = await updateCompanyGroup(data);
  return response.data;
});
export const deletePerusahaanFromGroup = createAsyncThunk("companyGroupView/deletePerusahaanFromGroup", async ({groupId,companyId}) => {
  console.log("Deleting group" ,groupId,"Deleting COmpany", companyId);
  const response = await deletePerusahaan(groupId,companyId);
  return response.data;
});

const companyGroupViewSlice = createSlice({
  name: "companyGroupView",
  initialState: {
    formData: {},
    leadsData:[],
    leadsDataAvailables:[],
    loading: false,
    error: null,
    
  },
  reducers: {
    draftFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanyGroupById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCompanyGroupById.fulfilled, (state, action) => {
        state.loading = false;
        state.formData = {...action.payload.group, title_grup: action.payload.group.nama_grup}
        state.leadsData = action.payload.perusahaan;
      })
      .addCase(fetchCompanyGroupById.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.leadsDataAvailables = action.payload;
      })
      
  },
});
export const { draftFormData } = companyGroupViewSlice.actions;
export default companyGroupViewSlice.reducer;