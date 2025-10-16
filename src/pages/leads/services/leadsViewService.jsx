import { Delete, Get, Post, Put } from "@/core/utilities/ApiUtils";

const ENDPOINT = "/leads"

export const getLeadsById = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const updateLeads = async (data) => {
  return await Put(`${ENDPOINT}/update/${data.id}`, data);
}
export const fetchProvinsi = async (id) => {
  return await Get(`${ENDPOINT}/provinsi`);
};
export const fetchBidangPerusahaan = async (id) => {
  return await Get(`/bidang-perusahaan`);
};
export const fetchKota = async (provinsiId) => {
  return await Get(`${ENDPOINT}/kota/${provinsiId}`);
};
export const fetchKecamatan = async (kotaId) => {
  return await Get(`${ENDPOINT}/kecamatan/${kotaId}`);
};
export const fetchKelurahan = async (kecamatanId) => {
  return await Get(`${ENDPOINT}/kelurahan/${kecamatanId}`);
};
export const fetchBenua = async () => {
  return await Get(`/benua`);
};
export const fetchNegara = async (benuaId) => {
  return await Get(`${ENDPOINT}/negara/${benuaId}`);
};
export const fetchJabatanPic =async () =>{
 return await Get('/jabatan-pic');
}
export const getBranch =async () =>{
 return await Get('/branches');
}

export const getKebutuhan =async () =>{
 return await Get('/kebutuhan/list');
}
export const getSumber =async () =>{
 return await Get('/platforms');
}
export const getJenisPerusahaan =async () =>{
 return await Get('/jenis-perusahaan/list');
}
