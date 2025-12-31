import React from "react";
import menu from "../arrays/menus/Menu";
import { NavLink } from "react-router-dom";
import { Logo } from "../logo/Logo";
import { SearchIcon } from "lucide-react";
import { Topbar } from "./Topbar";
export const Navbar = () => {
  return (
    <nav className="w-full">
      <div className="flex flex-col bg-black/45 justify-center items-center ">
        <Topbar />
        <div className="flex justify-center gap-x-28 pt-5 w-full items-center ">
          <Logo />
          <ul className="flex gap-5 items-center">
            {menu.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `font-normal text-sm hover:border-b-2 hover:border-blue-500  transition-all pb-3 ${
                      isActive
                        ? "text-blue-500 border-b-2 border-blue-500"
                        : "text-white"
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              </li>
            ))}
            <div>
              <SearchIcon className="text-white" size={14} strokeWidth={2.5} />
            </div>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
