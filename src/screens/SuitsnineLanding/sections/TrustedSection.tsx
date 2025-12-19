'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TextFade } from '@/components/animation/TextFade';

// Placeholder data for the images.
// Replace these with your actual image paths and alt text.
// For Next.js, it's best to place images inside the `public` folder
// and reference them by their path starting from `/`.
const businessImages = [
  {
    id: 1,
    src: '/card-1.png',
    alt: 'Stripe Email card',
    // You must provide width and height for local images in Next.js Image component
    // These should reflect the actual aspect ratio of your images.
    width: 400,
    height: 450
  },
  {
    id: 2,
    src: '/card-2.png',
    alt: 'Internal Memo card',
    width: 400,
    height: 450
  },
  {
    id: 3,
    src: '/card-3.png',
    alt: 'Stripe Email card 2',
    width: 400,
    height: 450
  },
  {
    id: 4,
    src: '/card-4.png',
    alt: 'Checkout.com Email card',
    width: 400,
    height: 450
  },
  {
    id: 5,
    src: '/card-5.png',
    alt: 'Customer Reply Email card',
    width: 400,
    height: 450
  },
  {
    id: 6,
    src: '/card-6.png',
    alt: 'Checkout.com Email card 2',
    width: 400,
    height: 450
  },
  {
    id: 7,
    src: '/card-7.png',
    alt: 'Checkout.com Email card 2',
    width: 400,
    height: 450
  },
  {
    id: 8,
    src: '/card-8.png',
    alt: 'Checkout.com Email card 2',
    width: 400,
    height: 450
  },
  {
    id: 9,
    src: '/card-9.png',
    alt: 'Checkout.com Email card 2',
    width: 400,
    height: 450
  },
];

export  const TrustedSection = () => {
  const column1Ref = useRef<HTMLDivElement>(null);
  const column2Ref = useRef<HTMLDivElement>(null);
  const column3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Function to create infinite marquee animation
    const createMarquee = (element: HTMLElement, direction: 'up' | 'down') => {
      const content = element.querySelector('.marquee-content') as HTMLElement;
      if (!content) return;

      const contentHeight = content.offsetHeight / 2; // Divide by 2 because we duplicate content
      const yStart = direction === 'up' ? 0 : -contentHeight;
      const yEnd = direction === 'up' ? -contentHeight : 0;

      gsap.set(content, { y: yStart });

      gsap.to(content, {
        y: yEnd,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });
    };

    // Initialize animations for each column
    if (column1Ref.current) createMarquee(column1Ref.current, 'up');
    if (column2Ref.current) createMarquee(column2Ref.current, 'down');
    if (column3Ref.current) createMarquee(column3Ref.current, 'up');
  }, []);
  return (
    <section
      className="py-16 md:py-24 bg-white w-full"
      data-aos="fade-up"
      data-aos-duration="700"
      id='results'
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Text */}
        <div className="text-center mb-6 sm:mb-12" data-aos="fade-up" data-aos-duration="1500">
          <TextFade direction="up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-[30px] sm:leading-normal">
              Trusted by 300+<span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#683fd9] to-[#893ed4] bg-clip-text text-transparent"> Businesses</span>
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              Real Results. Real Relief.
            </p>
          </TextFade>
        </div>

        {/* Image Grid */}
        {/* 3 columns, each containing a pair of cards with infinite marquee animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-duration="1500">
          {/* Column 1 - Moving Up */}
          <div ref={column1Ref} className="overflow-hidden h-[700px] relative">
            <div className="marquee-content flex flex-col gap-4">
              {/* Original content */}
              {businessImages.slice(0, 3).map((image) => (
                <div
                  key={image.id}
                  className="flex justify-center items-center p-[5px] bg-gradient-to-r from-[#1f2c8e] to-[#0a0e2a] rounded-3xl"
                >
                  <div className="bg-white rounded-3xl w-full h-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="w-full h-auto object-contain rounded-[20px]"
                    />
                  </div>
                </div>
              ))}
              {/* Duplicate content for seamless loop */}
              {businessImages.slice(0, 3).map((image) => (
                <div
                  key={`dup-${image.id}`}
                  className="flex justify-center items-center p-[5px] bg-gradient-to-r from-[#1f2c8e] to-[#0a0e2a] rounded-3xl"
                >
                  <div className="bg-white rounded-3xl w-full h-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="w-full h-auto object-contain rounded-[20px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2 - Moving Down */}
          <div ref={column2Ref} className="hidden sm:block overflow-hidden h-[700px] relative">
            <div className="marquee-content flex flex-col gap-4">
              {/* Original content */}
              {businessImages.slice(3, 6).map((image) => (
                <div
                  key={image.id}
                  className="flex justify-center items-center p-[5px] bg-gradient-to-r from-[#1f2c8e] to-[#0a0e2a] rounded-3xl"
                >
                  <div className="bg-white rounded-3xl w-full h-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="w-full h-auto object-contain rounded-[20px]"
                    />
                  </div>
                </div>
              ))}
              {/* Duplicate content for seamless loop */}
              {businessImages.slice(3, 6).map((image) => (
                <div
                  key={`dup-${image.id}`}
                  className="flex justify-center items-center p-[5px] bg-gradient-to-r from-[#1f2c8e] to-[#0a0e2a] rounded-3xl"
                >
                  <div className="bg-white rounded-3xl w-full h-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="w-full h-auto object-contain rounded-[20px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3 - Moving Up */}
          <div ref={column3Ref} className="hidden sm:block overflow-hidden h-[700px] relative">
            <div className="marquee-content flex flex-col gap-4">
              {/* Original content */}
              {businessImages.slice(6, 9).map((image) => (
                <div
                  key={image.id}
                  className="flex justify-center items-center p-[5px] bg-gradient-to-r from-[#1f2c8e] to-[#0a0e2a] rounded-3xl"
                >
                  <div className="bg-white rounded-3xl w-full h-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="w-full h-auto object-contain rounded-[20px]"
                    />
                  </div>
                </div>
              ))}
              {/* Duplicate content for seamless loop */}
              {businessImages.slice(6, 9).map((image) => (
                <div
                  key={`dup-${image.id}`}
                  className="flex justify-center items-center p-[5px] bg-gradient-to-r from-[#1f2c8e] to-[#0a0e2a] rounded-3xl"
                >
                  <div className="bg-white rounded-3xl w-full h-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="w-full h-auto object-contain rounded-[20px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}