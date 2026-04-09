import { services } from "@/data/siteData";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection() {
  return (
    <SectionShell id="services" className="bg-white/58">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Services designed for real poultry customers, farmers, and business buyers"
          description="The business is positioned to support both direct product purchases and practical poultry-related guidance as it grows."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 0.08}>
                <article className="surface-card h-full rounded-[1.75rem] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink-950">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-600">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </SectionShell>
  );
}

