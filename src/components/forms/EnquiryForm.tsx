"use client";

import { useId, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { plans } from "@/data/plans";
import { productCategories } from "@/data/products";
import { site } from "@/data/site";
import { cn, formatINR, whatsappLink } from "@/lib/utils";
import { ButtonElement } from "@/components/ui/Button";

type Variant = "product" | "franchise" | "contact";

interface EnquiryFormProps {
  variant?: Variant;
  defaultCategory?: string;
  defaultPlan?: string;
  productName?: string;
  title?: string;
  description?: string;
  className?: string;
}

interface FormValues {
  name: string;
  phone: string;
  city: string;
  category: string;
  plan: string;
  investment: string;
  experience: string;
  subject: string;
  message: string;
  consent: boolean;
  company: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const investmentOptions = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹2,00,000",
  "₹2,00,000 – ₹4,00,000",
  "₹4,00,000 – ₹10,00,000",
  "Above ₹10,00,000",
  "Need guidance",
];

const experienceOptions = [
  "No prior paint business experience",
  "Paint shop / retail",
  "Trading / distribution",
  "Painting contractor",
  "Manufacturing / industrial",
  "Other",
];

const subjectOptions = [
  "Product enquiry",
  "Dealer / distributor enquiry",
  "Business opportunity",
  "Bulk / project requirement",
  "General enquiry",
];

function validatePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const national =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
  return /^[6-9]\d{9}$/.test(national);
}

export function EnquiryForm({
  variant = "product",
  defaultCategory = "",
  defaultPlan = "",
  productName,
  title,
  description,
  className,
}: EnquiryFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    city: "",
    category: defaultCategory || (variant === "product" ? "" : ""),
    plan:
      defaultPlan ||
      (variant === "franchise" ? plans[0]?.slug ?? "" : ""),
    investment: "",
    experience: "",
    subject: variant === "contact" ? subjectOptions[0] : "",
    message: "",
    consent: false,
    company: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [preparedLink, setPreparedLink] = useState("");
  const [endpointNote, setEndpointNote] = useState("");

  const heading =
    title ??
    (variant === "franchise"
      ? "Request a business plan discussion"
      : variant === "contact"
        ? "Send us an enquiry"
        : "Enquire about this product");

  const intro =
    description ??
    (variant === "franchise"
      ? "Tell us a little about yourself and the plan you are considering. The team will respond with current details and a written quotation."
      : "Share your requirement and our team will get in touch with current pricing, pack sizes and availability.");

  const messagePreview = useMemo(() => {
    const lines = [
      `New enquiry from the JSD Paints website`,
      productName ? `Product: ${productName}` : null,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `City: ${values.city}`,
      variant === "product" && values.category
        ? `Product category: ${values.category}`
        : null,
      variant === "franchise" && values.plan
        ? `Preferred plan: ${plans.find((p) => p.slug === values.plan)?.code ?? ""} – ${plans.find((p) => p.slug === values.plan)?.name ?? ""}`
        : null,
      variant === "franchise" && values.investment
        ? `Investment capacity: ${values.investment}`
        : null,
      variant === "franchise" && values.experience
        ? `Existing experience: ${values.experience}`
        : null,
      variant === "contact" && values.subject
        ? `Subject: ${values.subject}`
        : null,
      values.message ? `Message: ${values.message}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  }, [values, variant, productName]);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!validatePhone(values.phone))
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (values.city.trim().length < 2) next.city = "Please enter your city.";
    if (variant === "product" && !values.category)
      next.category = "Select a product category.";
    if (variant === "franchise" && !values.plan)
      next.plan = "Select a preferred business plan.";
    if (variant === "franchise" && !values.investment)
      next.investment = "Select your investment range.";
    if (variant === "contact" && !values.subject)
      next.subject = "Select a subject.";
    if (variant === "contact" && values.message.trim().length < 10)
      next.message = "Please add a little more detail (at least 10 characters).";
    if (!values.consent)
      next.consent = "Please agree to be contacted about this enquiry.";
    if (values.company) next.company = "Spam detected.";
    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      const el = document.getElementById(`${formId}-${first}`);
      el?.focus();
      return;
    }

    setStatus("submitting");
    setEndpointNote("");

    if (site.enquiryEndpoint) {
      try {
        const response = await fetch(site.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            variant,
            productName,
            ...values,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!response.ok) throw new Error("Endpoint rejected the request");
      } catch {
        setEndpointNote(
          "The online form service could not be reached, so your enquiry has been prepared on WhatsApp instead.",
        );
      }
    }

    const link = whatsappLink(site.whatsapp.number, messagePreview);
    setPreparedLink(link);
    setStatus("success");
    window.open(link, "_blank", "noopener,noreferrer");
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-ink">
          Your enquiry is ready
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          We have prepared your details as a WhatsApp message. Press the button
          below to send it to the JSD Paints team.
        </p>
        {endpointNote ? (
          <p className="mt-2 rounded-xl bg-white/70 px-3 py-2 text-xs text-ink-soft">
            {endpointNote}
          </p>
        ) : null}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={preparedLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Open WhatsApp
          </a>
          <ButtonElement
            variant="secondary"
            onClick={() => {
              setStatus("idle");
              setValues((current) => ({
                ...current,
                message: "",
                consent: false,
              }));
            }}
          >
            Send another enquiry
          </ButtonElement>
        </div>
        <p className="mt-5 border-t border-emerald-200 pt-4 text-[11px] leading-relaxed text-ink-muted">
          This website does not store your enquiry on a server
          {site.enquiryEndpoint
            ? " beyond the configured enquiry endpoint"
            : ""}. WhatsApp is the delivery channel, so please press “Open
          WhatsApp” and send the prepared message to reach our team.
        </p>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-100";
  const labelClass = "mb-1.5 block text-xs font-semibold text-ink-soft";
  const errorClass = "mt-1 flex items-center gap-1 text-[11px] font-medium text-red-600";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-7",
        className,
      )}
      noValidate
    >
      <h3 className="font-display text-xl font-bold text-ink">{heading}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{intro}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClass}>
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id={`${formId}-name-error`} className={errorClass}>
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className={labelClass}>
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            placeholder="10-digit mobile number"
          />
          {errors.phone ? (
            <p id={`${formId}-phone-error`} className={errorClass}>
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-city`} className={labelClass}>
            City <span className="text-red-500">*</span>
          </label>
          <input
            id={`${formId}-city`}
            name="city"
            type="text"
            autoComplete="address-level2"
            value={values.city}
            onChange={(event) => update("city", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? `${formId}-city-error` : undefined}
            placeholder="e.g. Chennai"
          />
          {errors.city ? (
            <p id={`${formId}-city-error`} className={errorClass}>
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.city}
            </p>
          ) : null}
        </div>

        {variant === "product" ? (
          <div>
            <label htmlFor={`${formId}-category`} className={labelClass}>
              Product category <span className="text-red-500">*</span>
            </label>
            <select
              id={`${formId}-category`}
              name="category"
              value={values.category}
              onChange={(event) => update("category", event.target.value)}
              className={inputClass}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? `${formId}-category-error` : undefined}
            >
              <option value="">Select a category</option>
              {productCategories.map((category) => (
                <option key={category.slug} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category ? (
              <p id={`${formId}-category-error`} className={errorClass}>
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.category}
              </p>
            ) : null}
          </div>
        ) : null}

        {variant === "franchise" ? (
          <>
            <div>
              <label htmlFor={`${formId}-plan`} className={labelClass}>
                Preferred business plan <span className="text-red-500">*</span>
              </label>
              <select
                id={`${formId}-plan`}
                name="plan"
                value={values.plan}
                onChange={(event) => update("plan", event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.plan)}
                aria-describedby={errors.plan ? `${formId}-plan-error` : undefined}
              >
                <option value="">Select a plan</option>
                {plans.map((plan) => (
                  <option key={plan.slug} value={plan.slug}>
                    {plan.code} – {plan.name} ({formatINR(plan.headline)})
                  </option>
                ))}
              </select>
              {errors.plan ? (
                <p id={`${formId}-plan-error`} className={errorClass}>
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errors.plan}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor={`${formId}-investment`} className={labelClass}>
                Investment capacity <span className="text-red-500">*</span>
              </label>
              <select
                id={`${formId}-investment`}
                name="investment"
                value={values.investment}
                onChange={(event) => update("investment", event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.investment)}
                aria-describedby={
                  errors.investment ? `${formId}-investment-error` : undefined
                }
              >
                <option value="">Select a range</option>
                {investmentOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.investment ? (
                <p id={`${formId}-investment-error`} className={errorClass}>
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errors.investment}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${formId}-experience`} className={labelClass}>
                Existing business experience
              </label>
              <select
                id={`${formId}-experience`}
                name="experience"
                value={values.experience}
                onChange={(event) => update("experience", event.target.value)}
                className={inputClass}
              >
                <option value="">Select an option (optional)</option>
                {experienceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : null}

        {variant === "contact" ? (
          <div>
            <label htmlFor={`${formId}-subject`} className={labelClass}>
              Subject <span className="text-red-500">*</span>
            </label>
            <select
              id={`${formId}-subject`}
              name="subject"
              value={values.subject}
              onChange={(event) => update("subject", event.target.value)}
              className={inputClass}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? `${formId}-subject-error` : undefined}
            >
              {subjectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.subject ? (
              <p id={`${formId}-subject-error`} className={errorClass}>
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.subject}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-message`} className={labelClass}>
            Message{" "}
            {variant === "contact" ? (
              <span className="text-red-500">*</span>
            ) : (
              <span className="font-normal text-ink-muted">(optional)</span>
            )}
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-ink shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-red-400"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${formId}-message-error` : undefined}
            placeholder={
              variant === "franchise"
                ? "Tell us about your location, current business and what you would like to know."
                : "Tell us what you need — products, pack sizes, quantity or project details."
            }
          />
          {errors.message ? (
            <p id={`${formId}-message-error`} className={errorClass}>
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input
          id={`${formId}-company`}
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(event) => update("company", event.target.value)}
        />
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-soft">
          <input
            id={`${formId}-consent`}
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-brand-600 focus:ring-brand-500"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
          />
          <span>
            I agree to be contacted by JSD Paints / Jaskan SD Technologies India
            Pvt Ltd about this enquiry. I understand my details will be sent to
            the team through WhatsApp.
          </span>
        </label>
        {errors.consent ? (
          <p id={`${formId}-consent-error`} className={errorClass}>
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {errors.consent}
          </p>
        ) : null}
      </div>

      <ButtonElement
        type="submit"
        variant="primary"
        size="lg"
        className="mt-5 w-full"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Preparing enquiry…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit enquiry
          </>
        )}
      </ButtonElement>

      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-muted">
        Required fields are marked *. This form does not store data on this
        website; it prepares your message for WhatsApp
        {site.enquiryEndpoint ? " and posts to the configured enquiry endpoint" : ""}.
      </p>
    </form>
  );
}
