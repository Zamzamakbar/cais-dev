import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/kebutuhan"

export const fetchKebutuhan = async () => {
  return await Get(`${ENDPOINT}/list`);
};

export const deleteKebutuhan = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};