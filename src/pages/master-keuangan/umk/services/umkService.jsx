import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/umk"

export const fetchUmk = async () => {
  return await Get(`${ENDPOINT}/list`);
};
