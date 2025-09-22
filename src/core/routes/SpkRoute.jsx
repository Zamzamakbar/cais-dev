import AddSpk from "../../pages/spk/presentation/layouts/AddSpk";
import SpkList from "../../pages/spk/presentation/layouts/list";
import ViewSpk from "../../pages/spk/presentation/layouts/ViewSpk";

const SpkRoutes = [
  {
    path: "/spk",
    element: <SpkList />,
  },
  {
    path: "/spk/add",
    element: <AddSpk />,
  },
  {
    // Gunakan param dinamis :noSpk
    path: "/spk/view/:noSpk",
    element: <ViewSpk />,
  },
];

export default SpkRoutes;
