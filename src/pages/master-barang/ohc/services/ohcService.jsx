import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/ohc"
const ENDPOINTBARANG = "/barang"

export const fetchOhc = async () => {
  return await Get(`${ENDPOINT}/list`);
};

export const createOhc = async (newOhc) => {
  return await Post(`${ENDPOINTBARANG}/add`, newOhc);
};

export const deleteOhc = async (id) => {
  await Delete(`${ENDPOINTBARANG}/delete/${id}`);
};

export const getJenisBarang =async () =>{
 return await Get('/jenis-barang/list');
}