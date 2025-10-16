import React from "react";
import './index.css'
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { getToken, refreshToken } from "./pages/auth/services/authServices";
import { Provider } from "react-redux";
import store from "./redux/store";


const checkAndRefreshToken = () => {
  const token = getToken();
  const expiresAt = localStorage.getItem('token_expires_at');
  if (token && expiresAt) {
    const expDate = new Date(expiresAt).getTime();
    const now = Date.now();
    const timeLeft = expDate - now; // Dalam milidetik
    console.log('Time left before token expires:', timeLeft / 1000, 'seconds');

    if (timeLeft <= 60 * 1000 && timeLeft > 0) { // 1 menit sebelum expired
      console.log('Triggering token refresh...');
      refreshToken().catch((error) => console.error('Refresh failed:', error));
    }
  }
};

// Jalankan pemeriksaan awal dan set interval untuk memeriksa setiap 30 detik
checkAndRefreshToken();
const intervalId = setInterval(checkAndRefreshToken, 30 * 1000);

// Bersihkan interval saat aplikasi ditutup
window.addEventListener('beforeunload', () => {
  clearInterval(intervalId);
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>
);
