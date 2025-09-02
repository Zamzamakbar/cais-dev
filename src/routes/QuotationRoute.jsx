import AddQuotationPage from "../pages/quotation/layouts/Add";
import QuotationList from "../pages/quotation/layouts/list";


const QuotationRoutes = [
  {
    path: "/quotation",
    element: <QuotationList />,
  },
  {
    path: "/quotation/add",
    element: <AddQuotationPage />
  }

];

export default QuotationRoutes;
