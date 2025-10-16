import { configureStore } from "@reduxjs/toolkit";
import leadsReducer from "@/pages/leads/store/leadsSlice"
import addLeadsReducer from "@/pages/leads/store/addLeadsSlice"
import leadsViewReducer from "@/pages/leads/store/leadsViewSlice"
import companyGroupReducer from "@/pages/leads/store/companyGroupSlice"
import addCompanyGroupReducer from "@/pages/leads/store/addCompanyGroupSlice"
import companyGroupViewReducer from "@/pages/leads/store/companyGroupViewSlice"

import menuReducer from "@/pages/apps-manager/menu-manager/store/menuSlice"

const store = configureStore({
  reducer: {
    // Leads Reducers
    leads: leadsReducer,
    addleads:addLeadsReducer,
    leadsview:leadsViewReducer,
    companyGroup: companyGroupReducer,
    addCompanyGroup: addCompanyGroupReducer,
    companyGroupView: companyGroupViewReducer,
    menu: menuReducer,
  },
});

export default store;