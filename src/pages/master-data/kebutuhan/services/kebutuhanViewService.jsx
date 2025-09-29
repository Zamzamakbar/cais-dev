import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/kebutuhan"

export const detailKebutuhan = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchKebutuhanDetail = async (id) => {
  return await Get(`${ENDPOINT}/list-detail/${id}`);
};
export const fetchTunjanganDetail = async (id,position_id) => {
  console.log(`${ENDPOINT}/list-detail-tunjangan/${id}/?position_id=${position_id}`);
  return await Get(`${ENDPOINT}/list-detail-tunjangan/${id}/?position_id=${position_id}`);
};
export const fetchRequirementDetail = async (id,position_id) => {
  return await Get(`${ENDPOINT}/list-detail-requirement/${id}/?position_id=${position_id}`);
};
export const addRequirement = async (item) => {
  return await Post(`${ENDPOINT}/add-detail-requirement`,item);
};
export const addTunjangan = async (item) => {
  return await Post(`${ENDPOINT}/add-detail-tunjangan`,item);
};

export const deleteTunjangan = async (id) => {
  await Delete(`${ENDPOINT}/delete-detail-tunjangan/${id}`);
};
export const deleteRequirement = async (id) => {
  await Delete(`${ENDPOINT}/delete-detail-requirement/${id}`);
};