import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/barang"

export const fetchChemicalView = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};
export const updateChemicalData = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};
export const fetchQuantity = async (id) => {
  return await Get(`${ENDPOINT}/default-qty/${id}`);
};

export const deleteQuantity = async (id) => {
  await Delete(`${ENDPOINT}/default-qty/delete/${id}`);
};
export const addQuantity = async (data) => {
  await Post(`${ENDPOINT}/default-qty/save`,data);
};

export const getJenisBarang =async () =>{
 return await Get('/jenis-barang/list');
};
export const getLayanan =async () =>{
 return await Get('/kebutuhan/list');
};