"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { plans } from "@/data/plans";
import { site } from "@/data/site";
import { cn, formatINR, whatsappLink } from "@/lib/utils";
import { ButtonElement } from "@/components/ui/Button";
import {
  BUSINESS_EXPERIENCE,
  DEALER_BUSINESS_TYPES,
  DEALER_VOLUMES,
  ENQUIRY_LABELS,
  GENERAL_SUBJECTS,
  INVESTMENT_RANGES,
  LIMITS,
  validateEnquiry,
  type EnquiryType,
  type FieldErrors,
} from "@/lib/leads/schema";
import { getAttribution } from "@/lib/analytics/attribution";
import { trackEvent } from "@/lib/analytics/track";

/** Form variants map one-to-one onto enquiry types. */
export type EnquiryVariant = EnquiryType;

interface EnquiryFormProps {
  variant: EnquiryVariant;
  /** Product enquiries: slug and display name of the product on the page. */
  productSlug?: string;
  productName?: string;
  /** Business enquiries: pre-selected plan. */
  defaultPlanSlug?: string;
  title?: string;
  description?: string;
  className?: string;
}

type Values = {
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
  investmentRange: string;
  experience: string;
  planSlug: string;
  businessName: string;
  businessType: string;
  volume: string;
  subject: string;
  website: string;
  consent: boolean;
};

type Status = "idle" | "submitting" | "success" | "duplicate" | "error";

const FALLBACK_ERROR =
  "We could not save your enquiry right now. Please call or WhatsApp the JSD team to send it directly.";

const PRIVACY_NOTE =
  "We use these details only to respond to your enquiry. Read our privacy notice for details.";

function makeSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function emptyValues(defaultPlanSlug: string, variant: EnquiryVariant): Values {
  return {
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
    investmentRange: "",
    experience: "",
    planSlug: variant === "business" ? defaultPlanSlug || plans[0]?.slug || "" : "",
    businessName: "",
    businessType: "",
    volume: "",
    subject: variant === "general" ? GENERAL_SUBJECTS[0] : "",
    website: "",
    consent: false,
  };
}

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-100";
const labelClass = "mb-1.5 block text-xs font-semibold text-ink-soft";
const errorClass = "mt-1 flex items-center gap-1 text-[11px] font-medium text-red-600";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={errorClass}>
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function EnquiryForm({
  variant,
  productSlug = "",
  productName,
  defaultPlanSlug = "",
  title,
  description,
  className,
}: EnquiryFormProps) {
  const formId = useId();
  const [values, setValues] = useState<Values>(() => emptyValues(defaultPlanSlug, variant));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [submissionId, setSubmissionId] = useState(makeSubmissionId);
  const startedAt = useRef<number>(0);
  if (startedAt.current === 0) startedAt.current = Date.now();

  const heading =
    title ??
    (variant === "product"
      ? "Enquire about this product"
      : variant === "dealer"
        ? "Dealer & distributor enquiry"
        : variant === "business"
          ? "Request a business plan discussion"
          : "Send us an enquiry");

  const intro =
    description ??
    (variant === "product"
      ? "Share your requirement and our team will get back to you with current pricing, pack sizes and availability."
      : variant === "dealer"
        ? "Tell us about your business and the supply you need. The team will discuss terms, territory and a written quotation."
        : variant === "business"
          ? "Tell us a little about yourself and the plan you are considering. The team will respond with current details and a written quotation."
          : "Tell us what you need and the JSD team will respond.");

  const ids = {
    name: `${formId}-name`,
    phone: `${formId}-phone`,
    email: `${formId}-email`,
    city: `${formId}-city`,
    message: `${formId}-message`,
    investmentRange: `${formId}-investment`,
    experience: `${formId}-experience`,
    planSlug: `${formId}-plan`,
    businessName: `${formId}-business-name`,
    businessType: `${formId}-business-type`,
    volume: `${formId}-volume`,
    subject: `${formId}-subject`,
    consent: `${formId}-consent`,
  } as const;

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function buildPayload() {
    return {
      type: variant,
      submissionId,
      startedAt: startedAt.current,
      productSlug: variant === "product" ? productSlug : "",
      name: values.name,
      phone: values.phone,
      email: values.email,
      city: values.city,
      message: values.message,
      planSlug: variant === "business" ? values.planSlug : "",
      investmentRange: variant === "business" ? values.investmentRange : "",
      experience: variant === "business" ? values.experience : "",
      businessName: variant === "dealer" ? values.businessName : "",
      businessType: variant === "dealer" ? values.businessType : "",
      volume: variant === "dealer" ? values.volume : "",
      subject: variant === "general" ? values.subject : "",
      website: values.website,
      consent: values.consent,
    };
  }

  function whatsappMessage(): string {
    const plan = plans.find((item) => item.slug === values.planSlug);
    const lines = [
      `New enquiry from the JSD Paints website (${ENQUIRY_LABELS[variant]})`,
      variant === "product" && productName ? `Product: ${productName}` : null,
      variant === "business" && plan ? `Preferred plan: ${plan.code} – ${plan.name} (${formatINR(plan.headline)})` : null,
      variant === "business" && values.investmentRange ? `Investment capacity: ${values.investmentRange}` : null,
      variant === "business" && values.experience ? `Experience: ${values.experience}` : null,
      variant === "dealer" && values.businessName ? `Business: ${values.businessName}` : null,
      variant === "dealer" && values.businessType ? `Business type: ${values.businessType}` : null,
      variant === "dealer" && values.volume ? `Expected volume: ${values.volume}` : null,
      variant === "general" && values.subject ? `Subject: ${values.subject}` : null,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.email ? `Email: ${values.email}` : null,
      `City: ${values.city}`,
      values.message ? `Message: ${values.message}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function fireSuccessEvents(id: string) {
    const common = { form_type: variant, page_path: window.location.pathname };
    trackEvent("FormSubmissionSuccess", common, id);
    trackEvent("Lead", { ...common, value: 0, currency: "INR" }, id);
    if (variant === "product") {
      trackEvent("ProductEnquiry", { ...common, content_ids: [productSlug] }, id);
    } else if (variant === "business") {
      trackEvent("BusinessEnquiry", { ...common, content_ids: [values.planSlug] }, id);
    } else if (variant === "dealer") {
      trackEvent("DealerEnquiry", common, id);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const payload = buildPayload();
    const check = validateEnquiry(payload, { planSlugs: plans.map((plan) => plan.slug) });
    if (!check.ok) {
      setErrors(check.errors);
      const firstField = Object.keys(check.errors)[0];
      const target = firstField ? document.getElementById(ids[firstField as keyof typeof ids] ?? "") : null;
      target?.focus();
      return;
    }

    setErrors({});
    setServerMessage("");
    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ ...payload, attribution: getAttribution() }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        stored?: boolean;
        duplicate?: boolean;
        reference?: string;
        message?: string;
        errors?: FieldErrors;
      };

      if (response.ok && data.ok && data.stored) {
        setReference(data.reference ?? "");
        setSubmittedName(values.name.split(" ")[0] ?? "");
        setStatus("success");
        fireSuccessEvents(submissionId);
        return;
      }
      if (response.ok && data.ok && data.duplicate) {
        setStatus("duplicate");
        return;
      }
      if (response.status === 400 && data.errors) {
        setErrors(data.errors);
      }
      setServerMessage(data.message || FALLBACK_ERROR);
      setStatus("error");
    } catch {
      setServerMessage(FALLBACK_ERROR);
      setStatus("error");
    }
  }

  function resetForNewEnquiry() {
    setValues(emptyValues(defaultPlanSlug, variant));
    setErrors({});
    setServerMessage("");
    setReference("");
    setSubmissionId(makeSubmissionId());
    startedAt.current = Date.now();
    setStatus("idle");
  }

  const whatsappHref = whatsappLink(site.whatsapp.number, whatsappMessage());

  if (status === "success" || status === "duplicate") {
    return (
      <div
        className={cn("rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8", className)}
        role="status"
        aria-live="polite"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-ink">
          {status === "success"
            ? `Thank you${submittedName ? `, ${submittedName}` : ""}. We have received your enquiry.`
            : "We have already received this enquiry."}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {status === "success" ? (
            <>
              {reference ? (
                <>
                  Your reference is <strong className="font-semibold text-ink">{reference}</strong>.{" "}
                </>
              ) : null}
              The JSD team will follow up on the phone number you provided.
            </>
          ) : (
            "Your earlier enquiry is already with the JSD team, so it has not been sent twice."
          )}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-emerald-300 bg-white px-5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Also send on WhatsApp
          </a>
          {status === "success" ? (
            <ButtonElement variant="secondary" onClick={resetForNewEnquiry}>
              Send another enquiry
            </ButtonElement>
          ) : null}
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-ink-muted">
          WhatsApp messages are sent by you and are not counted as a submitted enquiry on this website.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("relative rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-7", className)}
      noValidate
    >
      <h3 className="font-display text-xl font-bold text-ink">{heading}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{intro}</p>

      {variant === "product" && productName ? (
        <div className="mt-4 rounded-2xl bg-cloud px-4 py-3 text-sm">
          <span className="text-xs font-semibold text-ink-muted">Product: </span>
          <span className="font-semibold text-ink">{productName}</span>
        </div>
      ) : null}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field id={ids.name} label="Full name" required error={errors.name} className="">
          <input
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${ids.name}-error` : undefined}
            placeholder="Your name"
            maxLength={LIMITS.name}
          />
        </Field>

        <Field id={ids.phone} label="Mobile / WhatsApp number" required error={errors.phone}>
          <input
            id={ids.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
            placeholder="10-digit mobile number"
          />
        </Field>

        <Field id={ids.city} label="City" required error={errors.city}>
          <input
            id={ids.city}
            name="city"
            type="text"
            autoComplete="address-level2"
            value={values.city}
            onChange={(event) => update("city", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? `${ids.city}-error` : undefined}
            placeholder="e.g. Chennai"
            maxLength={LIMITS.city}
          />
        </Field>

        <Field id={ids.email} label="Email" optional error={errors.email}>
          <input
            id={ids.email}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${ids.email}-error` : undefined}
            placeholder="you@example.com"
            maxLength={LIMITS.email}
          />
        </Field>

        {variant === "dealer" ? (
          <>
            <Field id={ids.businessName} label="Business name" required error={errors.businessName}>
              <input
                id={ids.businessName}
                name="businessName"
                type="text"
                autoComplete="organization"
                value={values.businessName}
                onChange={(event) => update("businessName", event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.businessName)}
                aria-describedby={errors.businessName ? `${ids.businessName}-error` : undefined}
                maxLength={LIMITS.businessName}
              />
            </Field>
            <Field id={ids.businessType} label="Business type" required error={errors.businessType}>
              <select
                id={ids.businessType}
                name="businessType"
                value={values.businessType}
                onChange={(event) => update("businessType", event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.businessType)}
                aria-describedby={errors.businessType ? `${ids.businessType}-error` : undefined}
              >
                <option value="">Select your business type</option>
                {DEALER_BUSINESS_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field id={ids.volume} label="Expected order volume" optional error={errors.volume} className="sm:col-span-2">
              <select
                id={ids.volume}
                name="volume"
                value={values.volume}
                onChange={(event) => update("volume", event.target.value)}
                className={inputClass}
              >
                <option value="">Select an option (optional)</option>
                {DEALER_VOLUMES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </>
        ) : null}

        {variant === "business" ? (
          <>
            <Field id={ids.planSlug} label="Preferred business plan" required error={errors.planSlug}>
              <select
                id={ids.planSlug}
                name="planSlug"
                value={values.planSlug}
                onChange={(event) => update("planSlug", event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.planSlug)}
                aria-describedby={errors.planSlug ? `${ids.planSlug}-error` : undefined}
              >
                <option value="">Select a plan</option>
                {plans.map((plan) => (
                  <option key={plan.slug} value={plan.slug}>
                    {plan.code} – {plan.name} ({formatINR(plan.headline)})
                  </option>
                ))}
              </select>
            </Field>
            <Field id={ids.investmentRange} label="Investment capacity" required error={errors.investmentRange}>
              <select
                id={ids.investmentRange}
                name="investmentRange"
                value={values.investmentRange}
                onChange={(event) => update("investmentRange", event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.investmentRange)}
                aria-describedby={errors.investmentRange ? `${ids.investmentRange}-error` : undefined}
              >
                <option value="">Select a range</option>
                {INVESTMENT_RANGES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field id={ids.experience} label="Existing business experience" optional error={errors.experience} className="sm:col-span-2">
              <select
                id={ids.experience}
                name="experience"
                value={values.experience}
                onChange={(event) => update("experience", event.target.value)}
                className={inputClass}
              >
                <option value="">Select an option (optional)</option>
                {BUSINESS_EXPERIENCE.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </>
        ) : null}

        {variant === "general" ? (
          <Field id={ids.subject} label="Subject" required error={errors.subject} className="sm:col-span-2">
            <select
              id={ids.subject}
              name="subject"
              value={values.subject}
              onChange={(event) => update("subject", event.target.value)}
              className={inputClass}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? `${ids.subject}-error` : undefined}
            >
              {GENERAL_SUBJECTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        ) : null}

        <Field
          id={ids.message}
          label="Message"
          required={variant === "general"}
          optional={variant !== "general"}
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id={ids.message}
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-ink shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-red-400"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${ids.message}-error` : undefined}
            maxLength={LIMITS.message}
            placeholder={
              variant === "product"
                ? "Pack sizes, quantity, surface or project details."
                : variant === "dealer"
                  ? "Your location, existing outlets or dealer network, and the products you want to stock."
                  : variant === "business"
                    ? "Your location, current business and what you would like to know."
                    : "Tell us what you need."
            }
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and screen readers. Bots that fill every field will be rejected. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-website`}>Website (leave blank)</label>
        <input
          id={`${formId}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-soft">
          <input
            id={ids.consent}
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-brand-600 focus:ring-brand-500"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${ids.consent}-error` : undefined}
          />
          <span>
            I agree that JSD Paints / Jaskan SD Technologies India Pvt Ltd may contact me by phone or WhatsApp about
            this enquiry. {PRIVACY_NOTE}
          </span>
        </label>
        <FieldError id={`${ids.consent}-error`} message={errors.consent} />
      </div>

      <div aria-live="polite" className="mt-4">
        {status === "error" ? (
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p className="font-semibold">{serverMessage}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send on WhatsApp
              </a>
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex h-10 items-center justify-center rounded-full border border-red-200 bg-white px-4 text-xs font-semibold text-ink hover:bg-red-50"
              >
                Call {site.phones[0].display}
              </a>
            </div>
          </div>
        ) : null}
      </div>

      <ButtonElement type="submit" variant="primary" size="lg" className="mt-5 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending your enquiry…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit enquiry
          </>
        )}
      </ButtonElement>

      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-muted">
        Fields marked * are required. Your enquiry is saved only when the form confirms it. WhatsApp and phone calls
        are separate options.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required = false,
  optional = false,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}{" "}
        {required ? <span className="text-red-500">*</span> : null}
        {optional ? <span className="font-normal text-ink-muted">(optional)</span> : null}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
