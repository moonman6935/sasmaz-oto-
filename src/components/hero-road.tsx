"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { Sedan } from "@/components/vehicles/sedan";
import { TowTruck } from "@/components/vehicles/tow-truck";
import { contact } from "@/lib/contact";

export function HeroRoad() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const roadShift = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);
  const localTruckX = useTransform(scrollYProgress, [0, 1], ["-8%", "22%"]);
  const passerbyX = useTransform(scrollYProgress, [0, 1], ["18%", "-55%"]);
  const heroTruckOpacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 0.85, 0]);

  return (
    <section
      id="ust"
      ref={ref}
      className="hero-road relative isolate min-h-[115svh] overflow-hidden pt-16 text-[#edf2f4]"
    >
      <div className="hero-sky absolute inset-0" aria-hidden="true" />
      <div className="city-glow absolute inset-x-0 top-[18%] h-40 opacity-70" aria-hidden="true" />
      <div className="stars absolute inset-0" aria-hidden="true" />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-4 pb-10 pt-10 sm:px-6 sm:pt-14"
        style={{ y: titleY, opacity: titleOpacity }}
      >
        <ScrollOrchestra>
          <RevealItem>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#ffb703]">
              Ankara yol yardım
            </p>
          </RevealItem>
          <RevealItem>
            <h1 className="font-display text-5xl leading-[0.92] tracking-[0.02em] text-[#ffb703] sm:text-7xl md:text-8xl">
              ŞAŞMAZ OTO
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#dbe4ee] sm:text-xl">
              Telefonla usta ve ekip yola çıkar. Gece gündüz açığız.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                nativeButton={false}
                render={<a href={`tel:${contact.phoneTel}`} />}
                className="h-12 gap-2 rounded-md bg-[#fb8500] px-6 text-base font-semibold text-[#0c1420] hover:bg-[#ffb703]"
              >
                <Phone className="size-5" />
                {contact.phoneDisplay}
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                className="h-12 gap-2 rounded-md border-[#25D366]/50 bg-[#25D366]/10 px-6 text-base font-semibold text-[#b8f5cf] hover:bg-[#25D366]/20 hover:text-white"
              >
                <MessageCircle className="size-5" />
                WhatsApp
              </Button>
            </div>
          </RevealItem>
        </ScrollOrchestra>

        <div className="relative mt-12 h-[280px] sm:h-[320px] md:h-[360px]" aria-hidden="true">
          <motion.div
            className="road-bed absolute inset-x-[-12%] bottom-0 h-[62%]"
            style={{ x: roadShift }}
          >
            <div className="road-surface absolute inset-0" />
            <div className="lane-dashes absolute left-0 right-0 top-[42%] h-2" />
            <div className="road-edge absolute inset-x-0 top-0 h-1 bg-[#ffb703]/70" />
            <div className="road-edge absolute inset-x-0 bottom-3 h-1 bg-[#ffb703]/40" />
          </motion.div>

          <motion.div
            className="absolute bottom-[10%] left-0 w-full"
            style={{ x: localTruckX, opacity: heroTruckOpacity }}
          >
            <div className="tow-runner md:[animation-play-state:paused]">
              <TowTruck className="h-auto w-[min(94vw,560px)]" />
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-[20%] right-[2%] w-[42%] opacity-70 sm:w-[30%]"
            style={{ x: passerbyX }}
          >
            <Sedan className="h-auto w-full" body="#0f766e" roof="#115e59" mirror />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
