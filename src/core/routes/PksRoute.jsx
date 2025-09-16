import PksAdd from "../../pages/pks/presentation/layouts/Add";
import PksList from "../../pages/pks/presentation/layouts/List";
import PksView from "../../pages/pks/presentation/layouts/View";




const PksRoutes = [
  {
    path: "/pks",
    element: <PksList />,
  },
  {
    path: "/pks/add",
    element: <PksAdd />,
  },
  {
    path: "/pks/view/:id",
    element: <PksView />,
  },


];
export default PksRoutes;
