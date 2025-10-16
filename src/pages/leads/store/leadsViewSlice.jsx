import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProvinsi, getLeadsById, fetchKota, fetchKecamatan, fetchKelurahan, fetchBenua, fetchNegara, fetchJabatanPic, getBranch, getJenisPerusahaan, getSumber, getKebutuhan, fetchBidangPerusahaan, updateLeads } from "../services/leadsViewService";
import { fetchCompany } from "../services/companyGroupService";



export const fetchLeadsDataById = createAsyncThunk("leadsview/fetchLeadsById", async (id) => {
  const response = await getLeadsById(id);
  const lead = response.data.lead;
  return {
    ...lead,
    title_perusahaan: lead.nama_perusahaan,
    bidang_perusahaan: lead.bidang_perusahaan_id,
    jenis_perusahaan: lead.jenis_perusahaan_id,
    nama_bidang_perusahaan: lead.bidang_perusahaan,
    provinsi: lead.provinsi_id,
    nama_kota: lead.kota,
    kota: lead.kota_id,
    kecamatan: lead.kecamatan_id,
    kelurahan: lead.kelurahan_id,
    benua: lead.benua_id,
    negara: lead.negara_id,
    branch: lead.branch_id,
    detail_leads: lead.notes,
    platform: lead.platform_id,
    kebutuhan: lead.kebutuhan.map((item) => item.id) || [],
    jabatan_pic: parseInt(lead.jabatan),
    alamat_perusahaan: lead.alamat,
    perusahaan_group_id: lead.group_details[0].group_id,
    
  };
});

export const editLeads = createAsyncThunk("leadsview/updateLeads", async (data) => {
  const response =  await updateLeads(data);
  return response.data; 
});

export const fetchProvinsiOptions = createAsyncThunk("leadsview/fetchProvinsi", async () => {
  const response = await fetchProvinsi();
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchKotaOptions = createAsyncThunk("leadsview/fetchKota", async (provinsiId) => {
  const response = await fetchKota(provinsiId);
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchKecamatanOptions = createAsyncThunk("leadsview/fetchKecamatan", async (kotaId) => {
  const response = await fetchKecamatan(kotaId);
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchKelurahanOptions = createAsyncThunk("leadsview/fetchKelurahan", async (kecamatanId) => {
  const response = await fetchKelurahan(kecamatanId);
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchWilayahOptions = createAsyncThunk("leadsview/fetchWilayah", async () => {
  const response = await getBranch();
  return response.data.map((item) => ({ label: item.name, value: item.id }));
});
export const fetchSumberOptions = createAsyncThunk("leadsview/fetchSumber", async () => {
  const response = await getSumber();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchKebutuhanOptions = createAsyncThunk("leadsview/fetchKebutuhan", async () => {
  const response = await getKebutuhan();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchNegaraOptions = createAsyncThunk("leadsview/fetchNegara", async (benuaId) => {
  const response = await fetchNegara(benuaId);
  return response.data.map((item) => ({ label: item.nama_negara, value: item.id_negara }));
});
export const fetchBenuaOptions = createAsyncThunk("leadsview/fetchBenua", async () => {
  const response = await fetchBenua();
  return response.data.map((item) => ({ label: item.nama_benua, value: item.id_benua }));
});
export const fetchJabatanPicOptions = createAsyncThunk("leadsview/fetchJabatanPic", async () => {
  const response = await fetchJabatanPic();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchJenisPerusahaanOptions = createAsyncThunk("leadsview/fetchJenisPerusahaan", async () => {
  const response = await getJenisPerusahaan();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});
export const fetchCompanyOptions = createAsyncThunk("leadsview/fetchCompany", async () => {
  const response = await fetchCompany();
  return response.data.map((item) => ({ label: item.nama_grup, value: item.id }));
});
export const fetchKategoriPerusahaanOptions = createAsyncThunk("leadsview/fetchKategoriPerusahaan", async () => {
  const response = await fetchBidangPerusahaan();
  return response.data.map((item) => ({ label: item.nama, value: item.id }));
});




const leadsViewSlice = createSlice({
  name: "leadsview",
  initialState: {
    loading: false,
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
    jenisPerusahaanOptions: [],
    kategoriPerusahaanOptions:[],
    companyOptions:[],
    error: null,
    formData: {},

  },
  reducers: {
    draftFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchLeadsDataById.fulfilled, (state, action) => {
        state.formData = action.payload;
      })
      .addCase(fetchProvinsiOptions.fulfilled, (state, action) => {
        state.provinsiOptions = action.payload;
        state.loading = false;
      })
      .addCase(fetchKategoriPerusahaanOptions.fulfilled, (state, action) => {
        state.kategoriPerusahaanOptions = action.payload;
        state.loading = false;
      })
      .addCase(fetchCompanyOptions.fulfilled, (state, action) => {
        state.companyOptions = action.payload;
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
        console.log("Sumber options updated:", action.payload);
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


  },
});
export const { draftFormData } = leadsViewSlice.actions;
export default leadsViewSlice.reducer;