import { BASE_API } from "../../../core/config/Api";

export const refreshToken = async () => {
  const token = localStorage.getItem("token");
  console.log("Attempting to refresh - Token available:", !!token);
  if (!token) {
    console.error("No token available.");
    throw new Error("Token not found. Please login again.");
  }

  try {
    const url = `${BASE_API}/auth/refresh`;
    console.log("Requesting refresh token from:", url);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ token }),
    });

    const responseText = await response.text();
    console.log("Raw refresh response:", responseText);
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error("Parse error in refresh response:", parseError);
      throw new Error("Respons refresh bukan JSON valid.");
    }

    if (!response.ok) {
      throw new Error(data.message || "Refresh token gagal.");
    }

    console.log("Parsed refresh data:", data);
    if (data.data && data.data.token) {
      setToken(data.data.token);
      console.log("New token saved:", data.data.token);
      if (data.data.expires_at) {
        console.log("New token expires at:", data.data.expires_at);
        localStorage.setItem("token_expires_at", data.data.expires_at);
      }
    } else {
      console.warn("No new token returned from refresh.");
    }

    if (data.data && data.data.user) {
      localStorage.setItem("user", JSON.stringify(data.data.user));
    }

    return data.data.token;
  } catch (error) {
    console.error("Refresh token error:", error);
    throw error;
  }
};

export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const setRefreshToken = (refreshToken) => {
  localStorage.setItem("refreshToken", refreshToken); // Untuk kompatibilitas masa depan
};

export const login = async (username, password) => {
  try {
    const url = `${BASE_API}/auth/login`;
    console.log("Request URL:", url);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const responseText = await response.text();
    console.log("Raw response text:", responseText);
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error("Parse error:", parseError);
      throw new Error("Respons API bukan JSON valid.");
    }

    if (!response.ok) {
      throw new Error(data.message || "Login gagal. Periksa username dan password.");
    }

    if (data.data && data.data.token) {
      setToken(data.data.token);
      localStorage.setItem("isAuthenticated", "true");
      console.log("Access token saved:", data.data.token);
      if (data.data.expires_at) {
        console.log("Token expires at:", data.data.expires_at);
        localStorage.setItem("token_expires_at", data.data.expires_at);
      }
    } else {
      console.warn("No token returned from login.");
    }
    if (data.data && data.data.user) {
      localStorage.setItem("user", JSON.stringify(data.data.user));
    }

    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem("isAuthenticated");
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  localStorage.removeItem("token_expires_at");
};

export const isAuthenticated = () => {
  return localStorage.getItem("isAuthenticated") === "true";
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getRefreshToken = () => {
  return localStorage.getItem("refreshToken");
};

export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem("user");
    if (!userData) return null;
    const user = JSON.parse(userData);
    return user.name || user.username || user.email || "Unknown User";
  } catch (error) {
    console.error("Error parsing user data:", error);
    return null;
  }
};