import AddLeads from "@/pages/leads/presentation/layouts/Add";
import CompanyGroupView from "@/pages/leads/presentation/layouts/CompanyGroupView";
import ListLeads from "@/pages/leads/presentation/layouts/List";
import LeadsView from "@/pages/leads/presentation/layouts/View";

const LeadsRoutes = [
  {
    path: "/leads",
    element: <ListLeads/>,
  },
  {
    path: "/leads/add",
    element: <AddLeads/>,
  },
  {
    path: "/leads/view/:id",
    element: <LeadsView/>,
  },
  {
    path: "/leads/view-group/:id",
    element: <CompanyGroupView/>,
  },
  
];

export default LeadsRoutes;