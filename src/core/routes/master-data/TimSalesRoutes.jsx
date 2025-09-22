import ListTimSales from "../../../pages/master-data/tim-sales/presentation/layouts/List";
import TimSalesView from "../../../pages/master-data/tim-sales/presentation/layouts/View";

const TimSalesRoutes = [
  {
    path: "/master-data/tim-sales",
    element: <ListTimSales/>,
  },
  {
    path: "/master-data/tim-sales/view/:id",
    element: <TimSalesView/>,
  }
 

];

export default TimSalesRoutes;