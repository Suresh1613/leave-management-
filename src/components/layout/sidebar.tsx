import { useState } from "react";
import {
  ChevronDownIcon,
  ChevronRightIcon,
} from "./icons";
import { navItems as NAV_ITEMS, type NavItem } from "./navItems";
import "./Sidebar.css";

interface SidebarProps {
  activeId: string;
  onSelect: (id: string) => void;
  collapsed?: boolean;
}

const Sidebar = ({ activeId, onSelect, collapsed = false }: SidebarProps) => {
  const activeParent = NAV_ITEMS.find((item) =>
    item.children?.some((child) => child.id === activeId)
  );

  const [openGroup, setOpenGroup] = useState<string | null>(
    activeParent ? activeParent.id : "leave-management"
  );

  const toggleGroup = (item: NavItem) => {
    if (!item.children) {
      onSelect(item.id);
      return;
    }
    setOpenGroup((current) => (current === item.id ? null : item.id));
    if (!item.children.some((child) => child.id === activeId)) {
      onSelect(item.children[0].id);
    }
  };

  return (
    <nav className={`app-sidebar glass-panel${collapsed ? " is-collapsed" : ""}`} aria-label="Primary">
      <ul className="sidebar-list">
        {NAV_ITEMS.map((item) => {
          const isGroup = Boolean(item.children);
          const isOpen = isGroup && openGroup === item.id;
          const isParentActive = isGroup && item.children!.some((child) => child.id === activeId);
          const isActive = !isGroup && activeId === item.id;

          return (
            <li key={item.id} className="sidebar-item">
              <button
                type="button"
                className={`sidebar-link${isActive || isParentActive ? " is-active" : ""}`}
                onClick={() => toggleGroup(item)}
                aria-expanded={isGroup ? isOpen : undefined}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
                <span className="sidebar-chevron">
                  {isGroup ? (isOpen ? <ChevronDownIcon /> : <ChevronRightIcon />) : <ChevronRightIcon />}
                </span>
              </button>

              {isGroup && (
                <ul className={`sidebar-sublist${isOpen ? " is-open" : ""}`}>
                  {item.children!.map((child) => (
                    <li key={child.id}>
                      <button
                        type="button"
                        className={`sidebar-sublink${activeId === child.id ? " is-active" : ""}`}
                        onClick={() => onSelect(child.id)}
                      >
                        {child.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Sidebar;
