import PksRoutes from "./PksRoute";
import leadsRoutes from "./LeadsRoute";
import QuotationRoutes from "./QuotationRoute";
import SpkRoutes from "./SpkRoute";
import ActivityRoutes from "./CustomerActivityRoute";
import JenisPerusahaanRoutes from "./master-data/JenisPerusahaanRoutes";
import TimSalesRoutes from "./master-data/TimSalesRoutes";
import KebutuhanRoutes from "./master-data/KebutuhanRoutes";
import TrainingRoutes from "./master-data/TrainingRoutes";
import PositionRoutes from "./master-data/PositionRoutes";

const routes = [
  ...SpkRoutes,
  ...QuotationRoutes,
  ...PksRoutes,
  ...leadsRoutes,
  ...ActivityRoutes,
  
  //Master Data
  ...JenisPerusahaanRoutes,
  ...TimSalesRoutes,
  ...KebutuhanRoutes,
  ...TrainingRoutes,
  ...PositionRoutes

];

export default routes;
