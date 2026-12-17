import {
  BoxIcon,
  CalendarIcon,
  LayoutGridIcon,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PluginIcon,
} from "@/icons";
import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    icon: <LayoutGridIcon />,
    name: "Portal",
    path: "/#portal",
  },
  {
    icon: <ListIcon />,
    name: "Inbox",
    path: "/#inbox",
  },
  {
    icon: <CalendarIcon />,
    name: "Bookings",
    path: "/#bookings",
  },
  {
    icon: <PageIcon />,
    name: "Chat",
    path: "/#chat",
  },
  {
    icon: <PieChartIcon />,
    name: "Voices",
    path: "/#voices",
  },
  {
    icon: <BoxIcon />,
    name: "XL",
    path: "/#xl",
  },
  {
    icon: <PluginIcon />,
    name: "Pricing",
    path: "/#pricing",
  },
];

export const othersItems: NavItem[] = [];
export const supportItems: NavItem[] = [];
