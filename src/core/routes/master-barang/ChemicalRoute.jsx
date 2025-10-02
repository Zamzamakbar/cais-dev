import ListChemical from "../../../pages/master-barang/chemical/presentation/layouts/List";
import ChemicalView from "../../../pages/master-barang/chemical/presentation/layouts/View";



const ChemicialRoutes = [
  {
    path: "/master-barang/chemical",
    element: <ListChemical/>,
  },
  {
    path: "/master-barang/chemical/view/:id",
    element: <ChemicalView/>,
  },
 

];

export default ChemicialRoutes;