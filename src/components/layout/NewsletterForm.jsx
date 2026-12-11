"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { subscribeToNewsletter } from "@/actions/common/newsletterActions";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  const { register, handleSubmit, formState } = useForm({ mode: "onChange" });
  const error = formState.errors.email ? formState.errors.email.message : "";

  async function send(_data, event) {
    setPending(true);
    try {
      const result = await subscribeToNewsletter(new FormData(event.target));
      if (result.status === "error") {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return <p className="text-sm text-ink">Thank you. You are on the newsletter list.</p>;
  }

  return (
    <form onSubmit={handleSubmit(send)} noValidate className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        autoComplete="email"
        aria-invalid={error ? true : undefined}
        {...register("email", {
          validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || "").trim()) || "Please write a valid email address.",
        })}
        placeholder="Your email address"
        className="min-w-0 flex-1 border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
      />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-4 py-2 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Sending..." : "Subscribe"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-brand">
          {error}
        </p>
      )}
    </form>
  );
}
