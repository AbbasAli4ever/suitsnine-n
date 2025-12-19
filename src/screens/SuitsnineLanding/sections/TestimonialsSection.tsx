import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";
import Link from "next/link";


const faqItems = [
  {
    question: "What does Suitsnine do?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
    duration: "1200",
  },
  {
    question: "Which processors do you work with?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
      duration: "1500",
  },
  {
    question: "How long does it take?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
      duration: "1800",
  },
];

export const TestimonialsSection = ()  => {
  return (
    <section
      className="flex flex-col w-full items-start relative max-w-[1440px] mx-auto" 
      data-aos="fade-up"
      data-aos-duration="700"
    >
   

      <div className="relative w-full bg-[#f0f1ff]">
        <div className="flex justify-center py-0 sm:pb-[100px] sm:pt-[0px] px-4">
          <div className="w-full max-w-[1290px] grid grid-cols-1 lg:grid-cols-2 gap-12 py-10 sm:py-40">
            <div className="flex flex-col items-start gap-8 lg:gap-10">
            {/* Title with two-line styling */}
            <TextFade direction="up">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-none text-gray-900" data-aos="fade-right" data-aos-duration="1500">
                Frequently Asked
                <br />
                <span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#1447E6] to-[#4e42dd] bg-clip-text text-transparent" data-aos="fade-right" data-aos-duration="1500">Questions</span>
              </h2>
            </TextFade>

            {/* Orange Button */}
            <Link
              href="https://wa.me/447366162658"
              target="_blank"
              rel="noopener noreferrer"
            >
          <Button
          variant="orange"
          size="xl"
          icon="/buttonarrow.png"
          iconAlt="arrow"
          iconWidth={24}
          iconHeight={24}
          data-aos="fade-right" data-aos-duration="1500"
        >
          Let Us help You
        </Button>
        </Link>


        <div className="absolute -right-[140px] sm:right-auto top-[100px] sm:top-auto sm:relative w-[226px] h-[221px] ml-auto flex " data-aos="fade-up" data-aos-duration="1500">
          <div className="absolute left-0 sm:-left-5 w-7 sm:w-10 h-7 sm:h-10 bg-[#ee952d] rounded-[40px]" />

          <div className="absolute w-[70px] sm:w-[91.15%] top-3 h-[70px] sm:h-[209px] bg-[url(/bubble-purple-png.png)] bg-cover bg-[50%_50%]" />
        </div>
          </div>

           <div className="flex flex-col w-full max-w-[560px] items-start gap-3">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-none rounded-xl shadow-md overflow-hidden bg-white"
                  data-aos="fade-left" data-aos-duration={item.duration}
                >
                  {/* Accordion Trigger (Header) */}
                  <AccordionTrigger className="flex items-center justify-between p-6 hover:no-underline">
                    <span className="text-base font-semibold text-gray-900 text-left">
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  
                  {/* Accordion Content (Body) */}
                  <AccordionContent className="px-6 pb-6 pt-0">
                    <p className="text-sm font-normal text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          </div>
        </div>

      </div>
    </section>
  );
};
