 
"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

export type ExpertiseProps = {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  badge: string;
  image: { src: string; alt: string };
  jobs: { title: string; copy: string }[];
  flip?: boolean;
};

export function Expertise({
  id,
  eyebrow,
  title,
  copy,
  badge,
  image,
  jobs,
  flip = false,
}: ExpertiseProps) {
  const [open, setOpen] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const clip = useTransform(
    scrollYProgress,
    [0.05, 0.35],
    ["inset(12% 12% 12% 12% round 24px)", "inset(0% 0% 0% 0% round 24px)"],
  );

  return (
    <section
      id={id}
      ref={ref}
      className={cn("relative py-24 sm:py-32", flip && "bg-[#060b15]")}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div
          className={cn("relative aspect-[4/3] overflow-hidden", flip && "lg:order-2")}
          style={{ clipPath: clip }}
        >
          <motion.img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="absolute inset-0 size-full scale-[1.18] object-cover"
            style={{ y: imageY }}
          />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#060b15]/85 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur">
            <span className="live-dot size-2 rounded-full bg-[#34d399]" />
            {badge}
          </span>
        </motion.div>

        <ScrollOrchestra>
          <RevealItem>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title mt-3">{title}</h2>
            <p className="mt-4 max-w-md text-slate-400">{copy}</p>
          </RevealItem>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {jobs.map((job, index) => {
              const isOpen = open === index;
              return (
                <RevealItem key={job.title}>
                  <button
                    type="button"
                    onClick={() => setOpen(index)}
                    onMouseEnter={() => setOpen(index)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start gap-5 py-5 text-left"
                  >
                    <span
                      className={cn(
                        "pt-1 font-display text-lg font-bold transition",
                        isOpen ? "text-[#ffb020]" : "text-slate-600",
                      )}
                    >
                      0{index + 1}
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block font-display text-2xl font-bold uppercase transition sm:text-3xl",
                          isOpen ? "text-white" : "text-slate-500 group-hover:text-slate-300",
                        )}
                      >
                        {job.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="block overflow-hidden text-slate-400"
                          >
                            <span className="block pt-2">{job.copy}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <Plus
                      className={cn(
                        "mt-1.5 size-5 shrink-0 transition duration-300",
                        isOpen ? "rotate-45 text-[#ffb020]" : "text-slate-600",
                      )}
                    />
                  </button>
                </RevealItem>
              );
            })}
          </div>
        </ScrollOrchestra>
      </div>
    </section>
  );
}
