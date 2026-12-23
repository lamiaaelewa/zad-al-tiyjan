import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/config/site";

export function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href={`https://wa.me/${site.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed end-4 bottom-4 sm:bottom-6 z-50 flex items-center gap-3 sm:end-8"
      aria-label={label}
    >
      <span className="hidden rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-white shadow-lg sm:block">{label}</span>
      <span className="flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-whatsapp text-white shadow-lg ring-2 sm:ring-4 ring-white/70 transition-transform group-hover:scale-105 group-hover:-rotate-3">
        <FaWhatsapp className="size-7 sm:size-8" />
      </span>
    </a>
  );
}
