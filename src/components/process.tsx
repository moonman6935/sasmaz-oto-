 
"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Activity, PhoneCall, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: PhoneCall,
    title: "Arayın ya da yazın",
    copy: "Arıza lambası mı yandı, araç çalışmıyor mu? Sorunu anlatın. Telefon ve WhatsApp hattımız gece gündüz açık.",
    chip: "Çağrı alındı",
    image: "/img/dashboard-warning.webp",
    alt: "Gösterge panelinde yanan arıza lambaları ve arama yapan sürücü",
  },
  {
    icon: Activity,
    title: "Arıza tespiti",
    copy: "Aracınız kontrol edilir, arızanın kaynağı bulunur ve yapılacak iş size anlatılır.",
    chip: "Arıza bulundu",
    image: "/img/diagnostics.webp",
    alt: "Arıza tespit cihazıyla aracı kontrol eden usta",
  },
  {
    icon: ShieldCheck,
    title: "Onarım ve teslim",
    copy: "Onarım Sincan'daki atölyemizde yapılır, aracınız çalışır halde teslim edilir.",
    chip: "Aracınız hazır",
    image: "/img/handover.webp",
    alt: "Onarılan aracın anahtarını müşteriye teslim eden usta",
  },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(steps.length - 1, Math.floor(value * steps.length)));
  });

  const Chip = steps[active].icon;

  return (
    <section id="surec" ref={ref} className="relative h-[320vh] bg-[#060b15]">
      <div className="sticky top-0 flex h-[100svh] items-center pb-12 pt-16 md:pb-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">Nasıl çalışır</p>
            <h2 className="section-title mt-3">Üç adımda aracınız hazır.</h2>

            <div className="relative mt-6 lg:mt-10">
              <div className="absolute bottom-3 left-[19px] top-3 w-px bg-white/10" />
              <motion.div
                className="absolute bottom-3 left-[19px] top-3 w-px origin-top bg-[#ffb020]"
                style={{ scaleY: scrollYProgress }}
              />
              <ol className="space-y-3 lg:space-y-6">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === active;
                  return (
                    <li key={step.title} className="relative flex gap-4">
                      <span
                        className={cn(
                          "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border transition duration-500",
                          index <= active
                            ? "border-[#ffb020] bg-[#ffb020] text-[#0b1220]"
                            : "border-white/15 bg-[#0d1525] text-slate-500",
                          isActive && "step-pulse",
                        )}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="pt-1.5">
                        <h3
                          className={cn(
                            "font-display text-2xl font-bold uppercase transition duration-500 sm:text-3xl",
                            isActive ? "text-white" : "text-slate-600",
                          )}
                        >
                          {step.title}
                        </h3>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4 }}
                              className="max-w-md overflow-hidden text-sm leading-relaxed text-slate-400 sm:text-base"
                            >
                              <span className="block pt-2">{step.copy}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="relative aspect-[4/3] max-h-[34svh] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0a1430] lg:max-h-none">
            {steps.map((step, index) => (
              <motion.img
                key={step.image}
                src={step.image}
                alt={step.alt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
                animate={{
                  opacity: active === index ? 1 : 0,
                  scale: active === index ? 1 : 1.08,
                }}
                transition={{ duration: 0.7 }}
              />
            ))}

            <AnimatePresence mode="wait">
              <motion.span
                key={active}
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#060b15]/85 px-3.5 py-2 text-sm font-semibold text-[#ffb020] backdrop-blur"
              >
                <Chip className="size-4" />
                {steps[active].chip}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
