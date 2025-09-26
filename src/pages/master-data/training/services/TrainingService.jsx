import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/training"

export const fetchTraining = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const createTraining = async (data) => {
  return await Post(`${ENDPOINT}/add`,data);
};
export const viewTraining = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const updateTraining = async (data) => {
  return await Put(`${ENDPOINT}/update/${data.id}`,data);
};

export const deleteTraining = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};