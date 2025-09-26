import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/position"

export const fetchPosition = async () => {
  return await Get(`${ENDPOINT}/list`);
};
// export const fetchTimSalesById = async (id) => {
//   return await Get(`${ENDPOINT}/view/${id}`);
// };

export const createPosition = async (newPosition) => {
  return await Post(`${ENDPOINT}/add`, newPosition);
};

export const updatePosition = async (updatedItem) => {
  return await Put(`${ENDPOINT}/edit/${updatedItem.id}`, updatedItem);
};

export const deletePosition = async (id) => {
  await Delete(`${ENDPOINT}/delete/${id}`);
};


export const getEntitas =async () =>{
 return await Get(`${ENDPOINT}/entitas-list`);
}
export const getLayanan =async () =>{
 return await Get('/kebutuhan/list');
}