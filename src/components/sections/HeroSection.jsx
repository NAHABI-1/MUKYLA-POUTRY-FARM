import { MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { business, heroHighlights, quickTrustPoints } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/layout/SectionShell";

export function HeroSection() {
  return (
    <SectionShell id="home" className="hero-glow overflow-hidden pt-32 sm:pt-36">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 bg-brand-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
              <MapPin className="h-4 w-4" />
              Busia, Uganda
            </div>
            <h1 className="mt-6 font-serif text-4xl leading-tight font-semibold text-ink-950 sm:text-5xl lg:text-6xl">
              Reliable Poultry Products and Real Farm Support You Can Trust
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-600">
              {business.name} supplies eggs, broilers, layers, chicks, and poultry-related
              support for homes, farmers, resellers, and businesses looking for clear service and
              dependable follow-through.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={buildWhatsAppUrl(
                  business.whatsappNumber,
                  "Hello, I would like to inquire about your poultry products and today's availability.",
                )}
                external
                icon
              >
                WhatsApp Us
              </Button>
              <Button href={`tel:${business.phoneTel}`} variant="secondary">
                <PhoneCall className="h-4 w-4" />
                Call Now
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {quickTrustPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.label}
                    className="inline-flex items-center gap-2 rounded-full border border-brand-700/12 bg-white/92 px-4 py-3 text-sm font-semibold text-ink-950 shadow-[0_16px_28px_-24px_rgba(22,60,38,0.45)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{point.label}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="soft-grid surface-card rounded-[2rem] p-4 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/farm/hens-layers-outdoor.jpeg"
                    alt="Layer hens outdoors at Mukyala Poultry Farmers Uganda Limited"
                    className="h-full min-h-[270px] w-full object-cover"
                  />
                </div>
                <div className="grid gap-4">
                  <img
                    src="/images/farm/egg-trays-stock.jpeg"
                    alt="Fresh eggs packed in trays for supply"
                    className="h-[150px] w-full rounded-[1.35rem] object-cover"
                    loading="eager"
                  />
                  <img
                    src="/images/farm/day-old-chicks-eggs.jpeg"
                    alt="Day-old chicks photographed with eggs"
                    className="h-[150px] w-full rounded-[1.35rem] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-3">
                {heroHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-[1.4rem] border border-line-300 bg-white/92 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-4 text-sm font-semibold text-ink-950">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-muted-600">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </SectionShell>
  );
}
