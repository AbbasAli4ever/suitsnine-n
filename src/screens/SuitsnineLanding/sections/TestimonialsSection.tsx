import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";


const faqItems = [
  {
    question: "What does Suitsnine do?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
  },
  {
    question: "Which processors do you work with?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
  },
  {
    question: "How long does it take?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
  },
];

export const TestimonialsSection = ()  => {
  return (
    <section className="flex flex-col w-full items-start relative">
   

      <div className="relative w-full bg-[#f0f1ff]">
        <div className="flex justify-center py-[150px] px-4">
          <div className="w-full max-w-[1290px] grid grid-cols-1 lg:grid-cols-2 gap-12 py-40">
            <div className="flex flex-col items-start gap-8 lg:gap-10">
            {/* Title with two-line styling */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-none text-gray-900">
              Frequently Asked
              <br />
              <span className="text-indigo-600">Questions</span>
            </h2>

            {/* Orange Button */}
            <Button
              className="flex w-fit h-[60px] px-8 py-4 rounded-[99px] shadow-lg
                       bg-gradient-to-r from-amber-500 to-orange-400
                       text-white text-base font-semibold whitespace-nowrap
                       hover:from-amber-600 hover:to-orange-500 transition-colors"
            >
              Let Us help You
              {/* This is a placeholder for your arrow icon */}
              <svg 
                className="ml-2 w-5 h-5" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M14 5L21 12M21 12L14 19M21 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Button>

        <div className="relative  w-[226px] h-[221px] ml-auto flex ">
          <div className="absolute w-10 h-10 bg-[#ee952d] rounded-[40px]" />

          <div className="absolute w-[91.15%] top-3  h-[209px] bg-[url(/bubble-purple-png.png)] bg-cover bg-[50%_50%]" />
        </div>
          </div>

           <div className="flex flex-col w-full max-w-[560px] items-start gap-3">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-none rounded-xl shadow-md overflow-hidden bg-white"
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
