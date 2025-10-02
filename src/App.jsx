import { Routes, Route } from "react-router-dom";
import routes from "./core/routes/Routes";
import { ThemeProvider } from "./shared/presentation/styles/ThemeProvider";
import Login from "./pages/auth/presentation/layouts/Login";
import ProtectedRoute from "./core/components/protected/ProtectedRoute";
import ProtectedLayout from "./core/components/protected/ProtectedLayout";
import NotFoundPage from "./core/pages/NotFoundPage";


export default function App() {
  console.log("App rendering with routes:", routes); // Debug routes
  return (
    <ThemeProvider>
      <Routes>
        {/* Rute untuk halaman login (tidak dilindungi) */}
        <Route
          path="/login"
          element={ <Login />}
        />
        <Route
          element={
            <ProtectedRoute>
              <ProtectedLayout />
            </ProtectedRoute>
          }
        >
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
        </Route>
        
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </ThemeProvider>
  );
}