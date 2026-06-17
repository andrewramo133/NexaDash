import React from "react";
import { NavLink } from "react-router-dom";
import { sidebarLinks } from "./sidebarLinks";

function Sidebar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200 ${
      isActive
        ? "bg-indigo-600 text-white font-semibold shadow-sm"
        : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
    }`;

  return (
    <aside className="h-screen w-[250px] bg-white border-r border-gray-200 p-4">
      <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">
        NexaDash
      </h2>

      <nav className="flex flex-col gap-2">
        {sidebarLinks.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink key={link.label} to={link.path} className={linkClass}>
              <Icon size={18} />

              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
