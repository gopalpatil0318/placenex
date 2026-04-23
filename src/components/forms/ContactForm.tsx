"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import FormSuccess from "./FormSuccess";
import { submitContactInquiry } from "@/app/actions/contact";

const subjects = ["Pricing", "Partnership", "Technical", "General", "Other"] as const;

const contactFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.email("Please enter a valid email"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
  subject: z.enum(["", ...subjects]).optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  consent: z.literal(true, {
    message: "Please agree before submitting",
  }),
  website: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const fieldBase =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";
const fieldInvalid =
  "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20";
const labelBase = "block text-sm font-semibold text-slate-700";
const errorBase = "mt-1.5 text-xs font-medium text-rose-600";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: false as unknown as true,
      website: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    if (data.website && data.website.length > 0) return;
    setServerError(null);

    const result = await submitContactInquiry({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject || undefined,
      message: data.message,
      website: data.website,
    });

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccess
        title="Message received"
        message="Thanks — we'll reply to hello@placenex.in within 24 hours."
        resetLabel="Send another message"
        onReset={() => {
          reset();
          setSubmitted(false);
        }}
      />
    );
  }

  const hasErrors = submitCount > 0 && Object.keys(errors).length > 0;

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit(onSubmit)}
      className={`space-y-5 rounded-2xl border bg-white p-6 shadow-lg shadow-indigo-500/5 sm:p-8 ${
        hasErrors ? "border-rose-300" : "border-slate-200"
      }`}
      noValidate
    >
      {serverError && (
        <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {serverError}
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelBase}>
            Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`mt-1.5 ${fieldBase} ${errors.name ? fieldInvalid : ""}`}
            placeholder="Your full name"
            {...register("name")}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className={errorBase}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelBase}>
            Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`mt-1.5 ${fieldBase} ${errors.email ? fieldInvalid : ""}`}
            placeholder="you@college.edu"
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className={errorBase}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-phone" className={labelBase}>
            Phone <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            disabled={isSubmitting}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className={`mt-1.5 ${fieldBase} ${errors.phone ? fieldInvalid : ""}`}
            placeholder="10-digit mobile"
            {...register("phone")}
          />
          {errors.phone && (
            <p id="contact-phone-error" role="alert" className={errorBase}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className={labelBase}>
            Subject{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <select
            id="contact-subject"
            disabled={isSubmitting}
            className={`mt-1.5 ${fieldBase}`}
            {...register("subject")}
          >
            <option value="">Select a topic</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelBase}>
            Message <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            disabled={isSubmitting}
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className={`mt-1.5 ${fieldBase} resize-y ${
              errors.message ? fieldInvalid : ""
            }`}
            placeholder="How can we help?"
            {...register("message")}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className={errorBase}>
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-slate-600">
            <input
              type="checkbox"
              disabled={isSubmitting}
              aria-invalid={!!errors.consent}
              aria-describedby={
                errors.consent ? "contact-consent-error" : undefined
              }
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              {...register("consent")}
            />
            <span>
              I agree to be contacted by the Placenex team about my enquiry.
              I have read the{" "}
              <span className="font-medium text-slate-700">Privacy Policy and Terms (coming soon)</span>.
            </span>
          </label>
          {errors.consent && (
            <p id="contact-consent-error" role="alert" className={errorBase}>
              {errors.consent.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          We typically respond within 24 hours.
        </p>
        <Button
          type="submit"
          size="lg"
          loading={isSubmitting}
          disabled={isSubmitting}
          fullWidthMobile
        >
          {isSubmitting ? "Sending…" : "Send Message"}
        </Button>
      </div>
    </motion.form>
  );
}