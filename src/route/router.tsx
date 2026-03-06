import App from "@/App";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import Login from "@/page/Login";
import Register from "@/page/Register";

import Verify from "@/page/Verify";
import { generateRoutes } from "@/utils/generateRoutes";

import { createBrowserRouter, Navigate } from "react-router";
import { adminSidebarItems } from "./adminSidebarItems";
import { userSidebarItems } from "./userSidebarItems";
import Unauthorized from "@/page/Unauthorized";
import { withAuth } from "@/utils/withAuth";
import type { TRole } from "@/types";
import { role } from "@/constants/role";
import HomePage from "@/page/HomePage";
import Tours from "@/page/Tours";
import TourDetails from "@/page/TourDetails";
import Booking from "@/page/Booking";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        index:true,
       Component: HomePage,
      },
    ],
  },

  {
    Component: withAuth(DashboardLayout, role.superAdmin as TRole),
    path: "/admin",
    children: [
      { index: true, element: <Navigate to="/admin/analytics" /> },
      ...generateRoutes(adminSidebarItems),
    ],
  },
 {
    Component: withAuth(DashboardLayout, role.user as TRole),
    path: "/user",
    children: [
      { index: true, element: <Navigate to="/user/bookings" /> },
      ...generateRoutes(userSidebarItems),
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
   {
    Component:Unauthorized
,
    path:"/unauthorized"
  },
  {
    Component:Tours,
    path:"/tours"
  },
  {
    Component:TourDetails,
    path:"/tours/:id"
  },
  
  {
    Component: withAuth(Booking),
    path:"/booking/:id"
  },

   {
    Component: Success,
    path: "/payment/success",
  },
  {
    Component: Fail,
    path: "/payment/fail",
  },
  
]);