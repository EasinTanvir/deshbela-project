"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormField from "@/components/common/FormField";
import PhotoPicker from "@/components/common/PhotoPicker";
import TagPicker from "@/components/common/TagPicker";
import { MAX_TAGS } from "@/constants/articleRules";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function ArticleForm({ action, articleId, initialValues, options, draftLabel = "Save as draft" }) {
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
      const result = await action(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
          A short, clear headline. Between 10 and 150 letters.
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

      <FormField id="article-summary" label="Summary" error={errors.summary}>
        <textarea rows={3} {...fieldProps("summary")} />
        <p id="article-summary-hint" className="mt-1 text-xs text-muted">
          One or two sentences. It is shown under the headline and in search results.
        </p>
      </FormField>

      <FormField id="article-body" label="Story" error={errors.body}>
        <textarea rows={14} {...fieldProps("body")} />
        <p id="article-body-hint" className="mt-1 text-xs text-muted">
          Leave an empty line between paragraphs. At least 50 words to send for review.
        </p>
      </FormField>

      <PhotoPicker
        photos={options.photos}
        selectedId={values.photoId}
        error={errors.photoId}
        uploadHref="/reporter/media"
        uploadLabel="Upload one in My media"
      />

      <TagPicker tags={options.tags} selectedIds={values.tagIds} error={errors.tagIds} maxTags={MAX_TAGS} />

      <FormField id="article-metaTitle" label="Search engine title (optional)" error={errors.metaTitle}>
        <input type="text" {...fieldProps("metaTitle")} />
        <p id="article-metaTitle-hint" className="mt-1 text-xs text-muted">
          Shown on Google. Leave it empty to use the headline. Up to 70 letters.
        </p>
      </FormField>

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row">
        <button
          type="submit"
          name="intent"
          value="submit"
          disabled={pending}
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : "Send for review"}
        </button>
        <button
          type="submit"
          name="intent"
          value="draft"
          disabled={pending}
          className="border border-ink px-6 py-2.5 text-sm font-semibold text-ink hover:bg-surface disabled:opacity-60"
        >
          {draftLabel}
        </button>
      </div>
    </form>
  );
}
