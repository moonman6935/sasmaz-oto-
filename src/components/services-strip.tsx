"use client";

import { BatteryCharging, CarFront, LifeBuoy, Wrench } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: CarFront,
    title: "Çekici Hizmeti",
    copy: "Aracınızı güvenle yükler, istediğiniz noktaya taşırız.",
    href: "#cekici",
  },
  {
    icon: Wrench,
    title: "Araç Tamiri",
    copy: "Motor, fren, elektrik ve genel bakımda hızlı müdahale.",
    href: "#tamir",
  },
  {
    icon: BatteryCharging,
    title: "Akü & Yol Yardım",
    copy: "Yolda kalan araçlara yerinde çözüm, gece gündüz.",
    href: "#sefer",
  },
  {
    icon: LifeBuoy,
    title: "7/24 Destek",
    copy: "Telefon veya WhatsApp ile anında usta ve ekip.",
    href: "#iletisim",
  },
];

export function ServicesStrip() {
  const [active, setActive] = useState(0);

  return (
    <section id="cekici" className="services-strip relative bg-[#fff7ed] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c2410c]">
              Hizmetler
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-[#1c1917] sm:text-5xl">
              ÇEKİCİ VE TAMİR, TEK EKİP
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#78716c] sm:text-base">
            Kartların üzerine gelin; her hizmet kendi ritmini göstersin.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = active === index;
            return (
              <a
                key={service.title}
                href={service.href}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={cn(
                  "service-tile group relative overflow-hidden rounded-xl border px-5 py-6 transition duration-300",
                  isActive
                    ? "border-[#fb8500] bg-[#1c1917] text-[#ffedd5]"
                    : "border-[#fed7aa] bg-white text-[#1c1917] hover:border-[#fb8500]",
                )}
              >
                <div
                  className={cn(
                    "mb-4 inline-flex size-11 items-center justify-center rounded-lg transition",
                    isActive ? "bg-[#fb8500] text-[#1c1917] icon-spin" : "bg-[#ffedd5] text-[#c2410c]",
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-xl tracking-wide">{service.title}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    isActive ? "text-[#ffedd5]/80" : "text-[#78716c]",
                  )}
                >
                  {service.copy}
                </p>
                <span
                  className={cn(
                    "pointer-events-none absolute -right-6 -top-6 size-24 rounded-full blur-2xl transition",
                    isActive ? "bg-[#fb8500]/35" : "bg-transparent",
                  )}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
