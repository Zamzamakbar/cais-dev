import LeadsAdd from "../../pages/leads/presentation/layouts/add";
import LeadsList from "../../pages/leads/presentation/layouts/list";
import GroupsView from "../../pages/leads/presentation/layouts/ViewGroups";
import LeadsView from "../../pages/leads/presentation/layouts/ViewLeads";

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