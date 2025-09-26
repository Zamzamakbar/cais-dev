import AddActivity from "../../pages/customer-activity/presentation/layouts/add";
import ListActivity from "../../pages/customer-activity/presentation/layouts/list";
import ActivityView from "../../pages/customer-activity/presentation/layouts/view";


const ActivityRoutes = [
  {
    path: "/customer-activity",
    element: <ListActivity/>,
  },
  {
    path: "/customer-activity/Add",
    element: <AddActivity/>,
  },
  {
  path: "/customer-activity/view/:nomor",
  element: <ActivityView/>,
}

];

export default ActivityRoutes;