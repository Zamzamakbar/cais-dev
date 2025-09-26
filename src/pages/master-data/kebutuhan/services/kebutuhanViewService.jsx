import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/kebutuhan"

export const detailKebutuhan = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchKebutuhanDetail = async (id) => {
  return await Get(`${ENDPOINT}/list-detail/${id}`);
};
export const fetchTunjanganDetail = async (id) => {
  return await Get(`${ENDPOINT}/list-detail-tunjangan/${id}`);
};
export const fetchRequirementDetail = async (id,position_id) => {
  return await Get(`${ENDPOINT}/list-detail-requirement/${id}/?position_id=${position_id}`);
};

export const deleteKebutuhan = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};