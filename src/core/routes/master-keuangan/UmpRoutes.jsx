import ListUmp from "../../../pages/master-keuangan/ump/presentation/layouts/List";
import UmpView from "../../../pages/master-keuangan/ump/presentation/layouts/View";

const UmpRoutes = [
  {
    path: "/master-keuangan/ump",
    element: <ListUmp/>,
  },
  {
    path: "/master-keuangan/ump/view/:id",
    element: <UmpView/>,
  },
 

];

export default UmpRoutes;