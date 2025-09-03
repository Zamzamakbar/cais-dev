import AddSpk from "../pages/spk/layouts/AddSpk";
import SpkList from "../pages/spk/layouts/list";
import ViewSpk from "../pages/spk/layouts/ViewSpk";



const SpkRoutes = [
  {
    path: "/spk",
    element: < SpkList/> ,
  },
  {
    path: "/spk/add",
    element: < AddSpk/> ,
  },
  {
    path: "/spk/view",
    element: < ViewSpk/> ,
  },
  
];

export default SpkRoutes;
