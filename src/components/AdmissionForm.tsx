"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitToStrapi } from "@/lib/strapi";

const inputClass =
  "w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

export function AdmissionForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const res = await submitToStrapi("/admission-inquiries", {
      studentName: data.studentName,
      parentName: data.parentName,
      email: data.email,
      phone: data.phone,
      gradeApplyingFor: data.gradeApplyingFor,
      message: data.message,
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setError(res.error || "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-600" />
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          Enquiry received!
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Thank you for your interest. Our admissions team will contact you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="studentName" className="mb-1 block text-sm font-medium text-slate-700">
            Student name <span className="text-rose-500">*</span>
          </label>
          <input id="studentName" name="studentName" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="parentName" className="mb-1 block text-sm font-medium text-slate-700">
            Parent / Guardian name
          </label>
          <input id="parentName" name="parentName" type="text" className={inputClass} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email <span className="text-rose-500">*</span>
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="gradeApplyingFor" className="mb-1 block text-sm font-medium text-slate-700">
          Grade applying for
        </label>
        <input
          id="gradeApplyingFor"
          name="gradeApplyingFor"
          type="text"
          placeholder="e.g. Grade 1"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Message / Questions
        </label>
        <textarea id="message" name="message" rows={4} className={inputClass} />
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit enquiry
          </>
        )}
      </button>
    </form>
  );
}
