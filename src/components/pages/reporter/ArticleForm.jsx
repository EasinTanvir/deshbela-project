"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { uploadMedia } from "@/actions/reporter/mediaActions";
import ArticleStoryFields from "@/components/common/ArticleStoryFields";
import SectionSelect from "@/components/common/SectionSelect";
import TagPicker from "@/components/common/TagPicker";
import FormActionBar from "@/components/dashboard/FormActionBar";
import FormPanel from "@/components/dashboard/FormPanel";
import SubmitButton from "@/components/dashboard/SubmitButton";
import { MAX_TAGS } from "@/constants/articleRules";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  title: check.text({ label: "a title", min: 10, max: 150 }),
  body: { deps: ["summary"] },
  summary: check.after("body", "Please write the description first, then the summary.", check.text({ label: "a summary", max: 300, required: false })),
  metaTitle: check.text({ label: "a search title", max: 70, required: false }),
};

const steps = ["Save a draft while you write.", "Send it for review when it is ready.", "An editor checks it and publishes it."];

function countWords(text) {
  return (text || "").split(/\s+/).filter(Boolean).length;
}

export default function ArticleForm({ action, articleId, initialValues, options, selectedPhoto, aiTools = false, draftLabel = "Save draft", canSend = true }) {
  const { errors, pending, fieldProps, onSubmit, form } = useActionForm({
    action,
    prefix: "article",
    rules,
    initialValues,
  });
  const [intent, setIntent] = useState("");
  const watched = {
    title: form.watch("title") ?? initialValues.title,
    summary: form.watch("summary") ?? initialValues.summary,
    metaTitle: form.watch("metaTitle") ?? initialValues.metaTitle,
  };
  const wordCount = countWords(form.watch("body") ?? initialValues.body);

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
            publishHint={{ summary: "", body: "At least 50 words to send for review." }}
            photo={{ page: options.photoPage, selected: selectedPhoto, uploadAction: uploadMedia }}
            aiForm={aiTools ? form : null}
          />
        </div>

        <div className="space-y-6">
          <FormPanel title="How it works">
            <ol className="space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-xs font-semibold text-muted">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </FormPanel>

          {!aiTools && (
            <Link
              href="/reporter/subscription"
              className="flex gap-3 rounded-xl border border-dashed border-primary/40 bg-primary-soft/60 p-4 hover:border-primary"
            >
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-ink">Write faster with AI</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted">
                  Subscribers can write the description, summary and search title from the headline.
                </span>
              </span>
            </Link>
          )}

          <FormPanel title="Section and tags">
            <SectionSelect sections={options.sections} fieldProps={fieldProps} error={errors.categoryId} />
            <TagPicker tags={options.tags} selectedIds={initialValues.tagIds} error={errors.tagIds} maxTags={MAX_TAGS} showLabel />
          </FormPanel>
        </div>
      </div>

      <FormActionBar>
        <p className="text-sm text-muted">{wordCount} words</p>
        <div className="flex flex-wrap gap-2">
          <SubmitButton
            look={canSend ? "plain" : undefined}
            name="intent"
            value="draft"
            pending={pending}
            busy={pending && intent === "draft"}
            onClick={() => setIntent("draft")}
          >
            {draftLabel}
          </SubmitButton>
          {canSend && (
            <SubmitButton
              name="intent"
              value="submit"
              pending={pending}
              busy={pending && intent === "submit"}
              onClick={() => setIntent("submit")}
            >
              Send for review
            </SubmitButton>
          )}
        </div>
      </FormActionBar>
    </form>
  );
}
