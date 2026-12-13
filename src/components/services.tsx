/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BatteryCharging,
  Cog,
  Settings2,
  type LucideIcon,
  Zap,
} from "lucide-react";
import type { MouseEvent } from "react";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { contact } from "@/lib/contact";

const small: { icon: LucideIcon; title: string; copy: string; href: string }[] = [
  {
    icon: BatteryCharging,
    title: "Şarj Dinamosu",
    copy: "Şarj dinamosu onarımı ve değişimi.",
    href: "#elektrik",
  },
  {
    icon: Zap,
    title: "Marş Dinamosu",
    copy: "Marş basmama sorunlarında dinamo onarımı.",
    href: "#elektrik",
  },
  {
    icon: Settings2,
    title: "Manuel Şanzıman",
    copy: "Vites ve şanzıman arızalarında onarım.",
    href: "#tamir",
  },
  {
    icon: Cog,
    title: "Ön Takım",
    copy: "Ön takım tamiri ve parça değişimi.",
    href: "#tamir",
  },
];

function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Services() {
  return (
    <section id="hizmetler" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollOrchestra>
          <RevealItem>
            <p className="eyebrow">Hizmetler</p>
            <h2 className="section-title mt-3">
              Tamirden elektriğe, tek atölye.
            </h2>
            <p className="mt-3 max-w-xl text-slate-400">
              Ankara Sincan&apos;da yazıyla çözülmeyen arıza ustası; oto
              tamir, oto elektrik ve motor tamiri.
            </p>
          </RevealItem>

          <div className="mt-12 grid gap-4 lg:grid-cols-4 lg:grid-rows-2">
            <RevealItem className="lg:col-span-2 lg:row-span-2">
              <motion.a
                href={`tel:${contact.phoneTel}`}
                whileHover={{ y: -6 }}
                className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10"
              >
                <img
                  src="/img/workshop-scene.webp"
                  alt="Atölyede lifte alınmış araç ve çalışan usta"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,21,0)_30%,rgba(6,11,21,0.95)_100%)]" />
                <div className="relative p-7 sm:p-9">
                  <span className="rounded-full bg-[#ffb020] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0b1220]">
                    7/24
                  </span>
                  <h3 className="mt-4 font-display text-4xl font-extrabold uppercase text-white sm:text-5xl">
                    Oto Tamir
                  </h3>
                  <p className="mt-3 max-w-md text-slate-300">
                    Yazıyla çözülmeyen arıza ustası. Motor, şanzıman, ön
                    takım ve mekanik aksam tamiri Sincan&apos;da.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#ffb020]">
                    Hemen arayın
                    <ArrowUpRight className="size-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </motion.a>
            </RevealItem>

            {small.map(({ icon: Icon, title, copy, href }) => (
              <RevealItem key={title}>
                <motion.a
                  href={href}
                  whileHover={{ y: -6 }}
                  onMouseMove={trackSpotlight}
                  className="spot group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d1525] p-6"
                >
                  <div className="relative">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#ffb020]/10 text-[#ffb020] transition duration-500 group-hover:rotate-[-12deg] group-hover:bg-[#ffb020] group-hover:text-[#0b1220]">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold uppercase text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{copy}</p>
                  </div>
                </motion.a>
              </RevealItem>
            ))}
          </div>
        </ScrollOrchestra>
      </div>
    </section>
  );
}
