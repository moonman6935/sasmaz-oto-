"use client";

import { motion } from "framer-motion";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealItem, ScrollOrchestra } from "@/components/scroll-reveal";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { contact } from "@/lib/contact";

const details = [
  { icon: MapPin, label: "Adres", value: contact.address },
  { icon: Clock3, label: "Çalışma saatleri", value: contact.hours },
  {
    icon: Mail,
    label: "E-posta",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
];

export function ContactBlock() {
  return (
    <section id="iletisim" className="relative overflow-hidden py-24 sm:py-32">
      <div className="contact-glow pointer-events-none absolute left-1/2 top-0 size-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full" />

      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-8">
        <ScrollOrchestra>
          <RevealItem>
            <p className="eyebrow">İletişim</p>
            <h2 className="section-title mx-auto mt-3 max-w-3xl">
              Gece gündüz açığız.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-slate-400">
              Yazıyla çözülmeyen arıza ustası. Ankara Sincan&apos;da bir
              telefonla usta ve ekip yola çıksın.
            </p>
          </RevealItem>

          <RevealItem>
            <motion.a
              href={`tel:${contact.phoneTel}`}
              whileHover={{ scale: 1.03 }}
              className="mt-10 inline-block bg-[linear-gradient(90deg,#ffb020,#ff7a00)] bg-clip-text font-display text-6xl font-extrabold tracking-tight text-transparent sm:text-8xl lg:text-9xl"
            >
              {contact.phoneDisplay}
            </motion.a>
          </RevealItem>

          <RevealItem>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<a href={`tel:${contact.phoneTel}`} />}
                className="cta-glow h-14 gap-2.5 rounded-full bg-[linear-gradient(90deg,#ffb020,#ff7a00)] px-8 text-base font-bold text-[#0b1220] hover:brightness-110"
              >
                <Phone className="size-5" />
                Hemen Ara
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" />
                }
                className="h-14 gap-2.5 rounded-full bg-[#25D366] px-8 text-base font-bold text-white hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon className="size-6" />
                WhatsApp&apos;tan Yaz
              </Button>
            </div>
          </RevealItem>

          <div className="mt-16 grid gap-4 text-left sm:grid-cols-3">
            {details.map(({ icon: Icon, label, value, href }) => {
              const Tag = href ? "a" : "div";
              return (
                <RevealItem key={label}>
                  <Tag
                    href={href}
                    className="group flex h-full items-start gap-4 rounded-3xl border border-white/10 bg-[#0d1525] p-6 transition hover:border-[#ffb020]/40"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#ffb020]/10 text-[#ffb020]">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                        {label}
                      </span>
                      <span className="mt-1.5 block break-words text-base text-white">
                        {value}
                      </span>
                    </span>
                  </Tag>
                </RevealItem>
              );
            })}
          </div>
        </ScrollOrchestra>
      </div>
    </section>
  );
}
