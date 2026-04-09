import { galleryImages } from "@/data/siteData";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function GallerySection() {
  return (
    <SectionShell id="gallery" className="bg-white/58">
      <Container>
        <SectionHeading
          eyebrow="Real Farm Photos"
          title="A visual look at the farm, birds, eggs, chicks, and poultry support"
          description="These are the actual photos provided for the project and help the website feel more authentic, local, and trustworthy."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.04}>
              <figure className="group surface-card overflow-hidden rounded-[1.5rem]">
                <div className="overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-medium text-ink-950">
                  {image.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}

