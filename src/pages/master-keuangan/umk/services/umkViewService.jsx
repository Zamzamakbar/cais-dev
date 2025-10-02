
import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/umk";

export const getUmk = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};
export const fetchUmkById = async (id) => {
  return await Get(`${ENDPOINT}/city/${id}`);
};

export const createUmk = async (newItem) => {
  return await Post(`${ENDPOINT}/add`, newItem);
};

export const updateUmk = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteUmk = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};
