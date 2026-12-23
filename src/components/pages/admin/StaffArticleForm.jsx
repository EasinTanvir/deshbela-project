"use client";

import { useState } from "react";
import { saveStaffArticle } from "@/actions/admin/articleActions";
import { uploadLibraryMedia } from "@/actions/admin/mediaLibraryActions";
import ArticleStoryFields from "@/components/common/ArticleStoryFields";
import FormField from "@/components/common/FormField";
import SectionSelect from "@/components/common/SectionSelect";
import TagPicker from "@/components/common/TagPicker";
import FormActionBar from "@/components/dashboard/FormActionBar";
import FormPanel from "@/components/dashboard/FormPanel";
import SubmitButton from "@/components/dashboard/SubmitButton";
import { MAX_TAGS } from "@/constants/articleRules";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const keepOption = { value: "keep", label: "Keep where it is", hint: "Saves your changes and leaves the story at its current step.", button: "Save changes" };

const publishOptions = [
  { value: "draft", label: "Draft", hint: "Hidden from readers while you work on it.", button: "Save draft" },
  { value: "now", label: "Publish now", hint: "Goes live on the site when you save.", button: "Publish story" },
  { value: "schedule", label: "Schedule", hint: "Goes live by itself at the time you pick.", button: "Schedule story" },
];

const rules = {
  title: check.text({ label: "a title", min: 10, max: 150 }),
  body: { deps: ["summary"] },
  summary: check.after("body", "Please write the description first, then the summary.", check.text({ label: "a summary", max: 300, required: false })),
  metaTitle: check.text({ label: "a search title", max: 70, required: false }),
};

function countWords(text) {
  return (text || "").split(/\s+/).filter(Boolean).length;
}

function ReporterSelect({ id, label, reporters, defaultValue, optional, error }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <select
        id={id}
        name="authorIds"
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "article-authorIds-error" : undefined}
        className={`${fieldClass} ${error ? "border-brand" : "border-line"}`}
      >
        <option value="">{optional ? "No one else" : "Choose a reporter"}</option>
        {reporters.map((reporter) => (
          <option key={reporter.id} value={reporter.id}>
            {reporter.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function StaffArticleForm({ articleId, initialValues, options, selectedPhoto }) {
  const { errors, pending, fieldProps, onSubmit, form } = useActionForm({
    action: saveStaffArticle,
    prefix: "article",
    rules,
    initialValues,
  });
  const [publishMode, setPublishMode] = useState(initialValues.publishMode);
  const watched = {
    title: form.watch("title") ?? initialValues.title,
    summary: form.watch("summary") ?? initialValues.summary,
    metaTitle: form.watch("metaTitle") ?? initialValues.metaTitle,
  };
  const wordCount = countWords(form.watch("body") ?? initialValues.body);
  const modeOptions = initialValues.publishMode === "keep" ? [keepOption, ...publishOptions] : publishOptions;
  const chosen = modeOptions.find((option) => option.value === publishMode) || modeOptions[0];
  const reporterSlots = Math.max(2, initialValues.authorIds.length);

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={pending}>
      {articleId && <input type="hidden" name="articleId" value={articleId} />}

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="mb-6 rounded-lg border border-brand bg-brand-soft px-4 py-3 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <ArticleStoryFields
            fieldProps={fieldProps}
            errors={errors}
            watched={watched}
            wordCount={wordCount}
            publishHint={{ summary: "At least 30 letters to publish.", body: "At least 50 words to publish." }}
            photo={{ page: options.photoPage, selected: selectedPhoto, uploadAction: uploadLibraryMedia }}
            aiForm={form}
          />
        </div>

        <div className="space-y-6">
          <FormPanel title="Publishing" description="Choose when readers can see the story.">
            <fieldset>
              <legend className="sr-only">Publishing</legend>
              <div className="space-y-2">
                {modeOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer gap-3 rounded-lg border border-line p-3 hover:bg-desk has-[:checked]:border-primary has-[:checked]:bg-primary-soft"
                  >
                    <input
                      type="radio"
                      name="publishMode"
                      value={option.value}
                      checked={publishMode === option.value}
                      onChange={() => setPublishMode(option.value)}
                      className="mt-0.5 h-4 w-4 accent-primary"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-ink">{option.label}</span>
                      <span className="block text-xs text-muted">{option.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div hidden={publishMode !== "schedule"}>
              <FormField id="article-scheduledAt" label="Publish on" error={errors.scheduledAt}>
                <input type="datetime-local" {...fieldProps("scheduledAt")} />
                <p id="article-scheduledAt-hint" className="mt-1 text-xs text-muted">
                  Bangladesh time (GMT+6). The story goes live within a minute of this time.
                </p>
              </FormField>
            </div>
          </FormPanel>

          <FormPanel title="Section and reporter">
            <SectionSelect sections={options.sections} fieldProps={fieldProps} error={errors.categoryId} />
            {Array.from({ length: reporterSlots }, (_, index) => (
              <ReporterSelect
                key={index}
                id={`article-reporter-${index}`}
                label={index === 0 ? "Reporter" : "Second reporter"}
                optional={index > 0}
                reporters={options.reporters}
                defaultValue={initialValues.authorIds[index] || ""}
                error={index === 0 ? errors.authorIds : undefined}
              />
            ))}
            {errors.authorIds && (
              <p id="article-authorIds-error" className="text-sm text-brand">
                {errors.authorIds}
              </p>
            )}
          </FormPanel>

          <FormPanel title="Placement" description="Where else the story is shown.">
            <label className="flex items-start gap-3 text-sm text-ink">
              <input
                type="checkbox"
                name="isFeatured"
                defaultChecked={initialValues.isFeatured}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span>
                <span className="block font-semibold">Featured story</span>
                <span className="block text-xs text-muted">Shown in the featured row of the home page.</span>
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm text-ink">
              <input
                type="checkbox"
                name="isBreaking"
                defaultChecked={initialValues.isBreaking}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span>
                <span className="block font-semibold">Breaking news</span>
                <span className="block text-xs text-muted">Shown in the slider and the news ticker.</span>
              </span>
            </label>
          </FormPanel>

          <FormPanel title="Tags">
            <TagPicker tags={options.tags} selectedIds={initialValues.tagIds} error={errors.tagIds} maxTags={MAX_TAGS} />
          </FormPanel>
        </div>
      </div>

      <FormActionBar>
        <p className="text-sm text-muted">
          <span className="font-semibold text-ink">{chosen.label}</span>
          <span aria-hidden="true"> · </span>
          {wordCount} words
        </p>
        <SubmitButton pending={pending}>{chosen.button}</SubmitButton>
      </FormActionBar>
    </form>
  );
}
