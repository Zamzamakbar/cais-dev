import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/ump"

export const fetchUmp = async () => {
  return await Get(`${ENDPOINT}/list`);
};
