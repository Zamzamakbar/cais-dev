import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/top"

export const fetchTop = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchTopById = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const createTop = async (newItem) => {
  return await Post(`${ENDPOINT}/add`, newItem);
};

export const updateTop = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteTop = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};