"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { saveStaffArticle } from "@/actions/admin/articleActions";
import FormField from "@/components/common/FormField";
import PhotoPicker from "@/components/common/PhotoPicker";
import TagPicker from "@/components/common/TagPicker";
import { MAX_TAGS } from "@/constants/articleRules";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

const publishOptions = [
  { value: "draft", label: "Save as draft", hint: "Not shown on the site." },
  { value: "now", label: "Publish now", hint: "Shown on the site straight away." },
  { value: "schedule", label: "Schedule", hint: "Published automatically at the chosen time." },
];

export default function StaffArticleForm({ articleId, initialValues, options }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: initialValues,
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await saveStaffArticle(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
      id: `article-${field}`,
      name: field,
      defaultValue: values[field] || "",
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `article-${field}-error` : `article-${field}-hint`,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {articleId && <input type="hidden" name="articleId" value={articleId} />}

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <FormField id="article-title" label="Headline" error={errors.title}>
        <input type="text" {...fieldProps("title")} />
        <p id="article-title-hint" className="mt-1 text-xs text-muted">
          Between 10 and 150 letters.
        </p>
      </FormField>

      <FormField id="article-slug" label="Web address" error={errors.slug}>
        <div className="flex">
          <span className="hidden shrink-0 items-center border border-r-0 border-line bg-surface px-3 text-sm text-muted sm:flex">
            /news/
          </span>
          <input type="text" {...fieldProps("slug")} />
        </div>
        <p id="article-slug-hint" className="mt-1 text-xs text-muted">
          Small letters, numbers and dashes. Leave it empty to make it from the headline.
        </p>
      </FormField>

      <FormField id="article-categoryId" label="Section" error={errors.categoryId}>
        <select {...fieldProps("categoryId")}>
          <option value="">Choose a section</option>
          {options.sections.map((section) => (
            <optgroup key={section.id} label={section.name}>
              <option value={section.id}>{section.name}</option>
              {section.children.map((child) => (
                <option key={child.id} value={child.id}>
                  {child.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <p id="article-categoryId-hint" className="sr-only">
          The section where the story will appear.
        </p>
      </FormField>

      <fieldset aria-describedby={errors.authorIds ? "article-authorIds-error" : undefined}>
        <legend className="mb-1 text-sm font-semibold text-ink">Authors</legend>
        <p className="mb-2 text-xs text-muted">The names are shown on the story in the order of this list.</p>
        <ul className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {options.authors.map((author) => (
            <li key={author.id}>
              <label className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  name="authorIds"
                  value={author.id}
                  defaultChecked={values.authorIds.includes(author.id)}
                  className="h-4 w-4 accent-brand"
                />
                {author.name}
              </label>
            </li>
          ))}
        </ul>
        {errors.authorIds && (
          <p id="article-authorIds-error" className="mt-1 text-sm text-brand">
            {errors.authorIds}
          </p>
        )}
      </fieldset>

      <FormField id="article-summary" label="Summary and meta description" error={errors.summary}>
        <textarea rows={3} {...fieldProps("summary")} />
        <p id="article-summary-hint" className="mt-1 text-xs text-muted">
          Shown under the headline and in search results. Between 30 and 300 letters to publish.
        </p>
      </FormField>

      <FormField id="article-body" label="Story" error={errors.body}>
        <textarea rows={14} {...fieldProps("body")} />
        <p id="article-body-hint" className="mt-1 text-xs text-muted">
          Leave an empty line between paragraphs. At least 50 words to publish.
        </p>
      </FormField>

      <PhotoPicker
        photos={options.photos}
        selectedId={values.photoId}
        error={errors.photoId}
        uploadHref="/admin/media"
        uploadLabel="Upload one in the media library"
      />

      <TagPicker tags={options.tags} selectedIds={values.tagIds} error={errors.tagIds} maxTags={MAX_TAGS} />

      <FormField id="article-metaTitle" label="Meta title (optional)" error={errors.metaTitle}>
        <input type="text" {...fieldProps("metaTitle")} />
        <p id="article-metaTitle-hint" className="mt-1 text-xs text-muted">
          Shown on Google. Leave it empty to use the headline. Up to 70 letters.
        </p>
      </FormField>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">Show the story as</legend>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" name="isFeatured" defaultChecked={values.isFeatured} className="h-4 w-4 accent-brand" />
            Featured story on the home page
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" name="isBreaking" defaultChecked={values.isBreaking} className="h-4 w-4 accent-brand" />
            Breaking news in the slider and ticker
          </label>
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-2 text-sm font-semibold text-ink">Publishing</legend>
        <ul className="grid gap-3 sm:grid-cols-3">
          {publishOptions.map((option) => (
            <li key={option.value}>
              <label className="block h-full cursor-pointer border border-line p-3 has-[:checked]:border-2 has-[:checked]:border-ink">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <input
                    type="radio"
                    name="publishMode"
                    value={option.value}
                    defaultChecked={values.publishMode === option.value}
                    className="h-4 w-4 accent-brand"
                  />
                  {option.label}
                </span>
                <span className="mt-1 block text-xs text-muted">{option.hint}</span>
              </label>
            </li>
          ))}
        </ul>

        <div className="mt-4 max-w-xs">
          <FormField id="article-scheduledAt" label="Publish on (Dhaka time)" error={errors.scheduledAt}>
            <input type="datetime-local" {...fieldProps("scheduledAt")} />
            <p id="article-scheduledAt-hint" className="mt-1 text-xs text-muted">
              Needed only when you choose Schedule.
            </p>
          </FormField>
        </div>
      </fieldset>

      <div className="border-t border-line pt-5">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save article"}
        </button>
      </div>
    </form>
  );
}
