import { role } from "@/constants/role";
import { adminSidebarItems } from "@/route/adminSidebarItems";
import { userSidebarItems } from "@/route/userSidebarItems";
import type { TRole } from "@/types";



export const getSidebarItems = (userRole: TRole) => {
  switch (userRole) {
    case role.superAdmin:
      return [...adminSidebarItems,...userSidebarItems];
    case role.admin:
      return [...adminSidebarItems];
    case role.user:
      return [...userSidebarItems];
    default:
      return [];
  }
};