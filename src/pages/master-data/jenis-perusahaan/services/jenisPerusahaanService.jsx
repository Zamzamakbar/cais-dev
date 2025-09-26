import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/jenis-perusahaan"

export const fetchJenisPerusahaan = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchJenisPerusahaanById = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const createJenisPerusahaan = async (newItem) => {
  return await Post(`${ENDPOINT}/save`, newItem);
};

export const updateJenisPerusahaan = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteJenisPerusahaan = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};