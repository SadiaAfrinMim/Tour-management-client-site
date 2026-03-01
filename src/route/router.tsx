import App from "@/App";
import Login from "@/page/Login";
import Register from "@/page/Register";
import Verify from "@/page/Verify";

import { createBrowserRouter } from "react-router";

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