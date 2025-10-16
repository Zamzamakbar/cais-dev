import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchLeads,
  deleteLeads,
  getBranch,
  fetchCompany,
  getResource,
  getStatus,
} from "../services/leadsService";

// Thunks untuk async operations
export const fetchLeadsData = createAsyncThunk("leads/fetchLeads", async (_, { getState }) => {
  const { filterForm, appliedFilters } = getState().leads;
  const params = new URLSearchParams();

  const filtersToUse = Object.keys(appliedFilters).length > 0 ? appliedFilters : filterForm;
  if (filtersToUse.tgl_dari) params.append("tgl_dari", filtersToUse.tgl_dari);
  if (filtersToUse.tgl_sampai) params.append("tgl_sampai", filtersToUse.tgl_sampai);
  if (filtersToUse.wilayah) params.append("branch", filtersToUse.wilayah);
  if (filtersToUse.sumber_leads) params.append("platform", filtersToUse.sumber_leads);
  if (filtersToUse.status_leads) params.append("status", filtersToUse.status_leads);

  const response = await fetchLeads(params.toString());
  return (response.data || []).map((item) => ({
    ...item ,
    wilayah: item.branch?.name || '-',
    status_leads: item.status_leads?.nama || '-',
    sales: item.tim_sales_d?.nama || '-',
    sumber_leads: item.platform?.nama || '-',
  }));
});

export const deleteLead = createAsyncThunk("leads/deleteLead", async (id) => {
  await deleteLeads(id);
  return id;
});

export const fetchGroupLeadsData = createAsyncThunk("leads/fetchCompany", async () => {
  const response = await fetchCompany();
  return response.data;
});
export const fetchBranchOptions = createAsyncThunk("leads/fetchBranch", async () => {
  const response = await getBranch();
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchSumberOptions = createAsyncThunk("leads/fetchResource", async () => {
  const response = await getResource();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchStatusOptions = createAsyncThunk("leads/fetchStatus", async () => {
  const response = await getStatus();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});

export const updateFilter = createAsyncThunk("leads/updateFilter", async (filterData) => filterData);
export const applyFilter = createAsyncThunk("leads/applyFilter", async (filterData) => filterData);
export const resetFilter = createAsyncThunk("leads/resetFilter", async () => ({}));

// Hitung tanggal default (1 bulan sebelum hari ini)
const today = new Date();
const oneMonthAgo = new Date(today);
oneMonthAgo.setMonth(today.getMonth() - 1);


const leadsSlice = createSlice({
  name: "leads",
  initialState: {
    dataLeads: [],
    loading: false,
    branchOptions: [],
    sumberOptions: [],
    statusOptions: [],
    filterForm: {
      nama: "",
      deskripsi: "",
      tgl_dari: oneMonthAgo.toISOString().split("T")[0],
      tgl_sampai: today.toISOString().split("T")[0],
      wilayah: "",
      sumber_leads: "",
      status_leads: "",
    },
    appliedFilters: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeadsData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLeadsData.fulfilled, (state, action) => {
        state.loading = false;
        state.dataLeads = action.payload;
      })
      .addCase(fetchLeadsData.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchGroupLeadsData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGroupLeadsData.fulfilled, (state, action) => {
        state.loading = false;
        state.dataCompany = action.payload;
      })
      .addCase(fetchGroupLeadsData.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchBranchOptions.fulfilled, (state, action) => {
        state.branchOptions = action.payload;
      })
      .addCase(fetchSumberOptions.fulfilled, (state, action) => {
        state.sumberOptions = action.payload;
      })
      .addCase(fetchStatusOptions.fulfilled, (state, action) => {
        state.statusOptions = action.payload;
      })
      .addCase(updateFilter.fulfilled, (state, action) => {
        state.filterForm = { ...state.filterForm, ...action.payload };
      })
      .addCase(applyFilter.fulfilled, (state, action) => {
        state.appliedFilters = { ...action.payload };
      })
      .addCase(resetFilter.fulfilled, (state) => {
        state.filterForm = {
          entitas: "",
          layanan: "",
          nama: "",
          deskripsi: "",
          tgl_dari: oneMonthAgo.toISOString().split("T")[0],
          tgl_sampai: today.toISOString().split("T")[0],
          wilayah: "",
          sumber_leads: "",
          status_leads: "",
        };
        state.appliedFilters = {};
      });
  },
});

export default leadsSlice.reducer;