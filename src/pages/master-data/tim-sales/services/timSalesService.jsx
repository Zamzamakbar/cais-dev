import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/tim-sales"

export const fetchTimSales = async () => {
  return await Get(`${ENDPOINT}/list`);
};
// export const fetchTimSalesById = async (id) => {
//   return await Get(`${ENDPOINT}/view/${id}`);
// };

export const createTimSales = async (newItem) => {
  return await Post(`${ENDPOINT}/store`, newItem);
};

export const updateTimSales = async (updatedItem) => {
  return await Put(`${ENDPOINT}/update/${updatedItem.id}`, updatedItem);
};

export const deleteTimSales = async (id) => {
  await Delete(`${ENDPOINT}/destroy/${id}`);
};


export const getBranch =async () =>{
 return await Get('/branches');
}