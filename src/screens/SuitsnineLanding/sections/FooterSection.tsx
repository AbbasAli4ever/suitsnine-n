import React from "react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { TextFade } from "@/components/animation/TextFade";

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
      className="relative w-full bg-transparent"
      
    >
      <div className="relative w-full bg-[#ffffff] pt-[147px] pb-[147px]">
        <div className="max-w-[1440px] mx-auto px-[150px]">
          <Card data-aos="fade-up"
      data-aos-duration="1500" className="relative -mt-[294px] mb-[147px] rounded-[15px] shadow-[0px_19px_41px_#66c4db1a,0px_75px_75px_#66c4db17,0px_169px_101px_#66c4db0d,0px_301px_120px_#66c4db03,0px_470px_131px_transparent] bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] border-0">
            <CardContent className="flex flex-col items-center gap-9 px-[150px] py-[50px]">
              <TextFade direction="up">
                <div className="flex flex-col items-center gap-[18px] w-full" data-aos="fade-up" data-aos-duration="1500">
                  <div className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[40.5px] leading-[40.5px]">
                    <span className="font-bold tracking-[-0.33px] leading-[44.6px]">
                      Have a project in mind?{" "}
                    </span>
                    <span style={{ fontFamily: '"Times New Roman", serif' }} className="[font-family:'Times_New_Roman-BoldItalicMT',Helvetica] font-bold italic text-[56px] tracking-[-0.63px] leading-[61.6px]">
                      Let&#39;s Talk
                    </span>
                  </div>
                  <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[16.5px] text-center tracking-[0] leading-[27px]">
                    We help vendors reduce losses, strengthen cash flow, and
                    protect revenue.
                  </p>
                </div>
              </TextFade>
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
            </CardContent>
          </Card>

          <div className="flex flex-col gap-[45px]">
            <div className="flex items-start gap-[434.25px]">
              <div className="flex items-center gap-[5.08px]">
                <img
                  className="w-full h-auto"
                  alt="Suitsnine"
                  src="/suitsLogo.png"
                  data-aos="fade-up"
      data-aos-duration="1500"
                />
              </div>

              <div className="flex items-start justify-around gap-36 flex-1">
                <div className="flex items-start justify-between flex-1">
                  <nav className="w-[149px]" data-aos="fade-up"
      data-aos-duration="1200">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl tracking-[0] leading-[27px] whitespace-nowrap mb-[31px]">
                        Useful Links
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-base tracking-[0.40px] leading-[46.5px]">
                        {usefulLinks.map((link, index) => (
                          <li key={index}>{link}</li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

                  <nav className="w-[149px]" data-aos="fade-up"
      data-aos-duration="1500">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl tracking-[0] leading-[27px] whitespace-nowrap mb-[31px]">
                        Help
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-base tracking-[0.40px] leading-[46.5px]">
                        {helpLinks.map((link, index) => (
                          <li key={index}>{link}</li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

                  <nav className="w-[83px]" data-aos="fade-up"
      data-aos-duration="1800">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl tracking-[0] leading-[27px] whitespace-nowrap mb-[31px]">
                        Social
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-base tracking-[0.40px] leading-[46.5px]">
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
              <Separator className="mb-[33px]" />
              <TextFade direction="up">
                <p className="[font-family:'Inter',Helvetica] font-normal text-[15px] leading-[15px]">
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
