import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, MessageCircle, PhoneCall } from "lucide-react";
import { business, faqs } from "@/data/siteData";
import { cn } from "@/utils/cn";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FAQSection() {
  const [openItem, setOpenItem] = useState(0);

  return (
    <SectionShell id="faq" className="bg-white/58">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Reliable answers that help buyers inquire with confidence"
              description="This section is designed to answer the questions people usually ask before calling, travelling, or placing an inquiry. The goal is to reduce uncertainty and build trust before the first conversation."
            />

            <Reveal delay={0.1} className="mt-8 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-line-300 bg-white/92 px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <p className="text-sm leading-7 text-muted-600">
                  Straight answers on availability, pricing approach, service area, and inquiry
                  process.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-line-300 bg-white/92 px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <p className="text-sm leading-7 text-muted-600">
                  Written in a practical way for households, farmers, traders, and business buyers
                  in Uganda.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-6 rounded-[1.8rem] bg-brand-800 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-harvest-100">
                Need a direct answer?
              </p>
              <p className="mt-3 text-sm leading-7 text-white/78">
                If your question is not covered below, contact us directly and we will guide you on
                availability, quantity, pricing, or next steps.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={buildWhatsAppUrl(
                    business.whatsappNumber,
                    "Hello, I have a question about your poultry products and services.",
                  )}
                  external
                  className="bg-white text-brand-800 hover:bg-eggshell"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </Button>
                <Button
                  href={`tel:${business.phoneTel}`}
                  variant="secondary"
                  className="border-white/18 bg-white/8 text-white hover:bg-white/14"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call Now
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openItem === index;

              return (
                <Reveal key={item.question} delay={index * 0.04}>
                  <article className="surface-card rounded-[1.5rem]">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                      onClick={() => setOpenItem(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-extrabold text-brand-700">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base font-semibold text-ink-950">{item.question}</span>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-brand-700 transition duration-200",
                          isOpen ? "rotate-180" : "",
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-7 text-muted-600 sm:px-6 sm:pb-6">
                            {item.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
