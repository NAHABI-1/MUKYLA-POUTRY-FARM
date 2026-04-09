import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, PhoneCall, X } from "lucide-react";
import { business, navigation } from "@/data/siteData";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/layout/Container";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        isScrolled
          ? "border-line-300 bg-eggshell/95 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-eggshell/75 backdrop-blur-md",
      )}
    >
      <Container className="flex min-h-[76px] items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3" aria-label={business.name}>
          <BrandLogo
            imageClassName="h-12 w-12 sm:h-14 sm:w-14"
            textClassName="max-w-[14rem] text-ink-950 sm:max-w-none"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-600 transition hover:text-brand-800"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${business.phoneTel}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 transition hover:text-brand-700"
          >
            <PhoneCall className="h-4 w-4" />
            {business.phoneDisplay}
          </a>
          <Button href="#contact">Request Information</Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-300 bg-white text-ink-950 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="border-t border-line-300 bg-eggshell lg:hidden"
          >
            <Container className="flex flex-col gap-5 py-5">
              <nav aria-label="Mobile" className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl border border-transparent px-4 py-3 text-base font-semibold text-ink-950 transition hover:border-line-300 hover:bg-white"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="surface-card rounded-3xl p-4">
                <BrandLogo
                  imageClassName="h-14 w-14"
                  textClassName="text-ink-950"
                  className="mb-4"
                />
                <p className="text-sm font-semibold text-ink-950">Need a quick response?</p>
                <p className="mt-1 text-sm text-muted-600">
                  Call or WhatsApp us for availability, pricing, and next steps.
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  <Button href={`tel:${business.phoneTel}`} variant="secondary">
                    Call {business.phoneDisplay}
                  </Button>
                  <Button href="#contact" onClick={() => setIsOpen(false)}>
                    Contact the Farm
                  </Button>
                </div>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
