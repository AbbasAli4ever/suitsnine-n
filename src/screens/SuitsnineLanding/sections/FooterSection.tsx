import React from "react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { TextFade } from "@/components/animation/TextFade";
import Link from "next/link";

const usefulLinks = ["Home", "Pricing", "About", "Blog", "Conatct", "Login"];
const helpLinks = [
  "Contact us",
  "Our Policies",
  "Account",
  "Terms & Condition",
];
const socialLinks = ["Facebook", "Instagram", "Twitter", "LinkedIn"];

export const FooterSection = () => {
  return (
    <footer
      className="relative w-full bg-transparent mx-auto"
      
    >
      <div className="relative w-full  bg-[#ffffff] pt-12 sm:pt-20 md:pt-28 lg:pt-32 xl:pt-[147px] pb-12 sm:pb-20 md:pb-28 lg:pb-32 xl:pb-[147px]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[150px]">
          <Card data-aos="fade-up"
      data-aos-duration="1500" className="relative mt-10 sm:-mt-40 md:-mt-56 lg:-mt-64 xl:-mt-[294px] mx-auto w-full max-w-[1000px] mb-12 sm:mb-20 md:mb-28 lg:mb-32 xl:mb-[87px] rounded-[15px] shadow-[0px_19px_41px_#66c4db1a,0px_75px_75px_#66c4db17,0px_169px_101px_#66c4db0d,0px_301px_120px_#66c4db03,0px_470px_131px_transparent] bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] border-0">
            <CardContent className="flex flex-col items-center gap-6 sm:gap-7 md:gap-8 lg:gap-9 xl:gap-9 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[70px] py-8 sm:py-10 md:py-12 lg:py-14 xl:py-[50px]">
              <TextFade direction="up">
                <div className="flex flex-col items-center gap-3 sm:gap-4 md:gap-[18px] w-full" data-aos="fade-up" data-aos-duration="1500">
                  <div className="flex flex-col sm:flex-row items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-center sm:text-left">
                    <span className="font-bold text-2xl sm:text-3xl md:text-[32px] lg:text-[36px] xl:text-[40.5px] tracking-[-0.33px] leading-tight sm:leading-[44.6px]">
                      Have a project in mind?{" "}
                    </span>
                    <span style={{ fontFamily: '"Times New Roman", serif' }} className="[font-family:'Times_New_Roman-BoldItalicMT',Helvetica] font-bold italic text-3xl sm:text-4xl md:text-[44px] lg:text-[50px] xl:text-[56px] tracking-[-0.63px] leading-tight sm:leading-[61.6px]">
                      Let&#39;s Talk
                    </span>
                  </div>
                  <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base md:text-[16.5px] text-center tracking-[0] leading-6 sm:leading-7 md:leading-[27px]">
                    We help vendors reduce losses, strengthen cash flow, and
                    protect revenue.
                  </p>
                </div>
              </TextFade>
              <Link
                            href="https://wa.me/447366162658"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                <Button
                       variant="orange"
                       size="lg"
                       icon="/buttonarrow.png"
                       iconAlt="arrow"
                       iconWidth={24}
                       iconHeight={24}
                       className="border border-white"
                       data-aos="fade-up" data-aos-duration="1500"
                     >
                       Book a Consultation
                     </Button>
                     </Link>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-8 sm:gap-10 md:gap-12 xl:gap-[45px]">
            <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-10 md:gap-16 lg:gap-20 xl:gap-[434.25px]">
              <div className="flex items-center gap-[5.08px] w-full lg:w-auto justify-start lg:justify-start">
                <img
                  className="w-48 sm:w-40 md:w-48 lg:w-72 h-auto"
                  alt="Suitsnine"
                  src="/logo.svg"
                  data-aos="fade-up"
      data-aos-duration="1500"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start justify-center sm:justify-around gap-8 sm:gap-12 md:gap-20 lg:gap-28 xl:gap-36 flex-1 w-full">
                <div className="flex flex-col sm:flex-row items-start justify-between sm:justify-start gap-8 sm:gap-12 md:gap-16 lg:gap-20 flex-1 w-full sm:w-auto">
                  <nav className="w-full sm:w-[149px]" data-aos="fade-up"
      data-aos-duration="1200">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Useful Links
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {usefulLinks.map((link, index) => (
                          <li key={index}>{link}</li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

                  <nav className="w-full sm:w-[149px]" data-aos="fade-up"
      data-aos-duration="1500">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Help
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {helpLinks.map((link, index) => (
                          <li key={index}>{link}</li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

                  <nav className="w-full sm:w-[83px]" data-aos="fade-up"
      data-aos-duration="1800">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Social
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {socialLinks.map((link, index) => (
                          <li key={index}>{link}</li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>
                </div>
              </div>
            </div>

            <div className="relative">
              <Separator className="mb-6 sm:mb-8 md:mb-[33px]" />
              <TextFade direction="up">
                <p className="[font-family:'Inter',Helvetica] font-normal text-xs sm:text-sm md:text-[15px] leading-tight sm:leading-[15px] text-center lg:text-left">
                  <span className="text-[#00021d] tracking-[0] leading-[22.5px]">
                    © 2
                  </span>
                  <span className="text-[#00021d] tracking-[0] leading-[0.1px]">
                    023 Suitsnine All rights reserved
                  </span>
                </p>
              </TextFade>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
