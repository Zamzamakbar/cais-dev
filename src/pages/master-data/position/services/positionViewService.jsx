import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/position"

export const fetchRequirement = async (id) => {
  return await Get(`${ENDPOINT}/requirement/list/${id}`);
};


export const fetchPositionView = async (id) => {
  return await Get(`${ENDPOINT}/view/${id}`);
};

export const updatePositionData = async (updatedItem) => {
  return await Put(`${ENDPOINT}/edit/${updatedItem.id}`, updatedItem);
};

export const deleteRequirement = async (id) => {
  await Delete(`${ENDPOINT}/requirement/delete/${id}`);
};
export const addRequirement = async (data) => {
  await Post(`${ENDPOINT}/requirement/add`,data);
};
export const updatedRequirement = async (updatedRequirement) => {
  return await Put(`${ENDPOINT}/requirement/edit`, updatedRequirement);
};



export const getEntitas =async () =>{
 return await Get(`${ENDPOINT}/entitas-list`);
}
export const getLayanan =async () =>{
 return await Get('/kebutuhan/list');
}