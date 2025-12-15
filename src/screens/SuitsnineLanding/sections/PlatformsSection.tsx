"use client";

import Image from "next/image";

export  const PlatformsSection = () => {
  const logos = [
    "/paypal.png",
    "/wise.png",
    "/shopify.png",
    "/payoneer.png",
    "/stripe.png",
    "/paypal.png",
    "/square.png",
    "/paypal.png",
    "/coinbase.png",
    "/revolut.png",
    "/airwallex.png",
    "/klarna.png",
    "/paypal.png",
    "/paypal.png",
    "/paypal.png",
    "/paypal.png",
    "/paypal.png",
    "/paypal.png",
  ];

  // Number of columns for the grid (should match your Tailwind classes)
  const columns = 6;

  return (
    <section className="w-full bg-white py-40">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Total Amount */}
        <h2 className="text-5xl md:text-7xl font-bold text-[#0B1437]">
          +$147M
        </h2>

        <p className="text-gray-600 mt-3">
          Funds recovered from the following list of platforms,<br />
          We work with
        </p>

        {/* Logo Grid */}
        <div className={`mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-${columns} `}>
          {logos.map((logo, index) => {
            const row = Math.floor(index / columns);
            const col = index % columns;
            const isWhite = (row + col) % 2 === 0; // Chessboard pattern
            return (
              <div
                key={index}
                className={`p-16 flex items-center justify-center ${
                  isWhite ? "bg-white" : "bg-[#F3F5FB]"
                }`}
              >
                <Image
                  src={logo}
                  alt="logo"
                  width={160}
                  height={36}
                  className="object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
