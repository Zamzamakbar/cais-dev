
import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/tim-sales";



export const fetchTimSalesById = async (id) => {
  return await Get(`${ENDPOINT}/show/${id}`);
};

export const createTimSales = async (newItem) => {
  return await Post(`${ENDPOINT}/store`, newItem);
};

export const updateTimSales = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteTimSales = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};

export const getTimSales = async (id) => {
  return await Get(`${ENDPOINT}/getMembers/${id}`);
};
export const getAvalailableSales = async (id) => {
  return await Get(`${ENDPOINT}/getAvailableUsers/${id}`);
};

export const addAnggotaTim = async (id, newItem) => {
  return await Post(`${ENDPOINT}/addMember/${id}`, newItem);
};

export const updateLeaderAnggotaTim = async (updatedLeader) => {
  return await Put(`${ENDPOINT}/setLeader/${updatedLeader.id}`, updatedLeader);
};

export const deleteAnggotaTim = async (id, sales_id) => {
  await Delete(`${ENDPOINT}/removeMember/${id}/${sales_id}`);
};

export const getBranch = async () => {
  return await Get("/branches");
};
