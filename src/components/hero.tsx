 
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Clock3, MapPin, Phone, Wrench } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { contact } from "@/lib/contact";

const facts = [
  { icon: Clock3, label: "7 gün 24 saat" },
  { icon: MapPin, label: "Ankara · Sincan" },
  { icon: Wrench, label: "Tamir + elektrik" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="ust"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[linear-gradient(180deg,#040812_0%,#0a1430_70%,#0b1535_100%)]"
    >
      <motion.img
        src="/img/garage-bg.webp"
        alt=""
        className="absolute inset-0 -z-20 size-full scale-110 object-cover object-bottom"
        style={{ y: bgY }}
      />

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,8,18,0.9)_30%,rgba(4,8,18,0)_75%)] lg:bg-[linear-gradient(90deg,rgba(4,8,18,0.92)_0%,rgba(4,8,18,0.6)_45%,rgba(4,8,18,0)_70%)]" />

      <div className="absolute inset-x-0 bottom-0 -z-10 h-[3px] bg-[linear-gradient(90deg,transparent,#ffb020,transparent)] opacity-60" />

      <motion.div
        className="mx-auto w-full max-w-6xl px-5 pt-28 sm:px-8 sm:pt-36 lg:pt-44"
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <ScrollOrchestra className="max-w-2xl">
          <RevealItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
              <span className="live-dot size-2 rounded-full bg-[#34d399]" />
              Şu an açığız · Ankara Sincan
            </span>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-6 font-display text-[3.4rem] font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]">
              Arıza mı var?
              <span className="block bg-[linear-gradient(90deg,#ffb020,#ff7a00)] bg-clip-text text-transparent">
                Şaşmaz Oto çözer.
              </span>
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Ankara Sincan&apos;da yazıyla çözülmeyen arıza ustası.
              Oto tamir, oto elektrik ve motor tamiri tek numarada.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<a href={`tel:${contact.phoneTel}`} />}
                className="cta-glow h-14 gap-2.5 rounded-full bg-[linear-gradient(90deg,#ffb020,#ff7a00)] px-7 text-base font-bold text-[#0b1220] hover:brightness-110"
              >
                <Phone className="size-5" />
                {contact.phoneDisplay}
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" />
                }
                className="h-14 gap-2.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-7 text-base font-semibold text-[#7ef0a8] hover:bg-[#25D366]/20"
              >
                <WhatsAppIcon className="size-5" />
                WhatsApp&apos;tan yazın
              </Button>
            </div>
          </RevealItem>
          <RevealItem>
            <ul className="mt-8 hidden flex-wrap sm:flex gap-x-6 gap-y-2 text-sm text-slate-300">
              {facts.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-4 text-[#ffb020]" />
                  {label}
                </li>
              ))}
            </ul>
          </RevealItem>
        </ScrollOrchestra>
      </motion.div>

      {/* Room for the shared car parked on the workshop floor */}
      <div className="min-h-[38svh] flex-1" />
    </section>
  );
}
