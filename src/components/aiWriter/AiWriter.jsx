"use client";

import { Sparkles } from "lucide-react";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { writeWithAi } from "@/actions/common/aiWriterActions";
import AiWriterModal from "@/components/aiWriter/AiWriterModal";

const EMPTY = { instruction: "", text: "", error: "" };

export default function AiWriter({ field, label, form }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState(EMPTY);
  const [pending, setPending] = useState(false);

  async function generate({ instruction, previous }) {
    const values = form.getValues();
    setPending(true);
    setState((current) => ({ ...current, error: "" }));
    try {
      const result = await writeWithAi({
        field,
        title: values.title || "",
        summary: field === "summary" ? "" : values.summary || "",
        current: values[field] || "",
        previous,
        instruction,
      });
      if (result.status === "error") setState((current) => ({ ...current, error: result.message }));
      else setState((current) => ({ ...current, text: result.text }));
    } catch {
      setState((current) => ({ ...current, error: "Something went wrong. Please try again." }));
    } finally {
      setPending(false);
    }
  }

  function openWriter() {
    const title = (form.getValues("title") || "").trim();
    if (title.length < 10) {
      toast.error("Please write the headline first. The AI starts from it.");
      form.setFocus("title");
      return;
    }
    setState(EMPTY);
    setOpen(true);
    generate({ instruction: "", previous: "" });
  }

  const close = useCallback(() => setOpen(false), []);

  function insert() {
    form.setValue(field, state.text, { shouldDirty: true, shouldValidate: true });
    setOpen(false);
    toast.success(`${label} inserted.`);
  }

  return (
    <>
      <button
        type="button"
        onClick={openWriter}
        className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary hover:border-primary"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Write with AI
      </button>

      {open && (
        <AiWriterModal
          field={field}
          label={label}
          instruction={state.instruction}
          onInstruction={(instruction) => setState((current) => ({ ...current, instruction }))}
          text={state.text}
          onText={(text) => setState((current) => ({ ...current, text }))}
          pending={pending}
          error={state.error}
          onGenerate={() => generate({ instruction: state.instruction, previous: state.text })}
          onRegenerate={() => generate({ instruction: state.instruction, previous: "" })}
          onInsert={insert}
          onClose={close}
        />
      )}
    </>
  );
}
