import { Delete, Get, Post, Put } from "../../../core/utilities/ApiUtils";

const ENDPOINT = "/company-group";
export const fetchGroup = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const fetchLeadsData = async () => {
  return await Get(`${ENDPOINT}/recommendations`);
};

export const updateCompanyGroup = async (data) => {
  return await Put(`${ENDPOINT}/update/${data.id}`, data);
}
export const addPerusahaan = async (data) => {
  return await Post(`${ENDPOINT}/bulk-assign`, data);
}
export const deletePerusahaan = async (groupId,companyId) => {
  console.log(`API deletePerusahaan called with groupId:${ENDPOINT}/remove-company/${groupId}/${companyId}`); // Debugging
  return await Delete(`${ENDPOINT}/remove-company/${groupId}/${companyId}`);
}

