/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

export function CarArt({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[1100/350] select-none", className)}>
      <span className="car-beam absolute left-[97%] top-[50%] h-[60%] w-[38%]" />
      <img
        src="/img/car.png"
        alt=""
        draggable={false}
        className="absolute inset-0 size-full"
      />
      {/* Diagnostic sweep, clipped to the car's silhouette */}
      <span className="car-scan-mask absolute inset-0 overflow-hidden">
        <span className="car-scan absolute inset-y-0 left-0 w-[18%]" />
      </span>
    </div>
  );
}
