import ListDevices from "../../../pages/master-barang/devices/presentation/layouts/List";
import DevicesView from "../../../pages/master-barang/devices/presentation/layouts/View";


const DevicesRoutes = [
  {
    path: "/master-barang/devices",
    element: <ListDevices/>,
  },
  {
    path: "/master-barang/devices/view/:id",
    element: <DevicesView/>,
  },
 

];

export default DevicesRoutes;