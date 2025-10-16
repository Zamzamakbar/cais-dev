import { Delete, Get, Post, Put } from "../../../core/utilities/ApiUtils";

const ENDPOINT = "/company-group";
export const fetchLeadsData = async () => {
  return await Get(`${ENDPOINT}/recommendations`);
};
export const createCompanyGroup = async (data) => {
  return await Post(`${ENDPOINT}/create`, data);
}

