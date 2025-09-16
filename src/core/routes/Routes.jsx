
import leadsRoutes from "./LeadsRoute";
import QuotationRoutes from "./QuotationRoute";
import SpkRoutes from "./SpkRoute";
import ActivityRoutes from "./CustomerActivityRoute";



const routes = [
  ...SpkRoutes,
  ...QuotationRoutes,
  ...leadsRoutes,
  ...ActivityRoutes,



];

export default routes;
