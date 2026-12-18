import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { LaptopLid } from "@/components/LaptopLid";
import { LogoStrip } from "@/components/LogoStrip";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Terminal } from "@/components/Terminal";
import { Timeline } from "@/components/Timeline";
import { Toolbox } from "@/components/Toolbox";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <About />
      <Stats />
      <LaptopLid />
      <Timeline />
      <Services />
      <Work />
      <Toolbox />
      <Terminal />
      <Contact />
    </>
  );
}
