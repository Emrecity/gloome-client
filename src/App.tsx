import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Home from "./pages/guest/Home";
import Order from "./pages/dashboard/order/Order";
import { routes } from "./utils/routes";
import Login from "./pages/auth/Login";
import ResetPassword from "./pages/auth/ResetPassword";
import ForgetPassword from "./pages/auth/ForgetPassword";
import DynamicOrder from "./pages/dashboard/order/DynamicOrder";
import BranchSelect from "./pages/auth/BranchSelect";
import Employee from "./pages/dashboard/employee/Employee";
import Customer from "./pages/dashboard/customer/Customer";
import Branch from "./pages/dashboard/branch/Branch";
import Invoice from "./pages/dashboard/invoice/Invoice";
import Account from "./pages/dashboard/account/Account";
import Setting from "./pages/dashboard/setting/Setting";
import Report from "./pages/dashboard/report/Report";

const router = createBrowserRouter([
  {
    path: routes.home,
    element: <Home />,
    index: true,
  },
  {
    path: routes.auth,
    children: [
      { path: routes.login, element: <Login /> },
      { path: routes.branch, element: <BranchSelect /> },
      { path: routes.forget_password, element: <ForgetPassword /> },
      { path: routes.reset_password, element: <ResetPassword /> },
    ],
  },
  {
    path: routes.dashboard,
    element: <Dashboard />,
    children: [
      { path: routes.order, element: <Order /> },
      { path: routes.dynamic_order, element: <DynamicOrder /> },
      { path: routes.customer, element: <Customer /> },
      { path: routes.company_branch, element: <Branch /> },
      { path: routes.dynamic_customer },
      { path: routes.employee, element: <Employee /> },
      { path: routes.invoice, element: <Invoice /> },
      { path: routes.report, element: <Report /> },
      { path: routes.message },
      { path: routes.account, element: <Account /> },
      { path: routes.setting, element: <Setting /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
