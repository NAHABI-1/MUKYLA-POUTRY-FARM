import { CheckCircle2, PhoneCall } from "lucide-react";
import { business, reasons } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const trustSignals = [
  "Real farm photos and grounded business presentation",
  "Fast direct response on phone and WhatsApp",
  "Support for homes, farmers, traders, and bulk buyers",
];

const highlightStats = [
  { value: "5+", label: "Core poultry product lines" },
  { value: "Busia", label: "Local market presence" },
  { value: "Direct", label: "Phone and WhatsApp inquiry flow" },
];

export function WhyChooseUsSection() {
  return (
    <SectionShell className="relative overflow-hidden bg-brand-800 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,223,178,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_24%)]"
      />
      <Container>
        <div className="relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A stronger reason to buy from Mukyala Poultry Farmers"
              description="This section is designed to make one thing clear: customers are not just contacting another poultry seller. They are reaching a business that wants to be known for trust, responsiveness, and serious agricultural service."
              className="[&_h2]:text-white [&_p]:text-white/74 [&_p:first-child]:text-harvest-100"
            />

            <div className="mt-8 space-y-3">
              {trustSignals.map((item, index) => (
                <Reveal key={item} delay={index * 0.06}>
                  <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/6 px-4 py-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-harvest-100" />
                    <p className="text-sm leading-7 text-white/80">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={buildWhatsAppUrl(
                  business.whatsappNumber,
                  "Hello, I would like to inquire about your poultry products and services.",
                )}
                external
                className="bg-white text-brand-800 hover:bg-eggshell"
              >
                WhatsApp for Quick Response
              </Button>
              <Button
                href={`tel:${business.phoneTel}`}
                variant="secondary"
                className="border-white/18 bg-white/8 text-white hover:bg-white/14"
              >
                <PhoneCall className="h-4 w-4" />
                Call {business.phoneDisplay}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[2rem] border border-white/12 bg-white/6 p-4 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-5">
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img
                  src="/images/farm/mixed-flock-yard.jpeg"
                  alt="Mixed poultry flock showing the real farm environment at Mukyala Poultry Farmers"
                  className="h-[320px] w-full object-cover sm:h-[420px]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-800/88 via-brand-800/36 to-transparent p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-harvest-100">
                    Real Farm. Real Service. Real Confidence.
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-7 text-white/84">
                    We are building a poultry business image that looks professional because the
                    work behind it is real and customer-focused.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {highlightStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.35rem] border border-white/12 bg-brand-800/72 px-4 py-4"
                  >
                    <p className="text-2xl font-extrabold text-white">{item.value}</p>
                    <p className="mt-2 text-sm leading-6 text-white/72">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative mt-10">
          <div className="rounded-[1.8rem] border border-harvest-100/18 bg-gradient-to-r from-harvest-100/10 via-white/7 to-harvest-100/10 px-5 py-5 sm:px-6">
            <div className="grid gap-4 text-sm leading-7 text-white/80 md:grid-cols-3">
              <p>
                <span className="font-semibold text-white">Professional first impression:</span>{" "}
                buyers should immediately feel they are dealing with a serious business.
              </p>
              <p>
                <span className="font-semibold text-white">Practical value:</span> the site shows
                clear products, direct contact options, and real farm activity.
              </p>
              <p>
                <span className="font-semibold text-white">Repeat-business potential:</span> the
                messaging is built to encourage trust beyond a single transaction.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="relative mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Reveal key={reason.title} delay={index * 0.06}>
                <article className="group h-full rounded-[1.75rem] border border-white/12 bg-white/7 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-harvest-100 transition duration-300 group-hover:bg-harvest-100/16">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.24em] text-harvest-100/80">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/74">{reason.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="relative mt-10">
          <Button href="#contact" className="bg-white text-brand-800 hover:bg-eggshell" icon>
            Contact Mukyala Poultry Farmers
          </Button>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
