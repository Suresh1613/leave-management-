import type { ReactNode } from "react";

/** Shared navigation metadata for leave-management navigation components. */
export type NavItem = {
  id: string;
  label: string;
  icon: ReactNode;
  children?: readonly NavItem[];
};
