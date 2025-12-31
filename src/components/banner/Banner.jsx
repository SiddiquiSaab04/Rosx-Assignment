import React from "react";
import BannerArrays from "../arrays/banners/BannerArrays";
export const Banner = () => {
  return (
    <>
      <div className="w-full bg-[#477de7] py-5">
        <ul className="flex gap-x-24 items-center justify-center">
          {BannerArrays.map((item, index) => (
            <li key={index} className="flex gap-x-5 items-center">
              <item.icon size={35} strokeWidth={2} className="text-white" />
              <h2 className="text-white font-bold text-sm uppercase">
                {item.title}
              </h2>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
