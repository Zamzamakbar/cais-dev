import { Get } from "../../../../core/utilities/ApiUtils";

const ENDPOINT = "/jenis-barang"

export const fetchJenisBarang = async () => {
  return await Get(`${ENDPOINT}/list`);
};
export const fetchJenisBarangById = async (id) => {
  return await Get(`${ENDPOINT}/list-detail/${id}`);
};
