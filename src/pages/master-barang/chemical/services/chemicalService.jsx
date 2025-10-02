import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/chemical"
const ENDPOINTBARANG = "/barang"

export const fetchChemical = async () => {
  return await Get(`${ENDPOINT}/list`);
};

export const createChemical = async (newChemical) => {
  return await Post(`${ENDPOINTBARANG}/add`, newChemical);
};

export const deleteChemical = async (id) => {
  await Delete(`${ENDPOINTBARANG}/delete/${id}`);
};

export const getJenisBarang =async () =>{
 return await Get('/jenis-barang/list');
}