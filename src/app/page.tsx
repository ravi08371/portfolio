import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { LogoStrip } from "@/components/LogoStrip";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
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
      <Timeline />
      <Services />
      <Work />
      <Toolbox />
      <Contact />
    </>
  );
}
