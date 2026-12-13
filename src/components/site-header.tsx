"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/contact";
import { cn } from "@/lib/utils";

const links = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#surec", label: "Nasıl Çalışır" },
  { href: "#elektrik", label: "Oto Elektrik" },
  { href: "#tamir", label: "Oto Tamir" },
  { href: "#iletisim", label: "İletişim" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-[#060b15]/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#ust" className="font-display text-2xl font-extrabold tracking-wide text-white">
          ŞAŞMAZ <span className="text-[#ffb020]">OTO</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            nativeButton={false}
            render={<a href={`tel:${contact.phoneTel}`} />}
            className="hidden h-10 gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#0b1220] hover:bg-[#ffb020] sm:inline-flex"
          >
            <Phone className="size-4" />
            {contact.phoneDisplay}
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-white/10 px-5 py-3 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${contact.phoneTel}`}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#ffb020] px-3 py-3 text-base font-bold text-[#0b1220]"
            onClick={() => setOpen(false)}
          >
            <Phone className="size-4" />
            {contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
