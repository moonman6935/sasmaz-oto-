"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { TowTruck } from "@/components/vehicles/tow-truck";
import { contact } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Phase = "idle" | "ringing" | "rolling" | "onroad";

export function DispatchScene() {
  const [phase, setPhase] = useState<Phase>("idle");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const stageScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const stageY = useTransform(scrollYProgress, [0, 1], [48, 0]);

  useEffect(() => {
    if (phase !== "ringing") return;
    const t = window.setTimeout(() => setPhase("rolling"), 1100);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "rolling") return;
    const t = window.setTimeout(() => setPhase("onroad"), 2300);
    return () => window.clearTimeout(t);
  }, [phase]);

  // Scroll-triggered auto dispatch when section centers
  useEffect(() => {
    return scrollYProgress.on("change", (value) => {
      if (value > 0.72 && phase === "idle") {
        setPhase("ringing");
      }
    });
  }, [scrollYProgress, phase]);

  function startDispatch() {
    setPhase("ringing");
  }

  function callNow() {
    startDispatch();
    window.setTimeout(() => {
      window.location.href = `tel:${contact.phoneTel}`;
    }, 700);
  }

  return (
    <section
      id="sefer"
      ref={ref}
      className="dispatch-section relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollOrchestra>
          <RevealItem>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c2410c]">
                Anında sefer
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-wide text-[#1c1917] sm:text-5xl">
                TELEFONLA USTA VE EKİP YOLA ÇIKSIN
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#57534e] sm:text-lg">
                Kaydırınca sefer başlar; garaj kapısı açılsın, gerçekçi çekici ve
                ekip yola dökülsün.
              </p>
            </div>
          </RevealItem>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <RevealItem>
              <motion.div
                className={cn(
                  "dispatch-stage relative min-h-[360px] overflow-hidden rounded-2xl border border-[#d6d3d1] bg-[linear-gradient(180deg,#e7e5e4_0%,#d6d3d1_55%,#a8a29e_100%)] sm:min-h-[420px]",
                  phase,
                )}
                style={{ scale: stageScale, y: stageY }}
              >
                <div className="garage absolute bottom-[28%] left-[6%] h-[60%] w-[44%] overflow-hidden rounded-t-lg border border-[#78716c]/40 bg-[#1c1917]">
                  <div className="absolute inset-x-3 bottom-3 top-8 rounded-sm bg-[#0c0a09]/70" />
                  <div className="garage-door absolute inset-0 z-10 bg-[repeating-linear-gradient(180deg,#44403c_0_14px,#57534e_14px_16px)]" />
                  <div className="team absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-end gap-3 opacity-0">
                    <div className="flex flex-col items-center">
                      <div className="size-8 rounded-full bg-[#fb8500]" />
                      <div className="mt-1 h-10 w-6 rounded-md bg-[#1c1917]" />
                      <span className="mt-1 text-[10px] font-bold text-[#ffb703]">USTA</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="size-7 rounded-full bg-[#fcd34d]" />
                      <div className="mt-1 h-9 w-5 rounded-md bg-[#292524]" />
                      <span className="mt-1 text-[10px] font-bold text-white/80">EKİP</span>
                    </div>
                  </div>
                </div>

                <div className="yard-road absolute inset-x-0 bottom-0 h-[28%] bg-[#292524]">
                  <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#ffb703_0_24px,transparent_24px_48px)] opacity-80" />
                </div>

                <motion.div
                  className="dispatch-truck absolute bottom-[6%] left-[4%] w-[70%] sm:w-[60%]"
                  layoutId="sasmaz-tow-slot"
                  animate={
                    phase === "rolling" || phase === "onroad"
                      ? { x: "48%" }
                      : { x: "0%" }
                  }
                  transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TowTruck
                    className="h-auto w-full"
                    showPayload
                    faceRight
                    rolling={phase !== "idle"}
                  />
                </motion.div>

                <div className="phone-signal absolute right-5 top-5 flex items-center gap-2 rounded-md bg-[#0c1420] px-3 py-2 text-sm text-[#ffb703]">
                  <Phone className={cn("size-4", phase === "ringing" && "animate-bounce")} />
                  {phase === "idle" && "Hazır"}
                  {phase === "ringing" && "Çağrı alındı..."}
                  {phase === "rolling" && "Ekip hareket ediyor"}
                  {phase === "onroad" && "Yoldayız"}
                </div>
              </motion.div>
            </RevealItem>

            <RevealItem>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-md bg-[#fb8500]/15 p-2 text-[#c2410c]">
                    <Users className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-[#1c1917]">
                      7/24 EKİP BEKLEMEDE
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534e] sm:text-base">
                      Gece veya gündüz fark etmez. Bir aramayla usta, ekip ve
                      çekici aynı anda sefere çıkar.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    onClick={startDispatch}
                    className="h-12 rounded-md bg-[#1c1917] px-5 text-base font-semibold text-[#ffb703] hover:bg-[#292524]"
                  >
                    Seferi Canlandır
                  </Button>
                  <Button
                    type="button"
                    onClick={callNow}
                    className="h-12 gap-2 rounded-md bg-[#fb8500] px-5 text-base font-semibold text-[#0c1420] hover:bg-[#ffb703]"
                  >
                    <Phone className="size-4" />
                    Ara ve Yola Çıkar
                  </Button>
                </div>

                {phase === "onroad" && (
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-md border border-[#fb8500]/30 bg-[#fff7ed] px-4 py-3 text-sm text-[#9a3412]"
                  >
                    Sahne tamam. Gerçek yardım için {contact.phoneDisplay}{" "}
                    numarasını arayın veya WhatsApp&apos;tan yazın.
                  </motion.p>
                )}
              </div>
            </RevealItem>
          </div>
        </ScrollOrchestra>
      </div>
    </section>
  );
}
