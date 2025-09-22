import { Routes, Route } from "react-router-dom";
import routes from "./core/routes/Routes";
import Sidebar from "./core/components/sidebar/Sidebar";

import { ThemeProvider } from "./shared/presentation/styles/ThemeProvider";
import Title from "./core/components/header/Title";

export default function App() {
  return (
    
    <>
    <ThemeProvider>
      
      <div className="flex h-screen bg-accent dark:bg-accent-dark ">
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto">
          <Title />
          <Routes>
            {routes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
          </Routes>
        </main>
      </div>
    </ThemeProvider>
    </>
    
  );
}