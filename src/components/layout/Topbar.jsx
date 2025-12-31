import React from "react";
import topbarCTA from "../arrays/topbarMenus/TopbarCTA";
import topSocialIcons from "../arrays/topbarMenus/TopSocialIcons";
export const Topbar = () => {
  return (
    <div className="flex justify-between gap-x-96 items-center pt-2 w-auto text-white font-light text-sm">
      <div>
        <ul className="flex gap-x-10 items-center">
          {topbarCTA.map((item, index) => (
            <li key={index}>
              <a href={item.path} className="flex gap-x-2">
                <item.icon />
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ul className="flex gap-x-5 items-center">
          {topSocialIcons.map((item, index) => (
            <li key={index}>
              <a href={item.icon} className="flex gap-x-2 items-center">
                <item.icon size={14} strokeWidth={2.5} />
                {item.text && <span className="!text-sm">{item.text}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
