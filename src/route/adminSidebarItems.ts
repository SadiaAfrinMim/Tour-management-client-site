
import AddDivision from "@/page/Admin/AddDivision";
import AddTour from "@/page/Admin/AddTour";
import AddTourType from "@/page/Admin/AddTourType";
import type { ISidebarItem } from "@/types";
// import Analytics from "@/page/Admin/Analytics";

import { lazy } from "react";

const Analytics = lazy(() => import("@/page/Admin/Analytics"));

export const adminSidebarItems: ISidebarItem[] = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Analytics",
        url: "/admin/analytics",
        component: Analytics,
      },
    ],
  },
  {
    title: "Tour Management",
    items: [
      {
        title: "Add Tour Type",
        url: "/admin/add-tour-type",
        component: AddTourType,
      },
      {
        title: "Add Tour",
        url: "/admin/add-tour",
        component: AddTour,
      },
      {
        title: "Add division",
        url: "/admin/add-division",
        component: AddDivision,
      },
    ],
  },
];