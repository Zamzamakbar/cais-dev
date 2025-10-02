
import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/ump";

export const getUmp = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};
export const fetchUmpById = async (id) => {
  return await Get(`${ENDPOINT}/province/${id}`);
};

export const createUmp = async (newItem) => {
  return await Post(`${ENDPOINT}/add`, newItem);
};

export const updateUmp = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteUmp = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};
