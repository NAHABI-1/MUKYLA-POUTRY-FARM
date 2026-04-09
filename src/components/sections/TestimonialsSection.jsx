import { Quote } from "lucide-react";
import { testimonials } from "@/data/siteData";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function TestimonialsSection() {
  return (
    <SectionShell>
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Early trust signals that support a professional business image"
          description="These testimonials help communicate the kind of experience customers should expect from a clear and dependable poultry business."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08}>
              <figure className="surface-card h-full rounded-[1.75rem] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Quote className="h-5 w-5" />
                </div>
                <blockquote className="mt-5 text-base leading-8 text-muted-600">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-semibold text-ink-950">{testimonial.name}</p>
                  <p className="text-sm text-muted-600">{testimonial.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}

