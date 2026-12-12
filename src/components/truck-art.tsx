/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

// Wheel boxes as percentages of the 1155x384 truck illustration.
const wheels = [
  { src: "/img/wheel-rear-a.png", left: 19.13, top: 71.09, width: 9.524 },
  { src: "/img/wheel-rear-b.png", left: 31.08, top: 71.09, width: 9.524 },
  { src: "/img/wheel-front.png", left: 83.46, top: 68.49, width: 10.39 },
];

export function TruckArt({
  className,
  lights = true,
}: {
  className?: string;
  lights?: boolean;
}) {
  return (
    <div className={cn("relative aspect-[1155/384] select-none", className)}>
      {lights && (
        <>
          <span className="truck-beam absolute left-[97%] top-[56%] h-[46%] w-[42%]" />
          <span className="truck-beacon absolute left-[70.5%] top-[3%] aspect-square w-[20%]" />
        </>
      )}
      <img
        src="/img/tow-truck.png"
        alt=""
        draggable={false}
        className="absolute inset-0 size-full"
      />
      {wheels.map((wheel) => (
        <img
          key={wheel.src}
          src={wheel.src}
          alt=""
          draggable={false}
          className="wheel-spin absolute aspect-square"
          style={{
            left: `${wheel.left}%`,
            top: `${wheel.top}%`,
            width: `${wheel.width}%`,
          }}
        />
      ))}
    </div>
  );
}
