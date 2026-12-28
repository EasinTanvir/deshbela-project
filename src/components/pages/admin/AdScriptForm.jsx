"use client";

import { useState } from "react";
import { saveAdScriptForm } from "@/actions/admin/adScriptActions";
import AdScriptFrame from "@/components/common/AdScriptFrame";
import FormField from "@/components/common/FormField";
import FormActionBar from "@/components/dashboard/FormActionBar";
import FormPanel from "@/components/dashboard/FormPanel";
import SubmitButton from "@/components/dashboard/SubmitButton";
import AdInTextFields from "@/components/pages/admin/AdInTextFields";
import AdPlacePicker from "@/components/pages/admin/AdPlacePicker";
import { findAdPage } from "@/constants/adScriptOptions";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  name: check.text({ label: "a name", min: 3, max: 80 }),
  code: check.text({ label: "the ad code", min: 10, max: 20000 }),
};

const previewSizes = {
  middle: "h-[90px] max-w-[728px]",
  side: "h-[250px] max-w-[300px]",
  "in-text": "h-[250px] max-w-[300px]",
};

export default function AdScriptForm({ scriptId, initialValues, showing }) {
  const { errors, pending, fieldProps, onSubmit, form } = useActionForm({
    action: saveAdScriptForm,
    prefix: "script",
    rules,
    initialValues,
  });
  const [page, setPage] = useState(initialValues.page);
  const [position, setPosition] = useState(initialValues.position);
  const [previewCode, setPreviewCode] = useState(initialValues.code);
  const code = form.watch("code") ?? initialValues.code;
  const codeProps = fieldProps("code");

  function changePage(value) {
    setPage(value);
    setPosition(findAdPage(value).positions[0]);
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={pending}>
      {scriptId && <input type="hidden" name="scriptId" value={scriptId} />}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <FormPanel title="Ad code" description="Paste the code you got from the ad network, such as Google AdSense.">
            <FormField id="script-name" label="Name" error={errors.name}>
              <input type="text" placeholder="For example: Home page banner from AdSense" {...fieldProps("name")} />
              <p id="script-name-hint" className="mt-1 text-xs text-muted">
                Only staff see this name.
              </p>
            </FormField>

            <FormField id="script-code" label="Code" error={errors.code}>
              <textarea rows={14} spellCheck={false} {...codeProps} className={`${codeProps.className} font-mono`} />
              <p id="script-code-hint" className="mt-1 text-xs text-muted">
                HTML and script tags are allowed. The code runs in a sealed box inside the ad space.
              </p>
            </FormField>
          </FormPanel>

          <FormPanel
            title="Preview"
            description="How the code looks in the ad space."
            action={
              <button
                type="button"
                onClick={() => setPreviewCode(code)}
                className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:bg-desk"
              >
                Refresh preview
              </button>
            }
          >
            <div className="overflow-x-auto rounded-lg bg-surface p-4">
              <div className={`relative mx-auto w-full border border-line bg-paper ${previewSizes[position] || previewSizes.side}`}>
                {previewCode.trim() ? (
                  <AdScriptFrame key={`${position}-${previewCode}`} code={previewCode} title="Ad preview" />
                ) : (
                  <span className="flex h-full items-center justify-center text-sm text-muted">Paste code to see it here</span>
                )}
              </div>
            </div>
          </FormPanel>
        </div>

        <div className="space-y-6">
          <FormPanel title="Where it shows" description="Pick a page, then the place on that page.">
            <AdPlacePicker
              page={page}
              position={position}
              onPageChange={changePage}
              onPositionChange={setPosition}
              showing={showing.filter((script) => script.id !== scriptId)}
              errors={errors}
            />
          </FormPanel>

          {position === "in-text" && (
            <FormPanel title="Inside the story">
              <AdInTextFields adCount={initialValues.adCount} everyParagraphs={initialValues.everyParagraphs} errors={errors} />
            </FormPanel>
          )}

          <FormPanel title="Status">
            <label className="flex items-start gap-3 text-sm text-ink">
              <input
                type="checkbox"
                name="isActive"
                defaultChecked={initialValues.status === "ACTIVE"}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span>
                <span className="block font-semibold">Show this script</span>
                <span className="block text-xs text-muted">Untick to pause it without deleting the code.</span>
              </span>
            </label>
          </FormPanel>
        </div>
      </div>

      <FormActionBar>
        <p className="text-sm text-muted">Changes show on the site as soon as you save.</p>
        <SubmitButton pending={pending}>{scriptId ? "Save changes" : "Add ad script"}</SubmitButton>
      </FormActionBar>
    </form>
  );
}
