import ListKebutuhan from "../../../pages/master-data/kebutuhan/presentation/layouts/List";
import KebutuhanView from "../../../pages/master-data/kebutuhan/presentation/layouts/View";

const KebutuhanRoutes = [
  {
    path: "/master-data/kebutuhan",
    element: <ListKebutuhan/>,
  },
  {
    path: "/master-data/kebutuhan/view/:id",
    element: <KebutuhanView/>,
  },
 

];

export default KebutuhanRoutes;