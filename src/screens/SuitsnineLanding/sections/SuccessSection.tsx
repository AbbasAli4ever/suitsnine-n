import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
const caseStudies = [
  {
    bgColor: "bg-[#e6dceb]",
    title: "$550k Funding Hold Released",
    subtitle: "Half a Mil Back to our Client",
    emailType: "shopify-reserve",
  },
  {
    bgColor: "bg-[#fdc8dc]",
    title: "$900k Funding Hold Released",
    subtitle: "Funds Returned Back",
    emailType: "shopify-payout",
  },
  {
    bgColor: "bg-[#fdafcb]",
    title: "$900k Funding Hold Released",
    subtitle: "Funds Returned Back",
    emailType: "shopify-payout",
  },
  {
    bgColor: "bg-[#bfe0fc]",
    title: "$135,000 Stripe Hold Released",
    subtitle: "All Funds Returned",
    emailType: "paypal-reserve",
  },
];
export const SuccessSection = () => {
  return (
    <section className="flex flex-col w-full py-40 justify-center mx-auto  items-center relative">
      {/* Heading */}
      <h2
        style={{ fontFamily: '"Times New Roman", serif' }}
        className="text-center italic font-bold leading-[110%] tracking-[-1.12px] text-[40px] md:text-[50px] lg:text-[56px]"
      >
        Backed By a 90%
        <br />
        <span className="bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent">
          Success Rate
        </span>
      </h2>

      {/* Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Card 1 */}
        <div>
          <div className="bg-[#F0EBF6] rounded-xl pt-8 flex flex-col items-start">
            <img
              src="/shopify1.png"
              alt="Shopify Payment 1"
              className="rounded-lg ml-auto flex"
            />
          </div>

          <h3 className="mt-4 font-semibold text-sm md:text-base">
            $550k Funding Hold Released
          </h3>
          <p className="text-gray-600 text-xs md:text-sm">
            Half a Mill Back to our Client
          </p>
        </div>

        {/* Card 2 */}
        <div>
          <div className="bg-[#FCDDEB] rounded-xl pt-8 flex flex-col items-start">
            <img
              src="/shopify2.png"
              alt="Shopify Payment 2"
              className="rounded-lg ml-auto flex"
            />
          </div>

          <h3 className="mt-4 font-semibold text-sm md:text-base">
            $900k Funding Hold Released
          </h3>
          <p className="text-gray-600 text-xs md:text-sm">
            Funds Returned Back
          </p>
        </div>

        {/* Card 3 */}
        <div>
          <div className="bg-[#FCDDEB] rounded-xl pt-8 flex flex-col items-start">
            <img
              src="/sopify3.png"
              alt="Shopify Payment 3"
              className="rounded-lg ml-auto flex"
            />
          </div>

          <h3 className="mt-4 font-semibold text-sm md:text-base">
            $900k Funding Hold Released
          </h3>
          <p className="text-gray-600 text-xs md:text-sm">
            Funds Returned Back
          </p>
        </div>

        {/* Card 4 */}
        <div>
          <div className="bg-[#D5EAFE] rounded-xl pt-8 flex flex-col items-start">
            <img
              src="/shopify4.png"
              alt="Shopify Payment 4"
              className="rounded-lg ml-auto flex"
            />
          </div>

          <h3 className="mt-4 font-semibold text-sm md:text-base">
            $135,000 Stripe Hold Released
          </h3>
          <p className="text-gray-600 text-xs md:text-sm">All Funds Returned</p>
        </div>
      </div>
    </section>
  );
};
