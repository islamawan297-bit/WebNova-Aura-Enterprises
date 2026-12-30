"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

type FormValues = {
  fullName: string;
  email: string;
  projectType: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type ServiceOption = {
  slug: string;
  title: string;
};

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  projectType: "",
  message: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.projectType) {
    errors.projectType = "Please select a project type.";
  }

  if (!values.message.trim()) {
    errors.message = "Please describe your project requirements.";
  } else if (values.message.trim().length < 20) {
    errors.message =
      "Please provide at least 20 characters so we can understand your scope.";
  }

  return errors;
}

export function ContactForm({
  services,
  selectedService,
}: {
  services: ServiceOption[];
  selectedService: string | null;
}) {
  const selectedServiceTitle =
    services.find((service) => service.slug === selectedService)?.title ?? "";
  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    projectType: selectedServiceTitle,
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "error" | "success">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState<string>("");

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState !== "idle") {
      setSubmitState("idle");
      setServerMessage("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState("error");
      setServerMessage(
        "Please review and correct the highlighted fields below before submitting."
      );
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setSubmitState("idle");
    setServerMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        error?: string;
        message?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitState("error");
        setServerMessage(
          data.error || "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      setSubmitState("success");
      setServerMessage(
        data.message ||
          "Your enquiry has been saved. Our team will review it in the dashboard."
      );
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitState("error");
      setServerMessage(
        "Network error while submitting your enquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/10 bg-[#101525] p-6 sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          Start a Project Conversation
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Share your project goals below. Your enquiry is validated on the
          server and saved directly to our database for review.
        </p>
      </div>

      {submitState === "error" && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {serverMessage ||
            "Please review and correct the highlighted fields below before submitting."}
        </div>
      )}

      {submitState === "success" && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-4 text-sm text-[#F8FAFC]"
        >
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
          <div>
            <p className="font-semibold text-[#F8FAFC]">Enquiry Saved</p>
            <p className="mt-1 text-[#A1A1AA]">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Full Name <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={`w-full rounded-xl border bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
              errors.fullName
                ? "border-red-400/70"
                : "border-white/15 hover:border-white/25"
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-300">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Email Address <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`w-full rounded-xl border bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
              errors.email
                ? "border-red-400/70"
                : "border-white/15 hover:border-white/25"
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-300">
              {errors.email}
            </p>
          )}
        </div>

        {/* Project Type */}
        <div>
          <label
            htmlFor="projectType"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Project Type <span className="text-[#38BDF8]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(e) => handleChange("projectType", e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={
              errors.projectType ? "projectType-error" : undefined
            }
            className={`w-full rounded-xl border bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
              errors.projectType
                ? "border-red-400/70"
                : "border-white/15 hover:border-white/25"
            }`}
          >
            <option value="" className="bg-[#080B14] text-[#A1A1AA]">
              Select a service category...
            </option>
            {services.map((service) => (
              <option
                key={service.slug}
                value={service.title}
                className="bg-[#080B14] text-[#F8FAFC]"
              >
                {service.title}
              </option>
            ))}
            <option value="General Enquiry" className="bg-[#080B14] text-[#F8FAFC]">
              General Enquiry
            </option>
          </select>
          {errors.projectType && (
            <p id="projectType-error" className="mt-1.5 text-xs text-red-300">
              {errors.projectType}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Project Details <span className="text-[#38BDF8]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us about your website goals, required pages, and target timeline..."
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`w-full resize-y rounded-xl border bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
              errors.message
                ? "border-red-400/70"
                : "border-white/15 hover:border-white/25"
            }`}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-red-300">
              {errors.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </form>
  );
}
