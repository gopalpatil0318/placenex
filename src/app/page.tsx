import Hero from "@/components/landing/Hero";
import PainPoints from "@/components/landing/PainPoints";
import HowItWorks from "@/components/landing/HowItWorks";
import ValuePillars from "@/components/landing/ValuePillars";
import DayWithPlacenex from "@/components/landing/DayWithPlacenex";
import WhatItReplaces from "@/components/landing/WhatItReplaces";
import Comparison from "@/components/landing/Comparison";
import BuiltForIndia from "@/components/landing/BuiltForIndia";
import Security from "@/components/landing/Security";
import CtaSection from "@/components/landing/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <PainPoints />
      <HowItWorks />
      <ValuePillars />
      <DayWithPlacenex />
      <WhatItReplaces />
      <Comparison />
      <BuiltForIndia />
      <Security />
      <CtaSection />
    </>
  );
}
