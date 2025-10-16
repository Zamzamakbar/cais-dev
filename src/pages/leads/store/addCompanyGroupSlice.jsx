import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createCompanyGroup, fetchLeadsData } from "../services/addCompanyGroupService";

export const fetchLeads = createAsyncThunk("addCompanyGroup/fetchLeads", async () => {
  const response = await fetchLeadsData();
  return response.data;
});
export const addCompanyGroup = createAsyncThunk("addCompanyGroup/createCompanyGroup", async (data) => {
  const response = await createCompanyGroup(data);
  return response.data;
});


const today = new Date();
const tenMonthAgo = new Date(today);
tenMonthAgo.setMonth(today.getMonth() - 10);

const addCompanyGroupSlice = createSlice({
  name: "addCompanyGroup",
  initialState: {
    formData: {},
    leadsData: [],
    loading: false,
    error: null,
    filterForm: {
      tgl_dari: tenMonthAgo.toISOString().split("T")[0],
      tgl_sampai: today.toISOString().split("T")[0],
      wilayah: "",
      sumber_leads: "",
      status_leads: "",
    },
    appliedFilters: {},
  },
  reducers: {
    draftFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.leadsData = action.payload;
      })
      .addCase(fetchLeads.rejected, (state) => {
        state.loading = false;
      })

  },
});
export const { draftFormData } = addCompanyGroupSlice.actions;
export default addCompanyGroupSlice.reducer;