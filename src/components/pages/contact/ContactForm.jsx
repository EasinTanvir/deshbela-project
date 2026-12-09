"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { sendContactMessage } from "@/actions/common/contactActions";
import FormField from "@/components/common/FormField";

const initialState = { status: "idle", errors: {}, values: {} };

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function ContactForm() {
  const router = useRouter();
  const [state, setState] = useState(initialState);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await sendContactMessage(new FormData(event.currentTarget, event.nativeEvent.submitter));
      setState((current) => ({ ...current, ...result, errors: result.errors || {} }));
      if (result.status === "error") {
        toast.error(result.message || "Please check the form and try again.");
        return;
      }
      toast.success(result.message || "Saved.");
      if (result.redirectTo) router.push(result.redirectTo);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }
  const { errors, values } = state;

  if (state.status === "sent") {
    return (
      <div role="status" className="border-y border-line py-8">
        <h2 className="font-serif text-2xl font-bold text-ink">Thank you for writing to us</h2>
        <p className="mt-2 text-muted">We have received your message. Our team will reply within two working days.</p>
      </div>
    );
  }

  function fieldProps(name) {
    return {
      id: `contact-${name}`,
      name,
      defaultValue: values[name] || "",
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
      className: `${fieldClass} ${errors[name] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Your name" error={errors.name}>
          <input type="text" autoComplete="name" {...fieldProps("name")} />
        </FormField>
        <FormField id="contact-email" label="Email address" error={errors.email}>
          <input type="email" autoComplete="email" {...fieldProps("email")} />
        </FormField>
      </div>

      <FormField id="contact-subject" label="Subject" error={errors.subject}>
        <input type="text" {...fieldProps("subject")} />
      </FormField>

      <FormField id="contact-message" label="Message" error={errors.message}>
        <textarea rows={7} {...fieldProps("message")} />
      </FormField>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
