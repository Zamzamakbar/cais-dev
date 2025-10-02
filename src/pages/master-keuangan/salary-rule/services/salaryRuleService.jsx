import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/salary-rule"

export const fetchSalaryRule = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchSalaryRuleById = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const createSalaryRule = async (newItem) => {
  return await Post(`${ENDPOINT}/add`, newItem);
};

export const updateSalaryRule = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteSalaryRule = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};