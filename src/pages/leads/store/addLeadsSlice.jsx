import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createLeads, fetchBenua, fetchBidangPerusahaan, fetchJabatanPic, fetchKecamatan, fetchKelurahan, fetchKota, fetchNegara, fetchProvinsi, getBranch, getJenisPerusahaan, getKebutuhan, getSumber } from "../services/addLeadsService";
import { getCurrentUser } from "@/pages/auth/services/authServices";
import { fetchCompany } from "../services/companyGroupService";


export const fetchProvinsiOptions = createAsyncThunk("addleads/fetchProvinsi", async () => {
  const response = await fetchProvinsi();
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchKotaOptions = createAsyncThunk("addleads/fetchKota", async (provinsiId) => {
  const response = await fetchKota(provinsiId);
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchKecamatanOptions = createAsyncThunk("addleads/fetchKecamatan", async (kotaId) => {
  const response = await fetchKecamatan(kotaId);
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchKelurahanOptions = createAsyncThunk("addleads/fetchKelurahan", async (kecamatanId) => {
  const response = await fetchKelurahan(kecamatanId);
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchWilayahOptions = createAsyncThunk("addleads/fetchWilayah", async () => {
  const response = await getBranch();
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchSumberOptions = createAsyncThunk("addleads/fetchSumber", async () => {
  const response = await getSumber();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchKebutuhanOptions = createAsyncThunk("addleads/fetchKebutuhan", async () => {
  const response = await getKebutuhan();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchNegaraOptions = createAsyncThunk("addleads/fetchNegara", async (benuaId) => {
  const response = await fetchNegara(benuaId);
  return response.data.map((item) => ({ label: item.nama_negara, value: item.id_negara }));
});
export const fetchBenuaOptions = createAsyncThunk("addleads/fetchBenua", async () => {
  const response = await fetchBenua();
  return response.data.map((item) => ({ label: item.nama_benua, value: item.id_benua }));
});
export const fetchJabatanPicOptions = createAsyncThunk("addleads/fetchJabatanPic", async () => {
  const response = await fetchJabatanPic();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchJenisPerusahaanOptions = createAsyncThunk("addleads/fetchJenisPerusahaan", async () => {
  const response = await getJenisPerusahaan();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchCompanyOptions = createAsyncThunk("addleads/fetchCompany", async () => {
  const response = await fetchCompany();
  return response.data.map((item) => ({ label: item.nama_grup, value: item.id }));
});
export const fetchKategoriPerusahaanOptions = createAsyncThunk("addleads/fetchKategoriPerusahaan", async () => {
  const response = await fetchBidangPerusahaan();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});

export const addLeads = createAsyncThunk("addleads/createLeads", async (data) => {
  const newLeads = {
    ...data,
    created_at: new Date().toISOString().split("T")[0],
    created_by: getCurrentUser(),
  };
  const response = await createLeads(newLeads);
  return response.data;
});


const addLeadsSlice = createSlice({
  name: "addleads",
  initialState: {
    loading: false,
    companyOptions: [],
    provinsiOptions: [],
    kotaOptions: [],
    kecamatanOptions: [],
    kelurahanOptions: [],
    wilayahOptions: [],
    sumberOptions: [],
    kebutuhanOptions: [],
    benuaOptions: [],
    negaraOptions: [],
    jabatanPicOptions: [],
    jenisPerusahaanOptions:[],
    kategoriPerusahaanOptions:[],
    error: null,
    formData: {    },
    
  },
  reducers: {
    draftFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanyOptions.fulfilled, (state, action) => {
        state.companyOptions = action.payload;
        
      })
      .addCase(fetchProvinsiOptions.fulfilled, (state, action) => {
        state.provinsiOptions = action.payload;
        state.loading = false;
      })
      .addCase(fetchKotaOptions.fulfilled, (state, action) => {
        state.kotaOptions = action.payload;
      })
      .addCase(fetchKecamatanOptions.fulfilled, (state, action) => {
        state.kecamatanOptions = action.payload;
      })
      .addCase(fetchKelurahanOptions.fulfilled, (state, action) => {
        state.kelurahanOptions = action.payload;
      })
      .addCase(fetchWilayahOptions.fulfilled, (state, action) => {
        state.wilayahOptions = action.payload;
      })
      .addCase(fetchSumberOptions.fulfilled, (state, action) => {
        state.sumberOptions = action.payload;
      })
      .addCase(fetchKebutuhanOptions.fulfilled, (state, action) => {
        state.kebutuhanOptions = action.payload;
      })
      .addCase(fetchNegaraOptions.fulfilled, (state, action) => {
        state.negaraOptions = action.payload;
      })
      .addCase(fetchBenuaOptions.fulfilled, (state, action) => {
        state.benuaOptions = action.payload;
      })
      .addCase(fetchJabatanPicOptions.fulfilled, (state, action) => {
        state.jabatanPicOptions = action.payload;
      })
      .addCase(fetchJenisPerusahaanOptions.fulfilled, (state, action) => {
        state.jenisPerusahaanOptions = action.payload;
      })
      .addCase(fetchKategoriPerusahaanOptions.fulfilled, (state, action) => {
        state.kategoriPerusahaanOptions = action.payload;
      })
      .addCase(addLeads.pending, (state) => {
        state.loading = true;
      })
      .addCase(addLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.formData = {
          kategori_perusahaan: [],
        };
      })
      .addCase(addLeads.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

  },
});
export const { draftFormData } = addLeadsSlice.actions;
export default addLeadsSlice.reducer;