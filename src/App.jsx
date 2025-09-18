import { Routes, Route } from "react-router-dom";
import routes from "./core/routes/Routes";
import Sidebar from "./core/components/sidebar/Sidebar";

import { ThemeProvider } from "./shared/presentation/styles/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <div className="flex h-screen bg-background dark:bg-background-dark ">
        <Sidebar />
        <main className="flex-1 p-8 overflow-auto">
          <Routes>
            {routes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
          </Routes>
        </main>
      </div>
    </ThemeProvider>
    
  );
}