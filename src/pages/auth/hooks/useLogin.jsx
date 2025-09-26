import { useState } from "react";
import { login } from "../services/authServices";

const useLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "username") setUsername(value);
    if (name === "password") setPassword(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await login(username, password);
      console.log("Login response:", data);
      if (data.success && data.data && data.data.token) {
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("token", data.data.token);
        window.location.href = "/";
      } else if (data.data && data.data.token) {
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("token", data.data.token);
        window.location.href = "/";
      } else {
        setError("Login gagal. Token tidak ditemukan dalam respons: " + JSON.stringify(data));
      }
    } catch (error) {
      setError(error.message);
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    username,
    password,
    error,
    loading,
    handleSubmit,
    handleInputChange,
  };
};

export default useLogin;