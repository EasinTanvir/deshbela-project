"use client";

import Link from "next/link";
import { savePage } from "@/actions/admin/pageActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  title: check.text({ label: "a title", min: 3, max: 80 }),
  body: check.text({ label: "the page text", min: 50 }),
  metaTitle: check.text({ label: "a meta title", min: 3, max: 70 }),
  metaDescription: check.text({ label: "a meta description", min: 50, max: 160 }),
};

export default function PageEditor({ page }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: savePage,
    prefix: "page",
    rules,
    initialValues: {
    title: page.title,
    body: page.body,
    metaTitle: page.metaTitle,
    metaDescription: page.metaDescription,
  },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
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
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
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
