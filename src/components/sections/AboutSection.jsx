import { BadgeCheck, MapPin, PhoneCall } from "lucide-react";
import { aboutPoints, business, storyParagraphs } from "@/data/siteData";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  return (
    <SectionShell id="about">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="surface-card overflow-hidden rounded-[2rem]">
              <img
                src="/images/farm/mixed-flock-yard.jpeg"
                alt="Mixed poultry flock at Mukyala Poultry Farmers Uganda Limited"
                className="h-[360px] w-full object-cover sm:h-[460px]"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="About The Business"
              title="A Busia poultry business focused on trust, service, and practical agricultural value"
              description={`${business.name} is built to serve customers who want a serious poultry business they can contact with confidence. We focus on professional communication, dependable supply support, and a clear customer experience from inquiry to next step.`}
            />

            <div className="mt-8 space-y-4">
              {aboutPoints.map((point, index) => (
                <Reveal key={point} delay={index * 0.08}>
                  <div className="flex items-start gap-3 rounded-2xl border border-line-300 bg-white/90 p-4">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                    <p className="text-sm leading-7 text-muted-600">{point}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18} className="mt-8">
              <div className="surface-card rounded-[1.8rem] p-6 sm:p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-brand-700">
                  Our Story
                </p>
                <div className="mt-4 space-y-4">
                  {storyParagraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-muted-600 sm:text-[15px]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="surface-card rounded-3xl p-5">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-brand-700" />
                  <p className="text-sm font-semibold text-ink-950">{business.location}</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-600">
                  Serving households, farmers, resellers, and business buyers in Busia and
                  surrounding areas.
                </p>
              </div>
              <div className="surface-card rounded-3xl p-5">
                <div className="flex items-center gap-3">
                  <PhoneCall className="h-5 w-5 text-brand-700" />
                  <p className="text-sm font-semibold text-ink-950">Direct contact support</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-600">
                  Call or WhatsApp for availability, pricing, quantity, and other business
                  inquiries.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25} className="mt-8">
              <Button href="#contact" icon>
                Talk to the Farm
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
