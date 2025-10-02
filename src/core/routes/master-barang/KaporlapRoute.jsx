import ListKaporlap from "../../../pages/master-barang/kaporlap/presentation/layouts/List";
import KaporlapView from "../../../pages/master-barang/kaporlap/presentation/layouts/View";


const KaporlapRoutes = [
  {
    path: "/master-barang/kaporlap",
    element: <ListKaporlap/>,
  },
  {
    path: "/master-barang/kaporlap/view/:id",
    element: <KaporlapView/>,
  },
 

];

export default KaporlapRoutes;