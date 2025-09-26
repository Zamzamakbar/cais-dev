import QuotationAdd from "../../pages/quotation/presentation/layouts/Add";
import QuotationList from "../../pages/quotation/presentation/layouts/List";
import QuotationStep from "../../pages/quotation/presentation/layouts/Step";
import QuotationView from "../../pages/quotation/presentation/layouts/View";



const QuotationRoutes = [
  {
    path: "/quotation",
    element: <QuotationList />,
  },
  {
    path: "/quotation/add",
    element: <QuotationAdd />
  },{
    path: "/quotation/step",
    element: <QuotationStep />
  },
  {
    path: "/quotation/view/:id",
    element: <QuotationView />
  }

];

export default QuotationRoutes;
