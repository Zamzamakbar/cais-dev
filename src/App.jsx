import { Routes, Route } from "react-router-dom";
import routes from "./core/routes/Routes";

export default function App() {
  return (
    <Routes>
      {routes.map((route, i) => (
        <Route key={i} path={route.path} element={route.element}>
          {/* kalau ada children bisa diaktifkan lagi */}
          {/* {route.children?.map((child, j) => (
            <Route key={j} path={child.path} element={child.element} />
          ))} */}
        </Route>
      ))}
      {/* Fallback 404 */}
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
}
