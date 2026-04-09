import { ArrowRight } from "lucide-react";
import { business, products } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ProductsSection() {
  return (
    <SectionShell id="products">
      <Container>
        <SectionHeading
          eyebrow="Products"
          title="Poultry products for households, growing farms, and business supply"
          description="Our product presentation is simple and business-focused: customers should quickly understand what is available and how to inquire."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.name} delay={index * 0.06}>
              <article className="surface-card group flex h-full flex-col overflow-hidden rounded-[1.8rem]">
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-ink-950">{product.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted-600">{product.summary}</p>
                  <div className="mt-6">
                    <Button
                      href={buildWhatsAppUrl(
                        business.whatsappNumber,
                        `Hello, I would like to inquire about ${product.name.toLowerCase()} from Mukyala Poultry Farmers Uganda Limited.`,
                      )}
                      external
                      variant="secondary"
                    >
                      Ask About {product.name}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}

