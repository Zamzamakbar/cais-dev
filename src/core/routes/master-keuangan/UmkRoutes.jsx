import ListUmk from "../../../pages/master-keuangan/umk/presentation/layouts/List";
import UmkView from "../../../pages/master-keuangan/umk/presentation/layouts/View";


const UmkRoutes = [
  {
    path: "/master-keuangan/umk",
    element: <ListUmk/>,
  },
  {
    path: "/master-keuangan/umk/view/:id",
    element: <UmkView/>,
  },
 

];

export default UmkRoutes;