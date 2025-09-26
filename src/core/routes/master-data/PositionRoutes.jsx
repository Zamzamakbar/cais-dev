import ListPosition from "../../../pages/master-data/position/presentation/layouts/List";
import PositionView from "../../../pages/master-data/position/presentation/layouts/View";


const PositionRoutes = [
  {
    path: "/master-data/position",
    element: <ListPosition/>,
  },
  {
    path: "/master-data/position/view/:id",
    element: <PositionView/>,
  },
 
 

];

export default PositionRoutes;