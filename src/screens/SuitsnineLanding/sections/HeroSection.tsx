"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export const HeroSection = () => {
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const frame1Ref  = useRef(null);
  const frame2Ref  = useRef(null);
  const frame3Ref  = useRef(null);

useEffect(() => {
  let ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(headingRef.current, {
      y: -60,
      opacity: 0,
      duration: 1,
    })
      .from(
        subtextRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 1,
        },
        "-=0.6"
      )
      .from(
        frame1Ref.current,
        {
          y: 120,
          x: -80,
          opacity: 0,
          duration: 1.2,
        },
        "-=0.5"
      )
      .from(
        frame2Ref.current,
        {
          y: 140,
          opacity: 0,
          duration: 1.2,
        },
        "-=0.9"
      )
      .from(
        frame3Ref.current,
        {
          y: 120,
          x: 80,
          opacity: 0,
          duration: 1.2,
        },
        "-=0.9"
      );
  });

  return () => ctx.revert(); 
}, []);

  return (
    <section className="w-full bg-[url('/dots-bg.png')]  bg-center bg-no-repeat py-16 px-4 md:px-10 lg:px-20 relative overflow-hidden">

      {/* Floating badges */}
      <img
        src="/wise-badge.png"
        className="hidden md:block absolute left-10 top-32 w-28 rotate-[-20deg]"
      />
      <img
        src="/stripe-badge.png"
        className="hidden md:block absolute right-10 top-24 w-28 rotate-[20deg]"
      />

      {/* Tag */}
      <div className="flex justify-center">
        <span className="px-4 py-2 rounded-full bg-[#E7EAFE] text-[#4A4F7C] text-sm font-medium">
          Let Us Help You
        </span>
      </div>

      {/* Heading */}
      <h1
        ref={headingRef}
        className="text-center mt-6 text-4xl md:text-[72px] font-bold text-[#0D0D0D] leading-tight"
      >
        Release your <br />
        <span
  className="italic  text-[72px] leading-[80px] font-['Libre_Caslon_Text'] text-[#0B1F8F]"
>
  funds {" "}
</span>
Fast

      </h1>

      {/* Subtext */}
      <p
        ref={subtextRef}
        className="mt-4 text-center text-[#4B4B4B] text-base md:text-[18px] max-w-xl mx-auto"
      >
        Money stuck with a payment processor? <br />
        We get it back, guaranteed, or you pay nothing
      </p>

      {/* Stats + Button */}
      <div className="flex justify-center items-center gap-12 mt-8">
        <div className="flex text-center items-center gap-2">
          <Image
            src="/poepleimg.png"
            alt=""
            width={80}
            height={80}
            className="object-contain"
          />
          <div>
            <h3 className="text-2xl font-medium tracking-[6px]">141+</h3>
            <p className="text-gray-600 text-[10px]">Happy Customers</p>
          </div>
        </div>

        <button className="bg-[#F7A530] hover:bg-[#e7991c] transition text-white font-semibold px-8 py-4 rounded-full text-lg shadow-md">
          Let Us help You
        </button>

        <div className="flex text-center items-center gap-2">
          <Image
            src="/icons1.png"
            alt=""
            width={50}
            height={50}
            className="object-contain"
          />
          <div>
            <h3 className="text-2xl font-medium tracking-[6px] ">14%</h3>
            <p className="text-gray-600 text-[10px]">Success rate</p>
          </div>
        </div>
      </div>

      {/* Bottom frames */}
      <div className="flex justify-between items-center mt-16 relative w-full">
        <div ref={frame1Ref} className="w-1/3 flex justify-start">
          <Image
            src="/frame1.png"
            alt="frame1"
            width={450}
            height={300}
            className="object-contain"
          />
        </div>

        <div ref={frame2Ref} className="w-1/3 flex justify-center">
          <Image
            src="/frame2.png"
            alt="frame2"
            width={450}
            height={300}
            className="object-contain"
          />
        </div>

        <div ref={frame3Ref} className="w-1/3 flex justify-end">
          <Image
            src="/frame3.png"
            alt="frame3"
            width={450}
            height={300}
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};
