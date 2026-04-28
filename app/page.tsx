import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Footer } from "@/components/sections/Footer";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { Hero } from "@/components/sections/Hero";
import { Locations } from "@/components/sections/Locations";
import { MissionBand } from "@/components/sections/MissionBand";
import { Navbar } from "@/components/sections/Navbar";
import { Partners } from "@/components/sections/Partners";
import { QuickAccess } from "@/components/sections/QuickAccess";
import { Services } from "@/components/sections/Services";
import { Stories } from "@/components/sections/Stories";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { SkipToContent } from "@/components/ui/SkipToContent";

export default function Home() {
  return (
    <>
      <SkipToContent />
      <Navbar />
      <main id="main-content">
        <Hero />
        <QuickAccess />
        <About />
        <Services />
        <WhoWeServe />
        <MissionBand />
        <Locations />
        <Stories />
        <Partners />
        <Blog />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
