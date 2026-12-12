"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { TowTruck } from "@/components/vehicles/tow-truck";
import { contact } from "@/lib/contact";

export function ContactBlock() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parkX = useTransform(scrollYProgress, [0, 1], ["-10%", "8%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [30, -20]);

  return (
    <section
      id="iletisim"
      ref={ref}
      className="relative overflow-hidden bg-[#0c1420] py-24 text-[#edf2f4] sm:py-32"
    >
      <div className="contact-orbit absolute -right-20 top-10 size-72 rounded-full border border-[#ffb703]/15" />
      <div className="contact-orbit delay absolute -left-16 bottom-8 size-56 rounded-full border border-[#fb8500]/10" />

      <motion.div
        className="pointer-events-none absolute bottom-8 left-[4%] w-[min(420px,70vw)] opacity-30 md:opacity-45"
        style={{ x: parkX }}
        aria-hidden="true"
      >
        <TowTruck className="h-auto w-full" rolling={false} showPayload={false} />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollOrchestra>
          <RevealItem>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffb703]">
                İletişim
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-wide text-[#ffb703] sm:text-5xl">
                GECE GÜNDÜZ AÇIĞIZ
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
                Şaşmaz Oto Sanayi Sitesi&apos;nden Ankara&apos;ya 7/24 yol yardım
                ve araç tamiri.
              </p>
            </div>
          </RevealItem>

          <motion.div className="mt-10 grid gap-4 sm:grid-cols-2" style={{ y: cardY }}>
            <RevealItem>
              <a
                href={`tel:${contact.phoneTel}`}
                className="group flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-[#ffb703]/50 hover:bg-white/10"
              >
                <span className="rounded-md bg-[#fb8500]/15 p-2 text-[#ffb703] transition group-hover:scale-110">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#94a3b8]">
                    Telefon
                  </span>
                  <span className="mt-1 block font-display text-2xl tracking-wide text-white">
                    {contact.phoneDisplay}
                  </span>
                </span>
              </a>
            </RevealItem>

            <RevealItem>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-[#25D366]/50 hover:bg-white/10"
              >
                <span className="rounded-md bg-[#25D366]/15 p-2 text-[#25D366] transition group-hover:scale-110">
                  <MessageCircle className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#94a3b8]">
                    WhatsApp
                  </span>
                  <span className="mt-1 block font-display text-2xl tracking-wide text-white">
                    {contact.phoneDisplay}
                  </span>
                </span>
              </a>
            </RevealItem>

            <RevealItem>
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <span className="rounded-md bg-white/10 p-2 text-[#ffb703]">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-[#94a3b8]">Adres</div>
                  <div className="mt-1 text-base leading-relaxed text-white sm:text-lg">
                    {contact.address}
                  </div>
                </div>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <span className="rounded-md bg-white/10 p-2 text-[#ffb703]">
                  <Clock3 className="size-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-[#94a3b8]">
                    Çalışma saatleri
                  </div>
                  <div className="mt-1 text-base leading-relaxed text-white sm:text-lg">
                    {contact.hours}
                  </div>
                </div>
              </div>
            </RevealItem>

            <RevealItem className="sm:col-span-2">
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-[#ffb703]/50 hover:bg-white/10"
              >
                <span className="rounded-md bg-white/10 p-2 text-[#ffb703] transition group-hover:scale-110">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#94a3b8]">
                    E-posta
                  </span>
                  <span className="mt-1 block text-base text-white sm:text-lg">
                    {contact.email}
                  </span>
                </span>
              </a>
            </RevealItem>
          </motion.div>

          <RevealItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<a href={`tel:${contact.phoneTel}`} />}
                className="h-12 gap-2 rounded-md bg-[#fb8500] px-6 text-base font-semibold text-[#0c1420] hover:bg-[#ffb703]"
              >
                <Phone className="size-4" />
                Hemen Ara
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
                className="h-12 gap-2 rounded-md bg-[#25D366] px-6 text-base font-semibold text-white hover:bg-[#1ebe57]"
              >
                <MessageCircle className="size-4" />
                WhatsApp&apos;tan Yaz
              </Button>
            </div>
          </RevealItem>
        </ScrollOrchestra>
      </div>
    </section>
  );
}
