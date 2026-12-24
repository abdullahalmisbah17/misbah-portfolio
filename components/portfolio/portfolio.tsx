"use client";

import Hero from "./hero";
import About from "./about";
import Skills from "./skills";
import Projects from "./projects";
import Services from "./services";
import Contact from "./contact";
import TechnologyMarquee from "./technology-marquee";

export default function Portfolio() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#071A17] text-[#ECFDF5]">
      <Hero />
      <TechnologyMarquee />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
    </main>
  );
}
