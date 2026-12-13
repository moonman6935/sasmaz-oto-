import { ContactBlock } from "@/components/contact-block";
import { Expertise } from "@/components/expertise";
import { Fleet } from "@/components/fleet";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Process } from "@/components/process";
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
        <Expertise
          id="elektrik"
          eyebrow="Oto elektrik"
          title="Elektrik arızası bizde çözülür."
          copy="Çalışmayan araç, yanmayan far, biten akü. Elektrik arızalarını Sincan'daki atölyemizde bulur ve onarırız."
          badge="Elektrik arıza tespiti"
          image={{
            src: "/img/auto-electric.webp",
            alt: "Aracın aküsünü ölçü aletiyle kontrol eden oto elektrik ustası",
          }}
          jobs={[
            {
              title: "Akü & Şarj Sistemi",
              copy: "Akü kontrolü, takviye ve değişimi; şarj sistemi kontrolü.",
            },
            {
              title: "Marş & Alternatör",
              copy: "Marş basmama ve şarj etmeme sorunlarında onarım.",
            },
            {
              title: "Far & Aydınlatma",
              copy: "Far, stop, sinyal ve iç aydınlatma arızaları.",
            },
            {
              title: "Tesisat & Sigorta",
              copy: "Kablo tesisatı, sigorta ve röle arızalarının tespiti.",
            },
          ]}
        />
        <Expertise
          id="tamir"
          flip
          eyebrow="Oto tamir · Motor"
          title="Motorun ustası işinin başında."
          copy="Arıza lambasından motor onarımına, işiniz Sincan'daki Şaşmaz Oto Sanayi Sitesi'nde yapılır."
          badge="Atölye açık"
          image={{
            src: "/img/engine-repair.webp",
            alt: "Sehpaya alınmış araç motorunu onaran usta",
          }}
          jobs={[
            {
              title: "Motor Arıza Tespiti",
              copy: "Arıza lambası, çekiş düşüklüğü, çalışmama. Sorunu bulur, onarırız.",
            },
            {
              title: "Motor Bakım & Onarım",
              copy: "Motorun mekanik bakım ve onarım işleri.",
            },
            {
              title: "Fren & Balata",
              copy: "Fren sistemi kontrolü, balata ve disk değişimi.",
            },
            {
              title: "Genel Bakım",
              copy: "Periyodik bakım ve yola çıkmadan önce genel kontrol.",
            },
          ]}
        />
        <ContactBlock />
      </main>
      <SiteFooter />
      <Fleet />
      <WhatsAppFab />
    </>
  );
}
