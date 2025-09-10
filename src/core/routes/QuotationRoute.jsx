import QuotationAdd from "../../pages/quotation/presentation/layouts/Add";
import QuotationList from "../../pages/quotation/presentation/layouts/List";
import QuotationStep from "../../pages/quotation/presentation/layouts/Step";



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
  }

];

export default QuotationRoutes;
