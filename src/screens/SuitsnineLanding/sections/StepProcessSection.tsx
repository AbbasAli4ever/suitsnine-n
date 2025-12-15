import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
const processSteps = [
  {
    title: "Intake & Authorization",
    description:
      "Complete our intake form and sign a Power of Attorney to allow our legal team to represent you effectively.",
  },
  {
    title: "Compliance First",
    description:
      "We ensure your account complies with platform guidelines by implementing proven, recommended practices. such as adding post purchase chargeback protection flows. putting together a risk assestment etc.",
  },
  {
    title: "Risk Assessment & Legal Notice",
    description:
      "Our team makes a thorough risk assessment, and our legal partner drafts and sends an official notice to open your case.",
  },
  {
    title: "Secondary Review",
    description:
      "We provide you with customized guidance to initiate a second review on your account and review your account, ensuring the best chance for resolution.",
  },
  {
    title: "Timeline & Updates",
    description:
      "First responses from platforms typically arrive within 14 days, detailing reinstatement, release, reserve changes, or the next steps, etc.",
  },
  {
    title: "Final Escalation",
    description:
      "If unresolved, we pursue further escalation using all available options to achieve the best possible outcome.",
  },
  {
    title: "More processors",
    description:
      "Since we would have got you compliant we can get you set up with some of our partnered processors to get you some other ones so you never go down",
  },
];
export const StepProcessSection = () => {
  return (
    <section className="flex flex-col w-full py-40 justify-center mx-auto  items-center relative">
      <div className="relative w-full">
        <div className="flex flex-col w-full max-w-[1140px] items-start gap-6 mx-auto h-[20%]  px-4">
          <div className="flex flex-col items-center gap-4 relative w-full">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-center">
              Our simple
              <span style={{ fontStyle: "italic", fontWeight: 700 }}>
                {" "}
                7 step process
              </span>
            </h2>
            <p className="relative w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-body-text text-lg text-center tracking-[0] leading-7">
              How Suitsnine Solutions Works
            </p>
          </div>
        </div>

        <div className="flex justify-center items-start gap-[50px] px-4 py-[5%]">
          <div className="inline-flex h-[210px] items-center relative">
            <div className="relative w-fit [font-family:'Open_Sans',Helvetica] font-normal text-headings text-[58.6px] text-center tracking-[-2.34px] leading-[normal] whitespace-nowrap">
              /
            </div>

            <div className="relative w-[72px] h-[45px] ">
              <div className="flex flex-col w-[72px] items-center gap-[21px] relative">
             
               
                    <div
                    
                      className={`self-stretch 
                     
                      font-normal text-headings text-[58.6px] tracking-[-2.34px] leading-[normal] relative [font-family:'Inter',Helvetica] text-center`}
                    >
                    01
                    </div>
                
              </div>
            </div>
          </div>

          <img
            className="relative w-[250px] h-[400px]"
            alt="Frame"
            src="/frame-2147224638.svg"
          />

          <div className="relative w-[550px]">
            <div className="flex flex-col w-[550px] items-start gap-[100px] relative">
              <div className="flex flex-col items-start gap-6 relative w-full">
                <h3 className="relative w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-headings text-4xl tracking-[-0.72px] leading-[39.6px]">
                  {processSteps[0].title}
                </h3>

                <p className="relative w-full [font-family:'Inter',Helvetica] font-normal text-body-text text-lg tracking-[0] leading-7">
                  {processSteps[0].description}
                </p>
              </div>

              {/* {processSteps.slice(1).map((step, index) => (
                <div
                  key={index}
                  className="flex flex-col w-[200px] items-start gap-[8.73px] relative opacity-0"
                >
                  <h4 className="relative w-full mt-[-0.36px] [font-family:'Inter',Helvetica] font-bold text-headings text-[13.1px] tracking-[-0.26px] leading-[14.4px]">
                    {step.title}
                  </h4>

                  <p className="relative w-full [font-family:'Inter',Helvetica] font-normal text-body-text text-[6.5px] tracking-[0] leading-[10.2px]">
                    {step.description}
                  </p>
                </div>
              ))} */}
            </div>
          </div>
        </div>

        <div className="flex justify-center px-4 ">
          <div className="w-full max-w-[1140px]">
            <div className="w-full h-2 bg-[#f0f2ff]" />
            <div className="w-[162px] h-2 bg-[linear-gradient(90deg,rgba(20,71,230,1)_0%,rgba(176,57,206,1)_100%)] -mt-2" />
          </div>
        </div>
      </div>
    </section>
  );
};
