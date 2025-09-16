import AddActivity from "../../pages/customeractivity/presentation/layouts/add";
import ListActivity from "../../pages/customeractivity/presentation/layouts/list";
import ActivityView from "../../pages/customeractivity/presentation/layouts/view";


const ActivityRoutes = [
  {
    path: "/Customer-Activity",
    element: <ListActivity/>,
  },
  {
    path: "/Customer-Activity/Add",
    element: <AddActivity/>,
  },
  {
  path: "/Customer-Activity/view/:nomor",
  element: <ActivityView/>,
}

];

export default ActivityRoutes;