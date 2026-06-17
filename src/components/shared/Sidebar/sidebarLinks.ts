import { LayoutDashboard, Users, Package } from "lucide-react";

export type SidebarLink = {
  label: string;
  path: string;
  icon: any;
};

export const sidebarLinks: SidebarLink[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Users",
    path: "/users",
    icon: Users,
  },
  {
    label: "Products",
    path: "/products",
    icon: Package,
  },
];
