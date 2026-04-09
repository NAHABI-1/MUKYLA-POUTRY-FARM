import { MessageCircle } from "lucide-react";
import { business } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(
        business.whatsappNumber,
        "Hello, I would like to inquire about your poultry products and services.",
      )}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with Mukyala Poultry Farmers Uganda Limited on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_-18px_rgba(31,90,55,0.85)] transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-eggshell"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/14">
        <span className="absolute h-full w-full animate-ping rounded-full bg-white/12" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
