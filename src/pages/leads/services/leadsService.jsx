import { Delete, Get, Post, Put } from "../../../core/utilities/ApiUtils";

const ENDPOINT = "/leads"
const ENDPOINT2 = "/company-group"

export const fetchLeads = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return await Get(`${ENDPOINT}/list${queryString ? `?${queryString}` : ""}`);
};
export const fetchCompany = async () => {
  return await Get(`${ENDPOINT2}/list`);
};

export const deleteLeads = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};


export const getBranch =async () =>{
 return await Get(`/branches`);
}
export const getResource =async () =>{
 return await Get(`/platforms`);
}
export const getStatus =async () =>{
 return await Get(`/status-leads`);
}
