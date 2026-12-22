"use client";

import Link from "next/link";
import { submitCategory } from "@/actions/admin/categoryActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  name: check.text({ label: "a name", min: 2, max: 40 }),
  slug: check.slug(),
};

export default function CategoryForm({ category, mainSections }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitCategory,
    prefix: "category",
    rules,
    initialValues: {
    name: category ? category.name : "",
    slug: category ? category.slug : "",
    parentId: category ? category.parentId || "" : "",
  },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {category && <input type="hidden" name="categoryId" value={category.id} />}

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="category-name" label="Name" error={errors.name}>
        <input type="text" {...fieldProps("name")} />
      </FormField>

      <FormField id="category-slug" label="Web address" error={errors.slug}>
        <input type="text" {...fieldProps("slug")} />
        <p className="mt-1 text-xs text-muted">Shown as /category/web-address. Leave it empty to make it from the name.</p>
      </FormField>

      <FormField id="category-parentId" label="Main section" error={errors.parentId}>
        <select {...fieldProps("parentId")}>
          <option value="">None, this is a main section</option>
          {mainSections
            .filter((section) => !category || section.id !== category.id)
            .map((section) => (
              <option key={section.id} value={section.id}>
                {section.name}
              </option>
            ))}
        </select>
      </FormField>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : category ? "Save changes" : "Add section"}
        </button>
        {category && (
          <Link href="/admin/categories" className="text-sm text-muted hover:underline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
