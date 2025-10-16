import { getToken, refreshToken, setToken } from "@/pages/auth/services/authServices";
import { BASE_API } from "../config/Api";

const isJson = (str) => {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
};

const apiRequest = async (url, method, body = null, attempt = 1, maxAttempts = 2) => {
  let token = getToken();
  console.log("Starting request - Initial token:", token);
  if (!token) {
    console.warn("No token available. Authentication may fail.");
  } else {
    console.log("Token validity check: Assuming token might be expired, will rely on server response.");
  }
  const fullUrl = url.startsWith("http") ? url : `${BASE_API}${url}`;
  console.log("Requesting:", fullUrl);
  let headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  try {
    const response = await fetch(fullUrl, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null,
    });
    const responseText = await response.text();
    console.log(`Response status: ${response.status}, Raw response:`, responseText);

    if (!response.ok) {
      const errorData = responseText ? (isJson(responseText) ? JSON.parse(responseText) : { message: responseText }) : {};
      console.error("Response error details:", errorData);

      if (response.status === 401 && attempt < maxAttempts) {
        console.log("Token expired, attempting to refresh...");
        const newToken = await refreshToken();
        if (newToken) {
          setToken(newToken);
          token = newToken;
          headers.Authorization = `Bearer ${newToken}`;
          console.log("Retrying with new token:", newToken);
          return apiRequest(url, method, body, attempt + 1, maxAttempts);
        } else {
          console.error("Refresh token failed, response:", errorData);
          throw new Error("Failed to refresh token. Please login again.");
        }
      } else if (response.status === 500) {
        console.error("Server error (500) encountered:", errorData);
        console.log("This might indicate a server-side issue with token validation. Contact backend team.");
        throw new Error(`Server error: ${errorData.message || "Internal Server Error. Check with backend."}`);
      }

      throw new Error(`Request failed: ${response.status} - ${errorData.message || response.statusText}`);
    }

    const data = isJson(responseText) ? JSON.parse(responseText) : responseText;
    console.log("Response data:", data);
    return data;
  } catch (error) {
    console.error(`API error for ${fullUrl}:`, error);
    if (error.name === "TypeError" && error.message.includes("Failed to fetch")) {
      console.error("Network error:", error);
      throw new Error("Network error. Check your connection or server.");
    }
    throw new Error(error.message || "Terjadi kesalahan saat menghubungi server.");
  }
};

export const Get = async (url) => apiRequest(url, "GET");
export const Post = async (url, body) => apiRequest(url, "POST", body);
export const Put = async (url, body) => apiRequest(url, "PUT", body);
export const Delete = async (url) => apiRequest(url, "DELETE");