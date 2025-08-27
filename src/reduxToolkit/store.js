import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../reduxToolkit/Slices/auth';
import { navbarSlice } from "./Slices/navbarSlice";
import expensesReducer from './Slices/expense';
import revenueReducer from './Slices/revenue'
import projectReducer from './Slices/project';
import dashboardReducer from "./Slices/dashboard";

const store = configureStore({
    reducer: {
      auth: authReducer,
      expenses: expensesReducer,
      revenue: revenueReducer,
      navbarData: navbarSlice.reducer,
      project: projectReducer,
      dashboard:dashboardReducer,
    }
})

export default store;