import {
  BrowserRouter as Router,
  Route,
  Routes,
  Outlet,
  Navigate,
} from "react-router-dom";
import "./App.css";
import Login from "./Components/auth/Login";
import { SidenavProvider } from "./context/SidenavContext";
import LoginSuccess from "./Components/auth/LoginSuccess";
import LoginOtp from "./Components/auth/LoginOtp";
import LoginForgot from "./Components/auth/LoginForgot";
import LoginReset from "./Components/auth/LoginReset";
import Dashboard from "./Components/Dashboard";
import SidenavBar from "./Components/Sidenavbar";
import ViewProject from "./Components/projects/ViewProject";
import Expense from "./Components/expense/Expense";
import ViewExpense from "./Components/expense/ViewExpense";
import ViewReveneue from "./Components/revenue/ViewRevenue";
import Revenue from "./Components/revenue/Revenue";
import EditRevenue from "./Components/revenue/EditRevenue";
import AddProject from "./Components/projects/AddProject";
import Project from "./Components/projects/Project";

let basename = "/";
if (process.env.NODE_ENV === "production") {
  basename = "/Sales_Expenses/subAdmin";
}

export function isLoggedIn(userType) {
  let session = getObject(userType) || {};
  console.log("session", session);
  session = Object.keys(session).length && JSON.parse(session);
  let accessToken = session?.data?.jwtToken || "";
  return accessToken;
}

export function getObject(key) {
  if (window && window.localStorage) {
    return window.localStorage.getItem(key);
  }
}

function PrivateRoute({ children }) {
  const isLogged = isLoggedIn("AdminData");
  console.log("PrivateRoute → isLogged:", isLogged);
  return isLogged ? children : <Navigate to="/" replace />;
}
 

function App() {
  return (
    <div className="App">
      <SidenavProvider>
        <Router basename={basename}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/loginSuccess" element={<LoginSuccess />} />
            <Route path="/loginotp" element={<LoginOtp />} />
            <Route path="/loginforgot" element={<LoginForgot />} />
            <Route path="/loginreset" element={<LoginReset />} />

            {/* Protected Routes */}
            <Route
              path=""
              element={
                <PrivateRoute>
                  <AuthContainer />
                </PrivateRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/viewProject" element={<ViewProject />} />
              <Route path="/project/addProject" element={<AddProject />} />
              <Route path="/expense/expenses-details" element={<ViewExpense />} />
              <Route path="/expense" element={<Expense />} />
              <Route path="/revenue/revenue-details" element={<ViewReveneue />} />
              <Route path="/revenue" element={<Revenue />} />
              <Route path="/revenue/revenue-edit" element={<EditRevenue />} />
              <Route path="/project" element={<Project />} />
              <Route path="/project/project-details" element={<ViewProject />} />
            </Route>
          </Routes>
        </Router>
      </SidenavProvider>
    </div>
  );
}


function AuthContainer() {
  return (
    <SidenavBar>
      <Outlet />
    </SidenavBar>
  );
}

export default App;