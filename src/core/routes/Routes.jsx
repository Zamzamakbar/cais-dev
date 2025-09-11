
import leadsRoutes from "./LeadsRoute";
import QuotationRoutes from "./QuotationRoute";
import SpkRoutes from "./SpkRoute";
import ActivityRoutes from "./CustomerActivityRoute";
import QuotationRoutes from "./QuotationRoute"


const routes = [
  ...SpkRoutes,
  ...QuotationRoutes,
  ...leadsRoutes,
  ...ActivityRoutes,


];

export default routes;
