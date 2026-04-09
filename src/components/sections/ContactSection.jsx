import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { business, contactCards, products } from "@/data/siteData";
import { buildInquiryMessage, buildWhatsAppUrl } from "@/utils/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionShell } from "@/components/layout/SectionShell";
import { FormField } from "@/components/ui/FormField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const interestOptions = [
  ...products.map((product) => ({ label: product.name, value: product.name })),
  { label: "Training and consultancy", value: "Training and consultancy" },
  { label: "Bulk supply inquiry", value: "Bulk supply inquiry" },
  { label: "General poultry guidance", value: "General poultry guidance" },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      responseMethod: "WhatsApp",
    },
  });

  const onSubmit = async (values) => {
    const message = buildInquiryMessage(values);
    const url = buildWhatsAppUrl(business.whatsappNumber, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    reset({ responseMethod: "WhatsApp" });
  };

  return (
    <SectionShell id="contact" className="bg-white/58">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Make your inquiry in a way that feels quick, clear, and professional"
              description="For the fastest response, call or WhatsApp us with the product you need, quantity, and your location. You can also use the form below to prepare your inquiry."
            />

            <div className="mt-8 space-y-4">
              {contactCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <Reveal key={card.title} delay={index * 0.06}>
                    <article className="surface-card rounded-[1.6rem] p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
                            {card.title}
                          </p>
                          {card.href ? (
                            <a
                              href={card.href}
                              className="mt-2 block text-base font-semibold text-ink-950 transition hover:text-brand-700"
                            >
                              {card.detail}
                            </a>
                          ) : (
                            <p className="mt-2 text-base font-semibold text-ink-950">{card.detail}</p>
                          )}
                          <p className="mt-2 text-sm leading-7 text-muted-600">{card.supporting}</p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.12} className="mt-6">
              <div className="surface-card overflow-hidden rounded-[1.8rem]">
                <div className="border-b border-line-300 px-5 py-4 sm:px-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
                    Google Maps Location
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-600">
                    Plus code: {business.plusCode}
                  </p>
                </div>
                <iframe
                  title="Mukyala Poultry Farmers Uganda Limited location in Busia"
                  src={business.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[280px] w-full border-0"
                  allowFullScreen
                />
                <div className="px-5 py-4 sm:px-6">
                  <Button href={business.mapDirectionsUrl} external variant="secondary">
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="mt-6 rounded-[1.8rem] bg-brand-800 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-harvest-100">
                Preferred contact path
              </p>
              <div className="mt-4 space-y-3 text-sm leading-7 text-white/78">
                <p>1. Tell us what product or service you need.</p>
                <p>2. Share quantity and your location.</p>
                <p>3. We guide you on availability, pricing, and the next step.</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="surface-card rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-ink-950">Inquiry Form</h3>
                  <p className="text-sm text-muted-600">
                    This form prepares your message and opens WhatsApp so you can send it directly.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-[1.6rem] border border-brand-100 bg-brand-50 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-success-500" />
                    <div>
                      <p className="text-sm font-semibold text-ink-950">Inquiry prepared successfully</p>
                      <p className="mt-1 text-sm leading-7 text-muted-600">
                        A WhatsApp message has been opened for you. Please press send in WhatsApp to
                        complete the inquiry.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
                <FormField
                  label="Full Name"
                  name="fullName"
                  placeholder="Your full name"
                  register={register}
                  errors={errors}
                  rules={{ required: "Please enter your full name." }}
                />
                <FormField
                  label="Phone Number"
                  name="phone"
                  placeholder="+256..."
                  register={register}
                  errors={errors}
                  rules={{
                    required: "Please enter your phone number.",
                    pattern: {
                      value: /^(\+?256|0)[0-9]{9}$/i,
                      message: "Please enter a valid Uganda phone number.",
                    },
                  }}
                />
                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Optional email address"
                  register={register}
                  errors={errors}
                  rules={{
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address.",
                    },
                  }}
                />
                <FormField
                  label="Your Location"
                  name="location"
                  placeholder="Busia or your area"
                  register={register}
                  errors={errors}
                  rules={{ required: "Please enter your location." }}
                />
                <FormField
                  label="Product or Service Needed"
                  name="interest"
                  type="select"
                  placeholder="Select product or service"
                  options={interestOptions}
                  register={register}
                  errors={errors}
                  rules={{ required: "Please select what you need." }}
                />
                <FormField
                  label="Preferred Response"
                  name="responseMethod"
                  type="select"
                  placeholder="Select response method"
                  options={[
                    { label: "WhatsApp", value: "WhatsApp" },
                    { label: "Phone call", value: "Phone call" },
                    { label: "Email", value: "Email" },
                  ]}
                  register={register}
                  errors={errors}
                  rules={{ required: "Please choose a response method." }}
                />
                <FormField
                  label="Quantity"
                  name="quantity"
                  placeholder="Optional quantity"
                  register={register}
                  errors={errors}
                />
                <div className="hidden sm:block" aria-hidden="true" />
                <div className="sm:col-span-2">
                  <FormField
                    label="Message"
                    name="message"
                    type="textarea"
                    placeholder="Tell us what you need and any extra details."
                    register={register}
                    errors={errors}
                    rules={{ required: "Please enter your message." }}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full sm:w-auto" icon disabled={isSubmitting}>
                    {isSubmitting ? "Preparing Inquiry..." : "Send Inquiry on WhatsApp"}
                  </Button>
                  <p className="mt-3 text-sm leading-7 text-muted-600">
                    If you prefer, you can also call{" "}
                    <a href={`tel:${business.phoneTel}`} className="font-semibold text-brand-700">
                      {business.phoneDisplay}
                    </a>{" "}
                    or email{" "}
                    <a href={`mailto:${business.email}`} className="font-semibold text-brand-700">
                      {business.email}
                    </a>
                    .
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </SectionShell>
  );
}
