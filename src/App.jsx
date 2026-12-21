import { useTimecode } from "./hooks/useTimecode";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { GrainOverlay } from "./components/GrainOverlay";
import { PixelTrail } from "./components/PixelTrail";
import { IntroBoot } from "./components/IntroBoot";
import { SignalTerrain } from "./components/SignalTerrain";
import { TechLogos } from "./components/TechLogos";
import { AngkorBackdrop } from "./components/AngkorBackdrop";
import { SectionDivider } from "./components/SectionDivider";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Experience } from "./sections/Experience";
import { Work } from "./sections/Work";
import { OpenSource } from "./sections/OpenSource";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  const timecode = useTimecode();
  const scrollProgress = useScrollProgress();

  return (
    <div className="pf-root">
      <IntroBoot />
      <AngkorBackdrop />
      <SignalTerrain />
      <TechLogos />
      <ScrollProgressBar progress={scrollProgress} />
      <GrainOverlay />
      <PixelTrail />

      <Header />
      <Hero />
      <SectionDivider />
      <About />
      <Skills />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Work />
      <SectionDivider />
      <OpenSource />
      <SectionDivider />
      <Contact />
      <Footer timecode={timecode} />
    </div>
  );
}
