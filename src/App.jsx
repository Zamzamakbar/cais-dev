import { Routes, Route, Navigate } from "react-router-dom";
import routes from "./core/routes/Routes";
import Sidebar from "./core/components/sidebar/Sidebar";
import { ThemeProvider } from "./shared/presentation/styles/ThemeProvider";
import Title from "./core/components/header/Title";
import Login from "./pages/auth/presentation/layouts/Login";
import ProtectedRoute from "./core/components/protected/ProtectedRoute";

export default function App() {
  return (
    <ThemeProvider>
      <div className="flex h-screen bg-accent dark:bg-accent-dark">
        <ProtectedRoute>
          <Sidebar />
        </ProtectedRoute>
        <main className="flex-1 p-6 overflow-auto">
          <ProtectedRoute>
            <Title />
          </ProtectedRoute>
          <Routes>
            {routes.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={
                  <ProtectedRoute>
                    {route.element}
                  </ProtectedRoute>
                }
              />
            ))}
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </ThemeProvider>
  );
}