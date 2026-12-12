"use client";

import { contact } from "@/lib/contact";

export function WhatsAppFab() {
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın"
      className="whatsapp-fab fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-7 sm:right-7"
    >
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path
          fill="currentColor"
          d="M19.11 17.34c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29s.98 2.66 1.12 2.84c.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.57.66.21 1.25.18 1.72.11.52-.08 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z"
        />
        <path
          fill="currentColor"
          d="M16.04 3.2C9.34 3.2 3.9 8.63 3.9 15.32c0 2.2.59 4.25 1.62 6.03L4 28.8l7.64-1.99a12.05 12.05 0 0 0 4.4.83c6.7 0 12.14-5.43 12.14-12.12S22.74 3.2 16.04 3.2zm0 21.96c-1.4 0-2.77-.37-3.97-1.07l-.28-.17-4.53 1.18 1.21-4.42-.18-.29a9.9 9.9 0 0 1-1.52-5.27c0-5.47 4.46-9.92 9.94-9.92s9.94 4.45 9.94 9.92-4.46 9.94-9.94 9.94z"
        />
      </svg>
      <span className="whatsapp-pulse absolute inset-0 rounded-2xl" aria-hidden="true" />
    </a>
  );
}
