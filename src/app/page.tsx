import { ContactBlock } from "@/components/contact-block";
import { DispatchScene } from "@/components/dispatch-scene";
import { FleetContinuity } from "@/components/fleet-continuity";
import { HeroRoad } from "@/components/hero-road";
import { RepairStage } from "@/components/repair-stage";
import { ScrollProgressBar } from "@/components/scroll-progress";
import { ServicesStrip } from "@/components/services-strip";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export default function Home() {
  return (
    <>
      <ScrollProgressBar />
      <SiteHeader />
      <FleetContinuity />
      <main className="flex-1">
        <HeroRoad />
        <ServicesStrip />
        <DispatchScene />
        <RepairStage />
        <ContactBlock />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
