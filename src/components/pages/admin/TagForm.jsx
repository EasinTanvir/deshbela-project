"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { submitTag } from "@/actions/admin/tagActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function TagForm({ tag }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: { name: tag ? tag.name : "", slug: tag ? tag.slug : "" },
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await submitTag(new FormData(event.currentTarget, event.nativeEvent.submitter));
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

  function fieldProps(field) {
    return {
      id: `tag-${field}`,
      name: field,
      defaultValue: values[field],
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `tag-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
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
