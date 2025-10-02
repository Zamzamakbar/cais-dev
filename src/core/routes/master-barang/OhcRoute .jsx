import ListOhc from "../../../pages/master-barang/ohc/presentation/layouts/List";
import OhcView from "../../../pages/master-barang/ohc/presentation/layouts/View";

const OhcRoutes = [
  {
    path: "/master-barang/ohc",
    element: <ListOhc/>,
  },
  {
    path: "/master-barang/ohc/view/:id",
    element: <OhcView/>,
  },
 

];

export default OhcRoutes;