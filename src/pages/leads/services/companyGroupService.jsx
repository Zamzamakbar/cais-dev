import { Delete, Get, Post, Put } from "../../../core/utilities/ApiUtils";


const ENDPOINT = "/company-group"
export const fetchCompany = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const deleteGroupById = async (id) => {
  return await Delete(`${ENDPOINT}/delete/${id}`);
};


