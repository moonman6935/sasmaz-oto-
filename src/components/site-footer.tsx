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
      <p className="mx-auto mt-6 max-w-6xl border-t border-white/5 pt-5 pl-5 pr-24 text-xs sm:px-8 sm:text-center">
        Bu site{" "}
        <a
          href="https://dexbt.tr"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-slate-300 underline decoration-[#ffb020]/60 underline-offset-4 transition-colors hover:text-[#ffb020]"
        >
          Dex Bilgi Teknolojileri
        </a>{" "}
        tarafından yapılmıştır, tüm hakları saklıdır.
      </p>
    </footer>
  );
}
