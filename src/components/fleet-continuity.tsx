"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { TowTruck } from "@/components/vehicles/tow-truck";

/**
 * Shared-element continuity: one fleet bridges sections after the hero.
 * Hero owns the primary truck; this layer carries layout continuity onward.
 */
export function FleetContinuity() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.4,
  });

  const [vw, setVw] = useState(1280);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const update = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const x = useTransform(
    progress,
    [0.12, 0.28, 0.42, 0.58, 0.74, 0.9],
    [vw * 0.55, vw * 0.05, vw * 0.58, vw * 0.08, vw * 0.5, vw * 0.58],
  );
  const y = useTransform(
    progress,
    [0.12, 0.28, 0.42, 0.58, 0.74, 0.9],
    [vh * 0.68, vh * 0.74, vh * 0.7, vh * 0.72, vh * 0.74, vh * 0.76],
  );
  const scale = useTransform(
    progress,
    [0.12, 0.28, 0.42, 0.58, 0.74, 0.9],
    [0.78, 0.7, 0.82, 0.68, 0.76, 0.64],
  );
  const rotate = useTransform(
    progress,
    [0.12, 0.28, 0.42, 0.58, 0.74, 0.9],
    [-1, 0.5, -1.5, 1, -0.5, 0],
  );
  // Invisible in hero & dense interactive zones; bridges section gaps
  const opacity = useTransform(
    progress,
    [0, 0.14, 0.2, 0.3, 0.36, 0.48, 0.54, 0.66, 0.72, 0.84, 0.92, 1],
    [0, 0, 0.9, 0.15, 0, 0.85, 0.12, 0, 0.7, 0.2, 0.55, 0.15],
  );

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-20 hidden w-[min(440px,62vw)] opacity-90 md:block"
      style={{ x, y, scale, rotate, opacity }}
      aria-hidden="true"
    >
      <div className="shared-fleet drop-shadow-[0_20px_36px_rgba(2,6,23,0.4)]">
        <TowTruck className="h-auto w-full" showPayload rolling beaconOn />
      </div>
    </motion.div>
  );
}
