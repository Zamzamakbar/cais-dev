import { Routes, Route } from "react-router-dom";
import routes from "./routes/Routes";

// Import punya kamu
import List from "./pages/spk/layouts/list";
import useSpkData from "./pages/spk/hooks/SpkData";

export default function App() {
  const { data, statusList } = useSpkData();

  return (
    <Routes>
      {/* Route dari Zamzam */}
      {routes.map((route, i) => (
        <Route key={i} path={route.path} element={route.element}>
          {/* kalau ada children */}
          {route.children?.map((child, j) => (
            <Route key={j} path={child.path} element={child.element} />
          ))}
        </Route>
      ))}

      {/* Tambahan route punya kamu */}
      <Route
        // path="/spk"
        // element={<List statusList={statusList} data={data} />}
      />
    </Routes>
  );
}

