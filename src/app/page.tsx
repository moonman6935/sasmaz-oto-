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
          copy="Şarj dinamosu, marş dinamosu, akü ve elektrik arızalarını Sincan'daki atölyemizde bulur ve onarırız."
          badge="Elektrik arıza tespiti"
          image={{
            src: "/img/auto-electric.webp",
            alt: "Aracın aküsünü ölçü aletiyle kontrol eden oto elektrik ustası",
          }}
          jobs={[
            {
              title: "Şarj Dinamosu",
              copy: "Şarj dinamosu kontrolü, onarımı ve değişimi. Aküyü doldurmayan araçlarda çözüm.",
            },
            {
              title: "Marş Dinamosu",
              copy: "Marş basmama, tıkırtı ve marş dinamosu arızalarında onarım ve değişim.",
            },
            {
              title: "Akü & Şarj Sistemi",
              copy: "Akü ölçümü, takviye ve değişimi; şarj hattı kontrolü.",
            },
            {
              title: "Far, Tesisat & Sigorta",
              copy: "Aydınlatma, kablo tesisatı, sigorta ve röle arızalarının tespiti.",
            },
          ]}
        />
        <Expertise
          id="tamir"
          flip
          eyebrow="Oto tamir · Motor"
          title="Yazıyla çözülmeyen arıza ustası."
          copy="Başka yerde çözülemeyen arızalar burada çözülür. Motor, manuel şanzıman, ön takım ve mekanik aksam tamiri Sincan'daki atölyemizde."
          badge="Atölye açık"
          image={{
            src: "/img/engine-repair.webp",
            alt: "Sehpaya alınmış araç motorunu onaran usta",
          }}
          jobs={[
            {
              title: "Yazıyla Çözülmeyen Arıza",
              copy: "Başka yerde yazıyla, cihazla çözülemeyen inatçı arızalarda usta teşhisi ve onarım.",
            },
            {
              title: "Motor Arıza & Onarım",
              copy: "Arıza lambası, çekiş düşüklüğü, çalışmama. Motor tespit ve onarım.",
            },
            {
              title: "Manuel Şanzıman",
              copy: "Manuel şanzıman arızası, vites geçiş sorunları, onarım ve değişim.",
            },
            {
              title: "Ön Takım Tamir & Değişim",
              copy: "Rot, balans, salıncak, ön takım parçalarının tamiri ve değişimi.",
            },
            {
              title: "Mekanik Aksam Tamiri",
              copy: "Araç üzerindeki mekanik aksamların tamiri, söküm ve montaj.",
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
