"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const AboutUsSection = () => {
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const paragraphs = [
      { ref: p1Ref, text: "At Suitsnine, we specialize in recovering, held, frozen, or delayed funds from major processors such as PayPal, Stripe, Checkout.com, Wise, Revolut, QuickBooks, Shopify, Airwallex, Mercury, Amazon, and more." },
      { ref: p2Ref, text: "Your Reliable Partner in Payment Recovery & Risk Management" },
      { ref: p3Ref, text: "We unite legal, payment, and risk experts with leading platform partners to help businesses recover funds, resolve account issues, and secure reliable processing, delivering fast, effective solutions that keep operations running smoothly." },
    ];

    let allWords: HTMLElement[] = [];

    paragraphs.forEach(({ ref, text }) => {
      if (!ref.current) return;

      const words = text.split(" ");
      ref.current.innerHTML = words
        .map((w) => `<span class="word" style="color:#40527b">${w}</span>`)
        .join(" ");

      // FIX: Convert NodeListOf<Element> → HTMLElement[]
      const wordNodes = Array.from(
        ref.current.querySelectorAll(".word")
      ) as HTMLElement[];

      allWords.push(...wordNodes);
    });

    // PIN SECTION IN MIDDLE OF SCREEN
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "center center", // ✨ Pin in center of screen
        end: "+=2000",
        pin: true,
        scrub: true,
      },
    });

    tl.to(allWords, {
      color: "#ffffff",
      duration: 1,
      stagger: 0.15,
      ease: "none",
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex items-center justify-center py-10"
    >
      <div className="w-full bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)]">
        <div className="flex justify-center py-[150px] px-4">
          <div className="w-full max-w-[1140px] flex flex-col gap-6">

            <h2 className="text-center text-[54px] font-bold text-white">
              About Us
            </h2>

            <p ref={p1Ref} className="text-[28px] leading-[39px] text-[#40527b]"></p>
            <p ref={p2Ref} className="text-[28px] leading-[39px] text-[#40527b]"></p>

            <p className="text-[28px] leading-[39px] text-[#40527b]">
              <span ref={p3Ref}></span>
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};
