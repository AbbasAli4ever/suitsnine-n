import React from "react";
import { Button } from "../../components/ui/button";
import { AboutUsSection } from "./sections/AboutUsSection";

import { FooterSection } from "./sections/FooterSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

import { SuccessSection } from "./sections/SuccessSection";

import { WhyPaymentSection } from "./sections/WhyPaymentSection";
import AssessmentSection from "./sections/AssessmentSection";
import { RecoveryPartnerSection } from "./sections/RecoveryPartnerSection";
import { StepProcessSection } from "./sections/StepProcessSection";

import { HeroSection } from "./sections/HeroSection";
import { PlatformsSection } from "./sections/PlatformsSection";
import { TrustedSection } from "./sections/TrustedSection";

const navigationItems = [
  { label: "Home" },
  { label: "Our Results" },
  { label: "About Us" },
  { label: "Contact Us" },
];

const scrollingNumbers = ["1", "2", "3", "4", "56", "7", "8", "9"];

export const SuitsnineLanding = (): JSX.Element => {
  return (
    <div className="bg-[#f0f3ff] overflow-hidden w-full max-w-[1440px] justify-center mx-auto relative">
      <nav className="justify-center mx-auto my-6 top-8 left-[calc(50.00%_-_574px)] w-[1148px] h-[66px] bg-[#ffffffb2] rounded-[5555px] overflow-hidden border-b [border-bottom-style:solid] border-[#0000000d] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
        <div className="inline-flex items-center gap-[3.2px] absolute top-[calc(50.00%_-_16px)] left-[50px]">
          <img
            className="relative w-full h-[31.53px]"
            alt="Suitsnine"
            src="/suitsLogo.png"
          />
        </div>

        <div className="inline-flex items-center justify-center absolute top-[calc(50.00%_-_8px)] left-[calc(50.00%_-_192px)]">
          {navigationItems.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-start gap-1.5 px-4 py-0 relative flex-[0_0_auto]"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-headings text-sm text-center tracking-[0] leading-[normal]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
<div className="inline-flex items-center justify-center gap-2 px-4 py-2 absolute right-1">
<button className="relative p-[2px] rounded-[99px] 
  bg-[linear-gradient(90deg,#1F2C8F,#EE952D)]">
  
  <span className="
    block rounded-[99px] bg-white 
    px-4 py-2.5
    text-black font-semibold text-base font-inter
  ">
    Let Us Help You
  </span>

</button>


</div>

      
      </nav>

      <HeroSection />
      <PlatformsSection />
      <SuccessSection />
      <WhyPaymentSection />
      <AboutUsSection />
      <AssessmentSection />
      <RecoveryPartnerSection />
      <StepProcessSection />
      <TrustedSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  );
};
