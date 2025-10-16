import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/menu"

export const fetchMenuManager = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchMenuManagerById = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const createMenuManager = async (newItem) => {
  return await Post(`${ENDPOINT}/add`, newItem);
};

export const updateMenuManager = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteMenuManager = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};