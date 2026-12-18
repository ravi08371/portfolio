import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Principles } from "@/components/Principles";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Work />
      <About />
      <Services />
      <Experience />
      <Principles />
      <Skills />
      <Contact />
    </>
  );
}
