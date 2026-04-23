"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import FormSuccess from "./FormSuccess";
import { submitDemoRequest } from "@/app/actions/demo";

const DRAFT_KEY = "placenex:demo-draft";

const designations = ["TPO", "HOD", "Principal", "Director", "Other"] as const;
const collegeTypes = [
  "Engineering",
  "Diploma",
  "MBA",
  "Polytechnic",
  "Pharmacy",
  "Medical",
  "Degree",
  "Other",
] as const;
const demoTimes = ["morning", "afternoon", "evening"] as const;
const referralSources = [
  "Google Search",
  "Social Media",
  "LinkedIn",
  "Referral from College",
  "College Event",
  "Blog/Article",
  "Other",
] as const;

const demoFormSchema = z.object({
  collegeName: z.string().min(2, "College name is required"),
  contactPerson: z.string().min(2, "Contact person name is required"),
  designation: z.enum(designations),
  email: z.email("Please enter a valid email"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
  numberOfStudents: z
    .string()
    .optional()
    .refine(
      (v) => !v || (/^\d+$/.test(v) && Number.parseInt(v, 10) > 0),
      "Must be a positive number",
    ),
  collegeType: z.enum(collegeTypes),
  city: z.string().max(100).optional(),
  state: z.string().max(100).optional(),
  preferredDemoDate: z.string().optional(),
  preferredDemoTime: z.enum(["", ...demoTimes]).optional(),
  referralSource: z.enum(["", ...referralSources]).optional(),
  consent: z.literal(true, {
    message: "Please agree before submitting",
  }),
  website: z.string().max(0).optional(),
});

type DemoFormValues = z.infer<typeof demoFormSchema>;

const fieldBase =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";
const fieldInvalid =
  "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20";
const labelBase = "block text-sm font-semibold text-slate-700";
const errorBase = "mt-1.5 text-xs font-medium text-rose-600";

function fieldClass(hasError: boolean): string {
  return `mt-1.5 ${fieldBase} ${hasError ? fieldInvalid : ""}`;
}

function describeError(id: string, hasError: boolean): string | undefined {
  return hasError ? id : undefined;
}

const emptyDefaults: DemoFormValues = {
  collegeName: "",
  contactPerson: "",
  designation: "TPO",
  email: "",
  phone: "",
  numberOfStudents: "",
  collegeType: "Engineering",
  city: "",
  state: "",
  preferredDemoDate: "",
  preferredDemoTime: "",
  referralSource: "",
  consent: false as unknown as true,
  website: "",
};

function safeReadDraft(): Partial<DemoFormValues> | null {
  if (typeof globalThis === "undefined" || !globalThis.localStorage) return null;
  try {
    const raw = globalThis.localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as Partial<DemoFormValues>) : null;
  } catch {
    return null;
  }
}

function safeWriteDraft(data: unknown): void {
  if (typeof globalThis === "undefined" || !globalThis.localStorage) return;
  try {
    globalThis.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    /* quota/private — ignore */
  }
}

function safeClearDraft(): void {
  if (typeof globalThis === "undefined" || !globalThis.localStorage) return;
  try {
    globalThis.localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
}

export default function DemoForm() {
  "use no memo"; // watch() from react-hook-form is incompatible with React Compiler
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const hydratedRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: emptyDefaults,
  });

  // Restore draft on mount
  useEffect(() => {
    const draft = safeReadDraft();
    if (draft) {
      reset({ ...emptyDefaults, ...draft, consent: false as unknown as true });
    }
    hydratedRef.current = true;
  }, [reset]);

  // Persist draft on change (exclude consent + honeypot)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/incompatible-library -- watch() needed for draft persistence; component opts out of React Compiler via "use no memo"
    const subscription = watch((values) => {
      if (!hydratedRef.current) return;
      safeWriteDraft({
        collegeName: values.collegeName,
        contactPerson: values.contactPerson,
        designation: values.designation,
        collegeType: values.collegeType,
        email: values.email,
        phone: values.phone,
        numberOfStudents: values.numberOfStudents,
        city: values.city,
        state: values.state,
        preferredDemoDate: values.preferredDemoDate,
        preferredDemoTime: values.preferredDemoTime,
        referralSource: values.referralSource,
      });
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const onSubmit = async (data: DemoFormValues) => {
    if (data.website) return;
    setServerError(null);

    const result = await submitDemoRequest({
      college_name: data.collegeName,
      contact_person: data.contactPerson,
      designation: data.designation,
      college_type: data.collegeType,
      email: data.email,
      phone: data.phone,
      number_of_students: data.numberOfStudents
        ? Number.parseInt(data.numberOfStudents, 10)
        : null,
      city: data.city || undefined,
      state: data.state || undefined,
      preferred_demo_date: data.preferredDemoDate || undefined,
      preferred_demo_time: data.preferredDemoTime || undefined,
      referral_source: data.referralSource || undefined,
      website: data.website,
    });

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    safeClearDraft();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccess
        title="Demo request received"
        message="Thanks — we'll reply to hello@placenex.in within 24 hours to schedule your demo."
        resetLabel="Submit another request"
        onReset={() => {
          reset(emptyDefaults);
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
        <label htmlFor="demo-website">Website</label>
        <input
          id="demo-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="collegeName" className={labelBase}>
            College name <span className="text-rose-500">*</span>
          </label>
          <input
            id="collegeName"
            type="text"
            autoComplete="organization"
            disabled={isSubmitting}
            aria-invalid={!!errors.collegeName}
            aria-describedby={describeError("collegeName-error", !!errors.collegeName)}
            className={fieldClass(!!errors.collegeName)}
            placeholder="e.g. ABC Institute of Technology"
            {...register("collegeName")}
          />
          {errors.collegeName && (
            <p id="collegeName-error" role="alert" className={errorBase}>
              {errors.collegeName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contactPerson" className={labelBase}>
            Contact person name <span className="text-rose-500">*</span>
          </label>
          <input
            id="contactPerson"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            aria-invalid={!!errors.contactPerson}
            aria-describedby={describeError("contactPerson-error", !!errors.contactPerson)}
            className={fieldClass(!!errors.contactPerson)}
            placeholder="Your full name"
            {...register("contactPerson")}
          />
          {errors.contactPerson && (
            <p id="contactPerson-error" role="alert" className={errorBase}>
              {errors.contactPerson.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="designation" className={labelBase}>
            Designation <span className="text-rose-500">*</span>
          </label>
          <select
            id="designation"
            disabled={isSubmitting}
            aria-invalid={!!errors.designation}
            className={fieldClass(!!errors.designation)}
            {...register("designation")}
          >
            {designations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="collegeType" className={labelBase}>
            College type <span className="text-rose-500">*</span>
          </label>
          <select
            id="collegeType"
            disabled={isSubmitting}
            aria-invalid={!!errors.collegeType}
            className={fieldClass(!!errors.collegeType)}
            {...register("collegeType")}
          >
            {collegeTypes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="email" className={labelBase}>
            Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            aria-invalid={!!errors.email}
            aria-describedby={describeError("email-error", !!errors.email)}
            className={fieldClass(!!errors.email)}
            placeholder="you@college.edu"
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className={errorBase}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone number <span className="text-rose-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            disabled={isSubmitting}
            aria-invalid={!!errors.phone}
            aria-describedby={describeError("phone-error", !!errors.phone)}
            className={fieldClass(!!errors.phone)}
            placeholder="10-digit mobile"
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className={errorBase}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="numberOfStudents" className={labelBase}>
            Number of students{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="numberOfStudents"
            type="number"
            min={1}
            disabled={isSubmitting}
            aria-invalid={!!errors.numberOfStudents}
            aria-describedby={describeError("numberOfStudents-error", !!errors.numberOfStudents)}
            className={fieldClass(!!errors.numberOfStudents)}
            placeholder="e.g. 1200"
            {...register("numberOfStudents")}
          />
          {errors.numberOfStudents && (
            <p id="numberOfStudents-error" role="alert" className={errorBase}>
              {errors.numberOfStudents.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="city" className={labelBase}>
            City <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="city"
            type="text"
            autoComplete="address-level2"
            disabled={isSubmitting}
            className={fieldClass(false)}
            placeholder="e.g. Pune"
            {...register("city")}
          />
        </div>

        <div>
          <label htmlFor="state" className={labelBase}>
            State <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="state"
            type="text"
            autoComplete="address-level1"
            disabled={isSubmitting}
            className={fieldClass(false)}
            placeholder="e.g. Maharashtra"
            {...register("state")}
          />
        </div>

        <div>
          <label htmlFor="preferredDemoDate" className={labelBase}>
            Preferred demo date{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="preferredDemoDate"
            type="date"
            disabled={isSubmitting}
            className={fieldClass(false)}
            {...register("preferredDemoDate")}
          />
        </div>

        <div>
          <label htmlFor="preferredDemoTime" className={labelBase}>
            Preferred time{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <select
            id="preferredDemoTime"
            disabled={isSubmitting}
            className={fieldClass(false)}
            {...register("preferredDemoTime")}
          >
            <option value="">Select time slot</option>
            {demoTimes.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="referralSource" className={labelBase}>
            How did you hear about us?{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <select
            id="referralSource"
            disabled={isSubmitting}
            className={fieldClass(false)}
            {...register("referralSource")}
          >
            <option value="">Select an option</option>
            {referralSources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-slate-600">
            <input
              type="checkbox"
              disabled={isSubmitting}
              aria-invalid={!!errors.consent}
              aria-describedby={describeError("demo-consent-error", !!errors.consent)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              {...register("consent")}
            />
            <span>
              I agree to be contacted by the Placenex team to schedule a demo.
              I have read the{" "}
              <span className="font-medium text-slate-700">Privacy Policy and Terms (coming soon)</span>.
            </span>
          </label>
          {errors.consent && (
            <p id="demo-consent-error" role="alert" className={errorBase}>
              {errors.consent.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Your progress is saved automatically on this device.
        </p>
        <Button
          type="submit"
          size="lg"
          loading={isSubmitting}
          disabled={isSubmitting}
          fullWidthMobile
        >
          {isSubmitting ? "Sending…" : "Book a Free Demo"}
        </Button>
      </div>
    </motion.form>
  );
}
