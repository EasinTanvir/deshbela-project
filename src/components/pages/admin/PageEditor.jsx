"use client";

import Link from "next/link";
import { useActionState } from "react";
import { savePage } from "@/actions/admin/pageActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function PageEditor({ page }) {
  const [state, formAction, pending] = useActionState(savePage, {
    status: "idle",
    round: 0,
    errors: {},
    values: {
      title: page.title,
      body: page.body,
      metaTitle: page.metaTitle,
      metaDescription: page.metaDescription,
    },
  });
  const { errors, values } = state;

  function fieldProps(field) {
    return {
      id: `page-${field}`,
      name: field,
      defaultValue: values[field],
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `page-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form key={state.round} action={formAction} noValidate className="space-y-5">
      <input type="hidden" name="pageId" value={page.id} />

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <FormField id="page-title" label="Page title" error={errors.title}>
        <input type="text" {...fieldProps("title")} />
      </FormField>

      <FormField id="page-body" label="Page text" error={errors.body}>
        <textarea rows={16} {...fieldProps("body")} />
        <p className="mt-1 text-xs text-muted">
          Leave an empty line between paragraphs. Start a line with ## and a space to make it a heading.
        </p>
      </FormField>

      <FormField id="page-metaTitle" label="Meta title" error={errors.metaTitle}>
        <input type="text" {...fieldProps("metaTitle")} />
        <p className="mt-1 text-xs text-muted">The title shown on Google and in the browser tab. Up to 70 letters.</p>
      </FormField>

      <FormField id="page-metaDescription" label="Meta description" error={errors.metaDescription}>
        <textarea rows={2} {...fieldProps("metaDescription")} />
        <p className="mt-1 text-xs text-muted">The short text under the title on Google. 50 to 160 letters.</p>
      </FormField>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save page"}
        </button>
        <Link href="/admin/pages" className="text-sm text-muted hover:underline">
          Cancel
        </Link>
      </div>
    </form>
  );
}
