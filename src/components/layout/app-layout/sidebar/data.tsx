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
  { icon: <LayoutGridIcon />, key: "Portal", path: "/#portal" },
  { icon: <ListIcon />, key: "Inbox", path: "/#inbox" },
  { icon: <CalendarIcon />, key: "Bookings", path: "/#bookings" },
  { icon: <PageIcon />, key: "Chat", path: "/#chat" },
  { icon: <PieChartIcon />, key: "Voices", path: "/#voices" },
  { icon: <BoxIcon />, key: "XL", path: "/#xl" },
  { icon: <PluginIcon />, key: "Pricing", path: "/#pricing" },
];

export const othersItems: NavItem[] = [];

export const supportItems: NavItem[] = [];
