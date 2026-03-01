import App from "@/App";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import Analytics from "@/page/Admin/Analytics";
import Login from "@/page/Login";
import Register from "@/page/Register";
import Booking from "@/page/User/Bookings";
import Verify from "@/page/Verify";
import { generateRoutes } from "@/utils/generateRoutes";

import { createBrowserRouter } from "react-router";
import { adminSidebarItems } from "./adminSidebarItems";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    // children: [
    //   {
    //     Component: About,
    //     path: "about",
    //   },
    // ],
  },

  {
    Component: DashboardLayout,
    path: "/admin",
    children: [...generateRoutes(adminSidebarItems) ],
  },
  {
    Component: App,
    path: "/user",
    children: [
      {
        Component: Booking,
        path: "bookings",
      },
    ],
  },
   {
    Component: Login,
    path: "/login",
  },
  {
    Component: Register,
    path: "/register",
  },
  {
    Component:Verify,
    path:"/verify"
  },
  
]);