import App from "@/App";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import Login from "@/page/Login";
import Register from "@/page/Register";

import Verify from "@/page/Verify";
import { generateRoutes } from "@/utils/generateRoutes";

import { createBrowserRouter } from "react-router";
import { adminSidebarItems } from "./adminSidebarItems";
import { userSidebarItems } from "./userSidebarItems";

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
    children: [...generateRoutes(userSidebarItems)],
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