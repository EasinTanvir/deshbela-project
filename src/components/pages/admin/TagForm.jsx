"use client";

import Link from "next/link";
import { submitTag } from "@/actions/admin/tagActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  name: check.text({ label: "a name", min: 2, max: 40 }),
  slug: check.slug(),
};

export default function TagForm({ tag }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitTag,
    prefix: "tag",
    rules,
    initialValues: { name: tag ? tag.name : "", slug: tag ? tag.slug : "" },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {tag && <input type="hidden" name="tagId" value={tag.id} />}

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="tag-name" label="Name" error={errors.name}>
          <input type="text" {...fieldProps("name")} />
        </FormField>

        <FormField id="tag-slug" label="Web address" error={errors.slug}>
          <input type="text" {...fieldProps("slug")} />
          <p className="mt-1 text-xs text-muted">Leave it empty to make it from the name.</p>
        </FormField>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : tag ? "Save changes" : "Add tag"}
        </button>
        {tag && (
          <Link href="/admin/tags" className="text-sm text-muted hover:underline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
