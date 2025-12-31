import React from "react";
import banner from "../../assets/new-banner.jpg";
import { Navbar } from "../layout/Navbar";
import { CTA } from "../buttons/CTA";
import { MessageCircleCode, PhoneCallIcon } from "lucide-react";
export const HeroSection = () => {
  return (
    <>
      <div
        className="flex flex-col max-h-[600px] w-screen"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          height: "600px",
        }}
      >
        <Navbar />
        <div className=" mx-[26rem] flex flex-col gap-y-5 py-6">
          <div className="flex justify-start w-full mx-auto">
            <p className="text-white leading-loose">
              <span className="font-light xl:text-4xl">Open your eyes to</span>
              <br />
              <span className="font-light xl:text-7xl">Shangri La</span> <br />
              <span className="font-bold xl:text-7xl">The hidden World</span>
            </p>
          </div>
          <div className="flex items-center gap-x-2 mt-10">
            <CTA
              btnText="Call Now"
              icon={<PhoneCallIcon size={13} strokeWidth={2.5} />}
              className="bg-[#81d742] text-white text-sm font-semibold justify-center px-5 py-4 rounded-full w-40 flex items-center gap-x-1"
            />
            <CTA
              btnText="Get Quote"
              icon={<MessageCircleCode size={13} strokeWidth={2.5} />}
              className="bg-[#dd9933] text-white text-sm font-semibold justify-center px-5 py-4 rounded-full w-40 flex items-center gap-x-1"
            />
          </div>
        </div>
      </div>
    </>
  );
};
