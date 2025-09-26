import { getToken } from "../../pages/auth/services/authServices";
import { BASE_API } from "../config/Api";

// Fungsi utama untuk request API
const apiRequest = async (url, method, body = null) => {
  const token = getToken();
  if (!token) {
    console.warn("No token available. Authentication may fail.");
  }
  console.log("Token used:", token); // Debug token
  const fullUrl = url.startsWith("http") ? url : `${BASE_API}${url}`;
  console.log("Requesting:", fullUrl); // Debug URL
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  try {
    const response = await fetch(fullUrl, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null,
    });
    const responseText = await response.text(); // Ambil teks respons untuk debug
    console.log("Raw response:", responseText); // Debug respons mentah
    if (!response.ok) {
      const errorData = responseText ? (isJson(responseText) ? JSON.parse(responseText) : { message: responseText }) : {};
      console.error("Response error:", errorData);
      throw new Error(`Request failed: ${response.status} - ${errorData.message || response.statusText}`);
    }
    const data = isJson(responseText) ? JSON.parse(responseText) : responseText;
    console.log("Response data:", data); // Debug data sukses
    return data;
  } catch (error) {
    console.error(`API error for ${fullUrl}:`, error);
    throw new Error(error.message || "Terjadi kesalahan saat menghubungi server.");
  }
};

// Helper untuk memeriksa apakah string adalah JSON valid
const isJson = (str) => {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
};

// Fungsi khusus untuk setiap metode HTTP
export const Get = async (url) => {
  return apiRequest(url, "GET");
};

export const Post = async (url, body) => {
  return apiRequest(url, "POST", body);
};

export const Put = async (url, body) => {
  return apiRequest(url, "PUT", body);
};

export const Delete = async (url) => {
  return apiRequest(url, "DELETE");
};