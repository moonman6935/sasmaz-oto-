import { ContactBlock } from "@/components/contact-block";
import { Fleet } from "@/components/fleet";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Process } from "@/components/process";
import { Repair } from "@/components/repair";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Repair />
        <ContactBlock />
      </main>
      <SiteFooter />
      <Fleet />
      <WhatsAppFab />
    </>
  );
}
