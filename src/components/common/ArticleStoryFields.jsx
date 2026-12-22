"use client";

import AiWriter from "@/components/aiWriter/AiWriter";
import FormField from "@/components/common/FormField";
import PhotoPicker from "@/components/common/PhotoPicker";
import FormPanel from "@/components/dashboard/FormPanel";

function CharacterCount({ value, max }) {
  const length = (value || "").length;
  return (
    <span className={`shrink-0 tabular-nums ${length > max ? "text-brand" : "text-muted"}`}>
      {length}/{max}
    </span>
  );
}

export default function ArticleStoryFields({ fieldProps, errors, watched, wordCount, photo, publishHint, aiForm }) {
  const aiButton = (field, label) => (aiForm ? <AiWriter field={field} label={label} form={aiForm} /> : null);

  return (
    <>
      <FormPanel title="Story" description="Headline, description and a short summary of the story.">
        <FormField id="article-title" label="Headline" error={errors.title}>
          <input type="text" placeholder="Write a clear, short headline" {...fieldProps("title")} />
          <p id="article-title-hint" className="mt-1 flex justify-between gap-3 text-xs text-muted">
            <span>Between 10 and 150 letters.</span>
            <CharacterCount value={watched.title} max={150} />
          </p>
        </FormField>

        <FormField id="article-body" label="Description" error={errors.body} action={aiButton("body", "Description")}>
          <textarea rows={18} placeholder="Write the whole story here" {...fieldProps("body")} />
          <p id="article-body-hint" className="mt-1 flex justify-between gap-3 text-xs text-muted">
            <span>Leave an empty line between paragraphs. {publishHint.body}</span>
            <span className="shrink-0 tabular-nums">{wordCount} words</span>
          </p>
        </FormField>

        <FormField id="article-summary" label="Summary" error={errors.summary} action={aiButton("summary", "Summary")}>
          <textarea rows={3} placeholder="One or two sentences about the story" {...fieldProps("summary")} />
          <p id="article-summary-hint" className="mt-1 flex justify-between gap-3 text-xs text-muted">
            <span>Write it after the description. Shown under the headline and in search results. {publishHint.summary}</span>
            <CharacterCount value={watched.summary} max={300} />
          </p>
        </FormField>
      </FormPanel>

      <FormPanel title="Cover photo" description="Shown at the top of the story and when it is shared.">
        <PhotoPicker
          initialPage={photo.page}
          selectedPhoto={photo.selected}
          error={errors.photoId}
          uploadAction={photo.uploadAction}
        />
      </FormPanel>

      <FormPanel title="Search engines" description="Optional. Leave it empty to use the headline.">
        <FormField id="article-metaTitle" label="Search title" error={errors.metaTitle} action={aiButton("metaTitle", "Search title")}>
          <input type="text" {...fieldProps("metaTitle")} />
          <p id="article-metaTitle-hint" className="mt-1 flex justify-between gap-3 text-xs text-muted">
            <span>Shown as the blue link on Google.</span>
            <CharacterCount value={watched.metaTitle} max={70} />
          </p>
        </FormField>
      </FormPanel>
    </>
  );
}
