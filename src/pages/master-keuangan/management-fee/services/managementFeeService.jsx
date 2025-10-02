import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/management-fee"

export const fetchManagementFee = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchManagementFeeById = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const createManagementFee = async (newItem) => {
  return await Post(`${ENDPOINT}/add`, newItem);
};

export const updateManagementFee = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteManagementFee = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};