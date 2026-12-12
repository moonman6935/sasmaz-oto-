"use client";

import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/contact";
import { cn } from "@/lib/utils";

const links = [
  { href: "#cekici", label: "Çekici" },
  { href: "#tamir", label: "Araç Tamiri" },
  { href: "#sefer", label: "Usta Seferi" },
  { href: "#iletisim", label: "İletişim" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0c1420]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#ust" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-[0.04em] text-[#ffb703] transition group-hover:text-[#ffd166] sm:text-3xl">
            ŞAŞMAZ OTO
          </span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d99ae] sm:inline">
            7/24
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#edf2f4]/80 transition hover:text-[#ffb703]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            nativeButton={false}
            render={<a href={`tel:${contact.phoneTel}`} />}
            className="hidden h-10 gap-2 rounded-md bg-[#fb8500] px-4 text-sm font-semibold text-[#0c1420] hover:bg-[#ffb703] sm:inline-flex"
          >
            <Phone className="size-4" />
            Hemen Ara
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-[#edf2f4] md:hidden"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-white/10 bg-[#0c1420] md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2.5 text-sm font-medium text-[#edf2f4]/90 hover:bg-white/5 hover:text-[#ffb703]"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${contact.phoneTel}`}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#fb8500] px-3 py-2.5 text-sm font-semibold text-[#0c1420]"
            onClick={() => setOpen(false)}
          >
            <Phone className="size-4" />
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
