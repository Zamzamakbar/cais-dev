import LeadsAdd from "../pages/leads/layouts/add";
import LeadsList from "../pages/leads/layouts/list";
import GroupsView from "../pages/leads/layouts/ViewGroups";
import LeadsView from "../pages/leads/layouts/ViewLeads";

const leadsRoutes = [
  {
    path: "/leads",
    element: <LeadsList/>,
  },
  {
    path: "/leads/add",
    element: <LeadsAdd/>,
  },
  {
    path: "/leads/view/:id",
    element: <LeadsView/>,
  },
  {
    path: "/leads/groupsview/:id",
    element: <GroupsView/>,
  },
];

export default leadsRoutes;