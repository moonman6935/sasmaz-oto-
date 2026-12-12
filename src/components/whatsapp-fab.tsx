import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { contact } from "@/lib/contact";

export function WhatsAppFab() {
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın"
      className="whatsapp-fab fixed bottom-16 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.4)] transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:bottom-20 md:right-6"
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
