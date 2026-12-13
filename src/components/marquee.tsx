import { Wrench } from "lucide-react";

const words = [
  "7/24 Açık",
  "Ankara Sincan",
  "Oto Tamir",
  "Oto Elektrik",
  "Şarj Dinamosu",
  "Marş Dinamosu",
  "Manuel Şanzıman",
  "Ön Takım",
  "Mekanik Aksam",
  "Motor Tamiri",
  "Yazıyla Çözülmeyen Arıza Ustası",
];

export function Marquee() {
  return (
    <div
      className="relative overflow-hidden border-y border-white/10 bg-[#ffb020] py-4 text-[#0b1220]"
      aria-hidden="true"
    >
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((word) => (
              <span
                key={word}
                className="flex items-center gap-6 pr-6 font-display text-2xl font-extrabold uppercase tracking-wide sm:text-3xl"
              >
                {word}
                <Wrench className="size-5" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
