import { Delete, Get, Post, Put } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/devices"
const ENDPOINTBARANG = "/barang"

export const fetchDevices = async () => {
  return await Get(`${ENDPOINT}/list`);
};

export const createDevices = async (newDevices) => {
  return await Post(`${ENDPOINTBARANG}/add`, newDevices);
};

export const deleteDevices = async (id) => {
  await Delete(`${ENDPOINTBARANG}/delete/${id}`);
};

export const getJenisBarang =async () =>{
 return await Get('/jenis-barang/list');
}