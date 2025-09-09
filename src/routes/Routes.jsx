import leadsRoutes from "./LeadsRoute";
import QuotationRoutes from "./QuotationRoute";
import SpkRoutes from "./SpkRoute";

const routes = [
  ...SpkRoutes,
  ...QuotationRoutes,
  ...leadsRoutes,


];

export default routes;
