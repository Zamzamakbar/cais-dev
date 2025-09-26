import PksRoutes from "./PksRoute";
import leadsRoutes from "./LeadsRoute";
import QuotationRoutes from "./QuotationRoute";
import SpkRoutes from "./SpkRoute";
import ActivityRoutes from "./CustomerActivityRoute";
import JenisPerusahaanRoutes from "./master-data/JenisPerusahaanRoutes";
import TimSalesRoutes from "./master-data/TimSalesRoutes";
import KebutuhanRoutes from "./master-data/KebutuhanRoutes";



const routes = [
  ...SpkRoutes,
  ...QuotationRoutes,
  ...PksRoutes,
  ...leadsRoutes,
  ...ActivityRoutes,
  
  //Master Data
  ...JenisPerusahaanRoutes,
  ...TimSalesRoutes,
  ...KebutuhanRoutes



];

export default routes;
