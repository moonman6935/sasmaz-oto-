"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { WorkshopCar } from "@/components/vehicles/workshop-car";
import { cn } from "@/lib/utils";

const jobs = [
  {
    id: "motor",
    title: "Motor & Arıza",
    copy: "Ateşleme, yakıt ve elektronik arızalarda hızlı teşhis.",
  },
  {
    id: "fren",
    title: "Fren & Balata",
    copy: "Güvenli sürüş için fren sistemi kontrolü ve değişim.",
  },
  {
    id: "aku",
    title: "Akü & Yol Kenarı",
    copy: "Akü takviye, lastik ve ani arızalarda yerinde müdahale.",
  },
] as const;

type JobId = (typeof jobs)[number]["id"];

export function RepairStage() {
  const [active, setActive] = useState<JobId>("motor");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bayRotate = useTransform(scrollYProgress, [0, 1], [4, -3]);
  const liftY = useTransform(scrollYProgress, [0.2, 0.7], [24, -18]);

  return (
    <section
      id="tamir"
      ref={ref}
      className="repair-section relative overflow-hidden py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 workshop-grid opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollOrchestra>
          <RevealItem>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0f766e]">
                Araç tamiri
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-wide text-[#0f172a] sm:text-5xl">
                OTOMOTİV TAMİRİ, HAREKETLİ ÇÖZÜM
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Scroll ile lift yükselir; gerçekçi otomobil, kıvılcım ve aletler
                aynı koreografide çalışır.
              </p>
            </div>
          </RevealItem>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <RevealItem>
              <motion.div
                className={cn(
                  "repair-bay relative min-h-[360px] overflow-hidden rounded-2xl border border-[#cbd5e1] bg-[#0f172a] sm:min-h-[440px]",
                  active,
                )}
                style={{ rotate: bayRotate }}
              >
                <div className="ceiling-lamp absolute left-1/2 top-4 h-10 w-24 -translate-x-1/2">
                  <div className="mx-auto h-3 w-16 rounded-b-full bg-[#fbbf24] lamp-glow" />
                </div>

                <div className="lift absolute inset-x-[8%] bottom-[10%] top-[18%]">
                  <div className="lift-posts absolute inset-y-0 left-0 w-3 rounded bg-[#64748b]" />
                  <div className="lift-posts absolute inset-y-0 right-0 w-3 rounded bg-[#64748b]" />
                  <motion.div
                    className="absolute bottom-6 left-1/2 w-[86%] max-w-[420px] -translate-x-1/2"
                    style={{ y: liftY }}
                    layoutId="workshop-car"
                  >
                    <WorkshopCar className="h-auto w-full" />
                  </motion.div>
                  <div className="platform absolute bottom-0 left-0 right-0 h-5 rounded bg-[#94a3b8]" />
                </div>

                <div className="wrench absolute right-[8%] top-[28%] size-16 text-[#ffb703]">
                  <svg viewBox="0 0 64 64" className="size-full">
                    <path
                      fill="currentColor"
                      d="M42 8a14 14 0 0 0-12 22L8 52l4 4 22-22a14 14 0 1 0 8-26zm0 8a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"
                    />
                  </svg>
                </div>

                <div className="sparks absolute left-[22%] top-[42%]" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="oil-drip absolute bottom-[12%] left-[48%]" aria-hidden="true" />

                <div className="gauge absolute left-5 top-5 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-[#cbd5e1]">
                  <div className="mb-1 uppercase tracking-wider text-[#94a3b8]">Teşhis</div>
                  <div className="font-display text-lg text-[#ffb703]">
                    {active === "motor" && "MOTOR OK"}
                    {active === "fren" && "FREN OK"}
                    {active === "aku" && "AKÜ OK"}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded bg-white/10">
                    <div className="gauge-fill h-full rounded bg-[#2dd4bf]" />
                  </div>
                </div>
              </motion.div>
            </RevealItem>

            <div className="space-y-3">
              {jobs.map((job, index) => (
                <RevealItem key={job.id}>
                  <motion.button
                    type="button"
                    onClick={() => setActive(job.id)}
                    onMouseEnter={() => setActive(job.id)}
                    whileHover={{ x: 6 }}
                    transition={{ delay: index * 0.02 }}
                    className={cn(
                      "w-full rounded-xl border px-5 py-4 text-left transition",
                      active === job.id
                        ? "border-[#0f766e] bg-[#0f766e] text-white shadow-[0_10px_30px_rgba(15,118,110,0.25)]"
                        : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#0f766e]/50 hover:bg-[#f0fdfa]",
                    )}
                  >
                    <div className="font-display text-xl tracking-wide">{job.title}</div>
                    <p
                      className={cn(
                        "mt-1 text-sm leading-relaxed",
                        active === job.id ? "text-white/85" : "text-[#64748b]",
                      )}
                    >
                      {job.copy}
                    </p>
                  </motion.button>
                </RevealItem>
              ))}
            </div>
          </div>
        </ScrollOrchestra>
      </div>
    </section>
  );
}
