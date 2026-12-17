import {
  BoxIcon,
  CalendarIcon,
  LayoutGridIcon,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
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
    icon: <PlugInIcon />,
    name: "Pricing",
    path: "/#pricing",
  },
];

export const othersItems: NavItem[] = [];
