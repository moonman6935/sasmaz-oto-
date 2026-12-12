import { contact } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-8 text-sm text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 py-0 pl-5 pr-24 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-display text-lg font-extrabold tracking-wide text-white">
            ŞAŞMAZ <span className="text-[#ffb020]">OTO</span>
          </span>
          <span className="ml-3">{contact.tagline}</span>
        </p>
        <p>© 2026 Şaşmaz Oto · {contact.address}</p>
      </div>
    </footer>
  );
}
