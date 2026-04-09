import { Mail, MapPin, PhoneCall } from "lucide-react";
import { business, navigation } from "@/data/siteData";
import { Container } from "@/components/layout/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-line-300 bg-brand-800 text-white">
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <BrandLogo
            stacked
            imageClassName="h-24 w-24 rounded-full bg-white/5 p-1"
            textClassName="text-white"
          />
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/78">{business.description}</p>
          <div className="mt-5 space-y-3 text-sm text-white/82">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-harvest-100" />
              <span>{business.location}</span>
            </div>
            <div className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-harvest-100" />
              <a href={`tel:${business.phoneTel}`} className="transition hover:text-white">
                {business.phoneDisplay}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-harvest-100" />
              <a href={`mailto:${business.email}`} className="break-all transition hover:text-white">
                {business.email}
              </a>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-harvest-100">
            Quick Links
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-harvest-100">
            Trust and Support
          </p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-white/78">
            <p>Local poultry business serving Busia and surrounding areas.</p>
            <p>Bulk supply, customer inquiries, and practical poultry guidance available.</p>
            <p>For the fastest response, call or WhatsApp the business directly.</p>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/12">
        <Container className="flex flex-col gap-2 py-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <p>Built for trust, clarity, and future business growth.</p>
        </Container>
      </div>
    </footer>
  );
}
