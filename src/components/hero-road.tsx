"use client";

import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TowTruck } from "@/components/tow-truck";
import { contact } from "@/lib/contact";

export function HeroRoad() {
  return (
    <section
      id="ust"
      className="hero-road relative isolate min-h-[100svh] overflow-hidden pt-16 text-[#edf2f4]"
    >
      <div className="hero-sky absolute inset-0" aria-hidden="true" />
      <div className="city-glow absolute inset-x-0 top-[18%] h-40 opacity-70" aria-hidden="true" />
      <div className="stars absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#ffb703]">
            Ankara yol yardım
          </p>
          <h1 className="font-display text-5xl leading-[0.92] tracking-[0.02em] text-[#ffb703] sm:text-7xl md:text-8xl">
            ŞAŞMAZ OTO
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#dbe4ee] sm:text-xl">
            Telefonla usta ve ekip yola çıkar. Gece gündüz açığız.
          </p>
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
        </div>

        <div className="relative mt-10 h-[220px] sm:h-[260px] md:h-[300px]" aria-hidden="true">
          <div className="road-bed absolute inset-x-[-10%] bottom-0 h-[58%]">
            <div className="road-surface absolute inset-0" />
            <div className="lane-dashes absolute left-0 right-0 top-[42%] h-2" />
            <div className="road-edge absolute inset-x-0 top-0 h-1 bg-[#ffb703]/70" />
            <div className="road-edge absolute inset-x-0 bottom-3 h-1 bg-[#ffb703]/40" />
          </div>
          <div className="tow-track absolute bottom-[18%] left-0 w-full">
            <div className="tow-runner">
              <TowTruck className="h-auto w-[320px] drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)] sm:w-[400px] md:w-[460px]" />
            </div>
          </div>
          <div className="speed-lines absolute bottom-[36%] left-[8%] h-16 w-[40%] opacity-40" />
        </div>
      </div>
    </section>
  );
}
