// components/RecoveryPartnerSection.js

// Assuming the 'Button' component from 'shadcn/ui' or a similar library is available
import { Button } from "@/components/ui/button";

// The original scrolling numbers were complex for a static display,
// so we'll use the static numbers visible in the image.
const HAPPY_CUSTOMERS = "141+";
const SUCCESS_RATE = "14%";
// Placeholder for the image source. Replace 'placeholder-image.jpg' with the actual path.
const IMAGE_SRC = "/subtract.png"; 

export const RecoveryPartnerSection = () => {
  return (
    // Outer section container
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Main Grid: 1 column on small screens, 2 columns on large screens (lg) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* --- LEFT COLUMN: Text and Stats --- */}
          <div className="flex flex-col gap-8 order-2 lg:order-1">
            
            {/* Heading */}
            <div className="mb-4">
              <h2 className="text-5xl md:text-6xl font-extrabold text-black leading-tight">
                We're Your
                <br />
                <span className="text-purple-700">Trusted Recovery</span>
                <br />
                Partner
              </h2>
            </div>
            
            {/* Body Paragraph */}
            <p className="text-gray-600 text-lg leading-relaxed">
              Recovering your hard-earned money shouldn&apos;t be a struggle.
              Whether it&apos;s Amazon, Stripe, PayPal, or other platforms, we
              specializ in getting your funds back quickly and efficiently.
              Our expert team fights disputes, chargebacks, and withheld
              payments so you don&apos;t have to.
            </p>

            {/* Stats Container (Flex for mobile, simple grid for desktop) */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 pt-4">
              
              {/* Stat 1: Happy Customers */}
              <div className="flex flex-col gap-2">
                <span className="text-6xl font-bold text-gray-900 tracking-tighter">
                  {HAPPY_CUSTOMERS}
                </span>
                <p className="text-xl font-medium text-gray-900">
                  Happy Customers
                </p>
                <p className="text-base text-gray-500">
                  In the first 30 days
                </p>
              </div>

              {/* Stat 2: Success Rate */}
              <div className="flex flex-col gap-2">
                <span className="text-6xl font-bold text-gray-900 tracking-tighter">
                  {SUCCESS_RATE}
                </span>
                <p className="text-xl font-medium text-gray-900">
                  Success rate
                </p>
                <p className="text-base text-gray-500">
                  In the first 30 days
                </p>
              </div>
            </div>

            {/* Button (Hidden on the text side in the image, but kept for logical flow if stats are separated) */}
            {/* The button in the image is actually attached to the image section, so we remove it here. */}
          </div>

          {/* --- RIGHT COLUMN: Image and Button --- */}
          {/* Order-1 on large screens moves this to the right. */}
          <div className="flex flex-col items-center justify-center order-1 lg:order-2">
            
            {/* Image Card Container */}
            <div className="relative w-full max-w-lg  rounded-lg overflow-hidden ">
              {/* Image with object-cover to maintain aspect ratio and fill the space */}
              <img
                // **IMPORTANT**: You need to update this src path to your actual image file.
                src={IMAGE_SRC} 
                alt="Trusted Recovery Partner talking to a customer"
                className="w-full h-full object-cover rounded-lg"
                // The image in the example is cropped/styled, so adding height limits
                style={{ minHeight: '400px', maxHeight: '550px' }} 
              />
              
              {/* Button Overlay (Positioned based on image) */}
              <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
                <Button 
                  className="inline-flex items-center justify-center h-14 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transition duration-200"
                  // Tailwind equivalent of the radial gradient used in the original code, simplified to a solid color for better consistency
                >
                  Let Us help You
                  {/* Arrow Icon */}
                  <svg className="ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </Button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};