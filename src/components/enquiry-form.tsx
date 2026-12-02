"use client";

import { useState } from "react";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  ENQUIRY_TYPES,
} from "@/lib/site";

interface FormValues {
  fullName: string;
  phone: string;
  enquiryType: string;
  details: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  phone: "",
  enquiryType: "",
  details: "",
  message: "",
};

const PHONE_PATTERN = /^\+?91[0-9]{10}$/;
const MESSAGE_MIN_LENGTH = 10;

export default function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const updateValue = (
    field: keyof FormValues,
    value: string,
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (input: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (input.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!PHONE_PATTERN.test(input.phone.replace(/[\s()-]/g, ""))) {
      nextErrors.phone = "Please enter a valid Indian mobile number (e.g. +91 82087 16150).";
    }
    if (!input.enquiryType) {
      nextErrors.enquiryType = "Please select an enquiry type.";
    }
    if (input.message.trim().length < MESSAGE_MIN_LENGTH) {
      nextErrors.message = "Please add a short message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const enquiryLabel =
      ENQUIRY_TYPES.find((type) => type.value === values.enquiryType)?.label ??
      values.enquiryType;
    const url = buildWhatsAppUrl(
      buildWhatsAppMessage({
        name: values.fullName.trim(),
        phone: values.phone.trim(),
        enquiryType: enquiryLabel,
        details: values.details.trim(),
        message: values.message.trim(),
      }),
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    const enquiryLabel =
      ENQUIRY_TYPES.find((type) => type.value === values.enquiryType)?.label ??
      values.enquiryType;
    const message = buildWhatsAppMessage({
      name: values.fullName.trim(),
      phone: values.phone.trim(),
      enquiryType: enquiryLabel,
      details: values.details.trim(),
      message: values.message.trim(),
    });

    return (
      <div className="rounded-sm border border-ink-3 bg-ink-2 p-8">
        <p className="text-xs font-semibold tracking-[0.32em] text-gold uppercase">
          Review Enquiry
        </p>
        <h2 className="mt-4 font-serif text-3xl text-ivory">Review your message</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs tracking-[0.24em] text-mist uppercase">Enquiry Type</dt>
            <dd className="mt-2 text-ivory">{enquiryLabel}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.24em] text-mist uppercase">Name</dt>
            <dd className="mt-2 text-ivory">{values.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.24em] text-mist uppercase">Phone</dt>
            <dd className="mt-2 text-ivory">{values.phone}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.24em] text-mist uppercase">Details</dt>
            <dd className="mt-2 text-ivory">{values.details || "—"}</dd>
          </div>
        </dl>
        <div className="mt-6 rounded-sm border border-ink-3 bg-ink p-6">
          <p className="text-xs tracking-[0.24em] text-mist uppercase">WhatsApp Message</p>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ivory">{message}</p>
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
          >
            Send via WhatsApp
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setValues(INITIAL_VALUES);
              setErrors({});
            }}
            className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
          >
            Back to Enquiry
          </button>
        </div>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-sm border border-ink-3 bg-ink-2 px-4 py-3 text-ivory placeholder:text-mist focus:border-gold focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-ink-3 bg-ink-2 p-6 sm:p-8"
      aria-label="Photography enquiry form"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-full-name" className="text-xs font-semibold tracking-[0.24em] text-ivory uppercase">
            Full Name
          </label>
          <input
            id="enquiry-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => updateValue("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "enquiry-full-name-error" : undefined}
            className={fieldClass}
          />
          {errors.fullName ? (
            <p id="enquiry-full-name-error" className="mt-2 text-sm text-red-300">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="text-xs font-semibold tracking-[0.24em] text-ivory uppercase">
            Phone Number
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => updateValue("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            placeholder="+91 82087 16150"
            className={fieldClass}
          />
          {errors.phone ? (
            <p id="enquiry-phone-error" className="mt-2 text-sm text-red-300">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-type" className="text-xs font-semibold tracking-[0.24em] text-ivory uppercase">
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            name="enquiryType"
            value={values.enquiryType}
            onChange={(event) => updateValue("enquiryType", event.target.value)}
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={errors.enquiryType ? "enquiry-type-error" : undefined}
            className={fieldClass}
          >
            <option value="">Select an enquiry type</option>
            {ENQUIRY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.enquiryType ? (
            <p id="enquiry-type-error" className="mt-2 text-sm text-red-300">
              {errors.enquiryType}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-details" className="text-xs font-semibold tracking-[0.24em] text-ivory uppercase">
            Event or Course Details <span className="text-mist normal-case">(optional)</span>
          </label>
          <textarea
            id="enquiry-details"
            name="details"
            rows={4}
            value={values.details}
            onChange={(event) => updateValue("details", event.target.value)}
            placeholder="Wedding date, venue, city, course interest…"
            className={`${fieldClass} resize-y`}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="text-xs font-semibold tracking-[0.24em] text-ivory uppercase">
            Message
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => updateValue("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            placeholder="Tell us about your photography or academy needs…"
            className={`${fieldClass} resize-y`}
          />
          {errors.message ? (
            <p id="enquiry-message-error" className="mt-2 text-sm text-red-300">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <button
          type="submit"
          className="inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
        >
          Review Enquiry
        </button>
        <a
          href={buildWhatsAppUrl(`Hi! I'm reaching out to WRITE WITH LIGHT PHOTOGRAPHY.\n\nI'd like to know more about your services.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
        >
          Chat on WhatsApp Directly
        </a>
      </div>
    </form>
  );
}
