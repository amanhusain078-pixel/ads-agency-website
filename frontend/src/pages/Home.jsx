import React from "react";
import Nav from "../components/sections/Nav";
import Hero from "../components/sections/Hero";
import LogoMarquee from "../components/sections/LogoMarquee";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import Results from "../components/sections/Results";
import Pricing from "../components/sections/Pricing";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";

export default function Home() {
  return (
    <div data-testid="home-page" className="bg-[#fbfbfb] text-black">
      <Nav />
      <Hero />
      <LogoMarquee />
      <Services />
      <Process />
      <Results />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
