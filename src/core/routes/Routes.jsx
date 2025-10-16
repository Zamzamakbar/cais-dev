import PksRoutes from "./PksRoute";
import QuotationRoutes from "./QuotationRoute";
import SpkRoutes from "./SpkRoute";
import ActivityRoutes from "./CustomerActivityRoute";
import JenisPerusahaanRoutes from "./master-data/JenisPerusahaanRoutes";
import TimSalesRoutes from "./master-data/TimSalesRoutes";
import KebutuhanRoutes from "./master-data/KebutuhanRoutes";
import TrainingRoutes from "./master-data/TrainingRoutes";
import PositionRoutes from "./master-data/PositionRoutes";
import JenisBarangRoutes from "./master-barang/JenisBarangRoute";
import KaporlapRoutes from "./master-barang/KaporlapRoute";
import ChemicialRoutes from "./master-barang/ChemicalRoute";
import DevicesRoutes from "./master-barang/DevicesRoute";
import OhcRoutes from "./master-barang/OhcRoute ";
import ManagementFeeRoutes from "./master-keuangan/ManagementFeeRoutes";
import TopRoutes from "./master-keuangan/TopRoutes";
import UmpRoutes from "./master-keuangan/UmpRoutes";
import UmkRoutes from "./master-keuangan/UmkRoutes";
import SalaryRuleRoutes from "./master-keuangan/SalaryRuleRoutes";
import MenuManagerRoutes from "./apps-manager/MenuManagerRoutes";
import LeadsRoutes from "./leads/LeadsRoute";

const routes = [
  ...SpkRoutes,
  ...QuotationRoutes,
  ...PksRoutes,
  ...LeadsRoutes,
  ...ActivityRoutes,
  
  //Master Data
  ...JenisPerusahaanRoutes,
  ...TimSalesRoutes,
  ...KebutuhanRoutes,
  ...TrainingRoutes,
  ...PositionRoutes,

  //Master Barang
  ...JenisBarangRoutes,
  ...KaporlapRoutes,
  ...ChemicialRoutes,
  ...DevicesRoutes,
  ...OhcRoutes,
  
  //Master Keuangan
  ...ManagementFeeRoutes,
  ...TopRoutes,
  ...UmpRoutes,
  ...UmkRoutes,
  ...SalaryRuleRoutes,

  //Apps Manager
  ...MenuManagerRoutes,




  

];

export default routes;
