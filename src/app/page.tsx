import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { SlideProgressRail } from "@/components/layout/SlideProgressRail";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Slide01Hero } from "@/components/slides/Slide01Hero";
import { Slide02Story } from "@/components/slides/Slide02Story";
import { Slide03Signatures } from "@/components/slides/Slide03Signatures";
import { Slide04Experience } from "@/components/slides/Slide04Experience";
import { Slide05Menu } from "@/components/slides/Slide05Menu";
import { Slide06Atmosphere } from "@/components/slides/Slide06Atmosphere";
import { Slide07Highlights } from "@/components/slides/Slide07Highlights";
import { Slide08Location } from "@/components/slides/Slide08Location";
import { Slide09Closing } from "@/components/slides/Slide09Closing";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <SlideProgressRail />

      <main className="relative flex w-full flex-col overflow-x-clip">
        <Slide01Hero />
        <Slide02Story />
        <Slide03Signatures />
        <Slide04Experience />
        <Slide05Menu />
        <Slide06Atmosphere />
        <Slide07Highlights />
        <Slide08Location />
      </main>

      <Slide09Closing />
      <MobileActionBar />
    </SmoothScrollProvider>
  );
}
