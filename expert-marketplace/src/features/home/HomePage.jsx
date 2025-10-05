import React from "react";
import HeroSection from "./HeroSection";
import ProblemSection from "./ProblemSection";
import SolutionSection from "./SolutionSection";
// import HowItWorks from "./HowItWorks";
// import CategoryGrid from "./CategoryGrid";
// import FeaturedExperts from "./FeaturedExperts";
// import Testimonials from "./Testimonials";
// import FinalCTA from "./FinalCTA";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      {/* <HowItWorks />
      <CategoryGrid />
      <FeaturedExperts />
      <Testimonials />
      <FinalCTA /> */}
    </>
  );
}

export default HomePage;
