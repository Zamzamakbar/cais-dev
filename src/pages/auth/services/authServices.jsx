import { BASE_API } from "../../../core/config/Api";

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

    console.log("Parsed data:", data);
    if (!response.ok) {
      throw new Error(data.message || "Login gagal. Periksa username dan password.");
    }

    // Simpan token dan data user ke localStorage
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("isAuthenticated", "true");
    }
    if (data.data && data.data.user) {
      localStorage.setItem("user", JSON.stringify(data.data.user)); // Simpan seluruh user data
      console.log("User data saved to localStorage:", data.data.user);
    }

    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw new Error(error.message || "Terjadi kesalahan saat menghubungi server.");
  }
};

export const logout = () => {
  localStorage.removeItem("isAuthenticated");
  localStorage.removeItem("token");
  localStorage.removeItem("user"); // Hapus data user juga
};

export const isAuthenticated = () => {
  return localStorage.getItem("isAuthenticated") === "true";
};

export const getToken = () => {
  const token = localStorage.getItem("token");
  return token;
};

export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem("user");
    if (!userData) {
      console.warn("No user data in localStorage. Cannot get current user.");
      return null;
    }
    const user = JSON.parse(userData);
    console.log("Current user from localStorage:", user);
    return user.name || user.username || user.email || "Unknown User"; // Prioritas: name > username > email
  } catch (error) {
    console.error("Error parsing user data:", error);
    return null;
  }
};