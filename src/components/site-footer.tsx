import { contact } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#080e18] py-8 text-[#94a3b8]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="font-display text-xl tracking-wide text-[#ffb703]">ŞAŞMAZ OTO</div>
          <p className="mt-1 text-sm">{contact.tagline}</p>
        </div>
        <p className="text-sm">
          © 2026 Şaşmaz Oto · {contact.address}
        </p>
      </div>
    </footer>
  );
}
