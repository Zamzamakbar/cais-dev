import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/kaporlap"
const ENDPOINTBARANG = "/barang"

export const fetchKaporlap = async () => {
  return await Get(`${ENDPOINT}/list`);
};

export const createKaporlap = async (newKaporlap) => {
  return await Post(`${ENDPOINTBARANG}/add`, newKaporlap);
};

export const deleteKaporlap = async (id) => {
  await Delete(`${ENDPOINTBARANG}/delete/${id}`);
};

export const getJenisBarang =async () =>{
 return await Get('/jenis-barang/list');
}