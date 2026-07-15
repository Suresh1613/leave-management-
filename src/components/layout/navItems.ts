import { createElement, type ReactNode } from "react";
import { AssetsIcon, CalendarIcon, HelpDeskIcon, SeparationIcon } from "./icons";

/** Shared navigation metadata for leave-management navigation components. */
export type NavItem = {
  id: string;
  label: string;
  icon: ReactNode;
  children?: readonly NavItem[];
};

const icon = (Icon: typeof CalendarIcon) => createElement(Icon);

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: "leave-management",
    label: "Leave Management",
    icon: icon(CalendarIcon),
    children: [
      { id: "apply-leave", label: "Apply Leave", icon: icon(CalendarIcon) },
      { id: "leave-balance", label: "Leave Balance", icon: icon(AssetsIcon) },
      { id: "leave-history", label: "Leave History", icon: icon(HelpDeskIcon) },
      { id: "leave-cancellation", label: "Leave Cancellation", icon: icon(SeparationIcon) },
    ],
  },
];

export const navItems = NAV_ITEMS;

export default NAV_ITEMS;
