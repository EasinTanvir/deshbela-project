"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import ModeTabs from "@/components/pages/banglaConverter/ModeTabs";
import PaneButton from "@/components/pages/banglaConverter/PaneButton";
import TextPane from "@/components/pages/banglaConverter/TextPane";
import { CONVERTER_MODES, findMode } from "@/lib/banglaConverter/modes";

export default function ConverterTool() {
  const [modeId, setModeId] = useState(CONVERTER_MODES[0].id);
  const [input, setInput] = useState("");
  const mode = findMode(modeId);
  const output = useMemo(() => mode.run(input), [mode, input]);

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);
      toast.success("Copied to the clipboard.");
    } catch {
      toast.error("Could not copy. Select the text and copy it by hand.");
    }
  }

  async function pasteInput() {
    try {
      setInput(await navigator.clipboard.readText());
    } catch {
      toast.error("Could not paste. Press Ctrl+V in the box instead.");
    }
  }

  return (
    <div>
      <ModeTabs activeId={modeId} onChange={setModeId} />
      <p className="mt-3 text-sm text-muted">{mode.note}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <TextPane
          id="converter-input"
          label={mode.inputLabel}
          value={input}
          placeholder={mode.inputPlaceholder}
          onChange={(event) => setInput(event.target.value)}
          actions={
            <>
              <PaneButton onClick={pasteInput}>Paste</PaneButton>
              <PaneButton onClick={() => setInput("")} disabled={input === ""}>
                Clear
              </PaneButton>
            </>
          }
        />
        <TextPane
          id="converter-output"
          label={mode.outputLabel}
          value={output}
          readOnly
          placeholder="The result shows here"
          actions={
            <PaneButton primary onClick={copyOutput} disabled={output === ""}>
              Copy
            </PaneButton>
          }
        />
      </div>
    </div>
  );
}
