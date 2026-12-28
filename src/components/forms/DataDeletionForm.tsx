"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/utils";
import { ButtonElement } from "@/components/ui/Button";
import {
  DELETION_LIMITS,
  DELETION_PLATFORMS,
  DELETION_REQUEST_TYPES,
  validateDeletionRequest,
  type DeletionFieldErrors,
} from "@/lib/deletion/schema";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass = "ed-input";
const labelClass = "ed-label";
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

export function DataDeletionForm() {
  const formId = useId();
  const ids = {
    name: `${formId}-name`,
    phone: `${formId}-phone`,
    email: `${formId}-email`,
    platform: `${formId}-platform`,
    requestType: `${formId}-request-type`,
    accountReference: `${formId}-account-reference`,
    details: `${formId}-details`,
    confirm: `${formId}-confirm`,
    website: `${formId}-website`,
  };

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("");
  const [requestType, setRequestType] = useState("");
  const [accountReference, setAccountReference] = useState("");
  const [details, setDetails] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [website, setWebsite] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<DeletionFieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const clearError = (field: keyof DeletionFieldErrors) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  function resetForm() {
    setName("");
    setPhone("");
    setEmail("");
    setPlatform("");
    setRequestType("");
    setAccountReference("");
    setDetails("");
    setConfirm(false);
    setWebsite("");
    setStatus("idle");
    setErrors({});
    setServerMessage("");
    setReference("");
    setSuccessMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const payload = {
      name,
      phone,
      email,
      platform,
      requestType,
      accountReference,
      details,
      confirm,
      website,
      startedAt,
    };
    const clientResult = validateDeletionRequest(payload, { serverChecks: false });
    if (!clientResult.ok) {
      setErrors(clientResult.errors);
      const first = Object.keys(clientResult.errors)[0];
      if (first) document.getElementById(`${formId}-${first}`)?.focus();
      return;
    }

    setErrors({});
    setServerMessage("");
    setStatus("submitting");

    try {
      const response = await fetch("/api/data-deletion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            reference?: string;
            message?: string;
            errors?: DeletionFieldErrors;
          }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.errors) setErrors(result.errors);
        setServerMessage(
          result?.message ??
            "We could not record your request right now. Please call or WhatsApp the JSD team.",
        );
        setStatus("error");
        return;
      }

      setReference(result.reference ?? "");
      setSuccessMessage(
        result.message ??
          "Your request has been recorded for review by an authorised JSD Paints administrator.",
      );
      setStatus("success");
    } catch {
      setServerMessage(
        "We could not record your request right now. Please call or WhatsApp the JSD team.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="ed-success-card mt-8" role="status" aria-live="polite">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#237575] text-white">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
              Deletion request recorded
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{successMessage}</p>
            {reference ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 font-mono text-sm font-bold text-ink">
                Reference: {reference}
              </p>
            ) : null}
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              This form records your request for review. It does not automatically delete data. We may contact
              you to verify your identity before processing your request. Keep your reference number for
              follow-up.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappLink(
                  site.whatsapp.number,
                  `Hello JSD Paints, I submitted a data deletion request. Reference: ${reference || "(pending)"}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn--whatsapp ed-btn--md"
              >
                Follow up on WhatsApp
              </a>
              <ButtonElement variant="secondary" onClick={resetForm}>
                Submit another request
              </ButtonElement>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="ed-form-card mt-8" noValidate>
      <h3>Submit a data deletion request</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
        Tell us which platform or service your request relates to and how we can reach you. Required fields are
        marked with an asterisk.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.name} className={labelClass}>
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${ids.name}-error` : undefined}
            maxLength={DELETION_LIMITS.name}
            placeholder="Your full name"
          />
          <FieldError id={`${ids.name}-error`} message={errors.name} />
        </div>

        <div>
          <label htmlFor={ids.phone} className={labelClass}>
            Mobile / WhatsApp number <span className="font-normal text-ink-muted">(optional if email given)</span>
          </label>
          <input
            id={ids.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              clearError("phone");
              clearError("email");
            }}
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
            placeholder="10-digit mobile number"
          />
          <FieldError id={`${ids.phone}-error`} message={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={ids.email} className={labelClass}>
            Email address <span className="font-normal text-ink-muted">(optional if mobile number given)</span>
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${ids.email}-error` : undefined}
            maxLength={DELETION_LIMITS.email}
            placeholder="you@example.com"
          />
          <FieldError id={`${ids.email}-error`} message={errors.email} />
        </div>

        <div>
          <label htmlFor={ids.platform} className={labelClass}>
            Platform or service <span className="text-red-500">*</span>
          </label>
          <select
            id={ids.platform}
            name="platform"
            value={platform}
            onChange={(event) => {
              setPlatform(event.target.value);
              clearError("platform");
            }}
            className={inputClass}
            aria-invalid={Boolean(errors.platform)}
            aria-describedby={errors.platform ? `${ids.platform}-error` : undefined}
          >
            <option value="">Select platform or service</option>
            {DELETION_PLATFORMS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError id={`${ids.platform}-error`} message={errors.platform} />
        </div>

        <div>
          <label htmlFor={ids.requestType} className={labelClass}>
            Type of request <span className="text-red-500">*</span>
          </label>
          <select
            id={ids.requestType}
            name="requestType"
            value={requestType}
            onChange={(event) => {
              setRequestType(event.target.value);
              clearError("requestType");
            }}
            className={inputClass}
            aria-invalid={Boolean(errors.requestType)}
            aria-describedby={errors.requestType ? `${ids.requestType}-error` : undefined}
          >
            <option value="">Select request type</option>
            {DELETION_REQUEST_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError id={`${ids.requestType}-error`} message={errors.requestType} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={ids.accountReference} className={labelClass}>
            Account, profile, lead or order reference{" "}
            <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id={ids.accountReference}
            name="accountReference"
            type="text"
            value={accountReference}
            onChange={(event) => setAccountReference(event.target.value)}
            className={inputClass}
            maxLength={DELETION_LIMITS.accountReference}
            placeholder="Facebook / Instagram / WhatsApp name or ID, lead reference or order number"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={ids.details} className={labelClass}>
            Request details <span className="text-red-500">*</span>
          </label>
          <textarea
            id={ids.details}
            name="details"
            rows={4}
            value={details}
            onChange={(event) => {
              setDetails(event.target.value);
              clearError("details");
            }}
            className="ed-input"
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? `${ids.details}-error` : undefined}
            maxLength={DELETION_LIMITS.details}
            placeholder="Tell us what data you want deleted, or which consent or integration you want to withdraw or disconnect."
          />
          <FieldError id={`${ids.details}-error`} message={errors.details} />
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={ids.website}>Website (leave blank)</label>
        <input
          id={ids.website}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-soft">
          <input
            id={ids.confirm}
            type="checkbox"
            checked={confirm}
            onChange={(event) => {
              setConfirm(event.target.checked);
              clearError("confirm");
            }}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-brand-600 focus:ring-brand-500"
            aria-invalid={Boolean(errors.confirm)}
            aria-describedby={errors.confirm ? `${ids.confirm}-error` : undefined}
          />
          <span>
            I confirm that the information in this request is accurate and that I am the person concerned or
            authorised to make this request on their behalf. I understand that JSD Paints may need to verify my
            identity before processing the request.
          </span>
        </label>
        <FieldError id={`${ids.confirm}-error`} message={errors.confirm} />
      </div>

      <div aria-live="polite" className="mt-4">
        {status === "error" ? (
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p className="font-semibold">{serverMessage}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappLink(
                  site.whatsapp.number,
                  "Hello JSD Paints, I would like to request deletion of my personal data.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700"
              >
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
            Submitting request...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit deletion request
          </>
        )}
      </ButtonElement>

      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-muted">
        Submitting this form records a request for manual review by an authorised JSD Paints administrator. It
        does not automatically delete your data.
      </p>
    </form>
  );
}
