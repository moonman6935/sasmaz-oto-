"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import { CarArt } from "@/components/car-art";
import { cn } from "@/lib/utils";

const stops = [
  { id: "hizmetler", label: "Hizmetler" },
  { id: "surec", label: "Süreç" },
  { id: "elektrik", label: "Elektrik" },
  { id: "tamir", label: "Tamir" },
  { id: "iletisim", label: "İletişim" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * The hero car and the scroll-progress car are one element: it starts
 * parked on the workshop floor, then shrinks onto the bottom strip and
 * drives along it as the page scrolls.
 */
export function Fleet() {
  const { scrollY, scrollYProgress } = useScroll();
  const vw = useMotionValue(0);
  const vh = useMotionValue(0);
  const [ready, setReady] = useState(false);
  const [docked, setDocked] = useState(false);
  const [marks, setMarks] = useState<{ id: string; label: string; p: number }[]>([]);

  useEffect(() => {
    const update = () => {
      vw.set(document.documentElement.clientWidth);
      vh.set(window.innerHeight);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setMarks(
        stops.map((stop) => {
          const el = document.getElementById(stop.id);
          const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
          return { ...stop, p: max > 0 ? clamp(top / max) : 0 };
        }),
      );
      setReady(true);
    };
    update();
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [vw, vh]);

  useMotionValueEvent(scrollY, "change", (value) => setDocked(value > 80));

  const geo = () => {
    const w = vw.get();
    const h = vh.get();
    const desktop = w >= 1024;
    const width = desktop ? Math.min(w * 0.48, 720) : Math.min(w * 0.76, 520);
    const heroX = desktop
      ? w - width - Math.max(w * 0.08, (w - 1280) / 2)
      : w * 0.03;
    const dockWidth = w >= 768 ? 104 : 80;
    const t = smooth(clamp(scrollY.get() / Math.max(1, h * 0.55)));
    const dockX = 12 + scrollYProgress.get() * (w - dockWidth - 24);
    return { width, heroX, heroBottom: h * 0.07, dockWidth, dockX, t };
  };

  const width = useTransform(() => geo().width);
  const x = useTransform(() => {
    const g = geo();
    return lerp(g.heroX, g.dockX, g.t);
  });
  const y = useTransform(() => {
    const g = geo();
    return -lerp(g.heroBottom, 8, g.t);
  });
  const scale = useTransform(() => {
    const g = geo();
    return lerp(1, g.dockWidth / g.width, g.t);
  });
  const stripOpacity = useTransform(() => clamp(geo().t * 3));

  return (
    <>
      <motion.div
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 h-12 border-t border-white/10 bg-[#060b15]/90 backdrop-blur-md md:h-16",
          !docked && "pointer-events-none",
        )}
        style={{ opacity: stripOpacity }}
      >
        <div className="lane absolute inset-x-3 bottom-[18px] h-[2px] opacity-30 md:bottom-[22px]" />
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[linear-gradient(90deg,#ff7a00,#ffb020)]"
          style={{ scaleX: scrollYProgress }}
        />
        {marks.map((mark) => (
          <a
            key={mark.id}
            href={`#${mark.id}`}
            className="absolute top-1.5 hidden -translate-x-1/2 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 transition hover:text-[#ffb020] md:flex"
            style={{ left: `calc(64px + ${mark.p} * (100% - 128px))` }}
          >
            <span className="size-1.5 rounded-full bg-[#ffb020]" />
            {mark.label}
          </a>
        ))}
      </motion.div>

      {ready && (
        <motion.div
          className="pointer-events-none fixed bottom-0 left-0 z-40 origin-bottom-left"
          style={{ width, x, y, scale }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ x: "-130%" }}
            animate={{ x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <CarArt className="w-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.55)]" />
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
