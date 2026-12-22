import Link from "next/link";
import { Plus } from "lucide-react";
import { removeAdScript, toggleAdScript } from "@/actions/admin/adScriptActions";
import ActionButton from "@/components/common/ActionButton";
import { AD_SCRIPT_PAGES, AD_SCRIPT_SIZES } from "@/constants/adScriptOptions";
import { getAdScripts } from "@/lib/adScriptData";
import { requireEditor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";

function labelOf(options, value) {
  const option = options.find((item) => item.value === value);
  return option ? option.label : value;
}

export default async function AdScriptDesk() {
  await requireEditor();
  const scripts = await getAdScripts();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm text-muted">
          Paste the code from an ad network, pick the ad space and the pages, and it shows in that space. Each script runs
          in its own sealed box, so it can not change the rest of the page.
        </p>
        <Link
          href="/admin/ad-scripts/new"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New ad script
        </Link>
      </div>

      {scripts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line py-12 text-center text-sm text-muted">
          No ad script yet. The ad spaces show banner ads or stay empty.
        </p>
      ) : (
        <ul className="divide-y divide-line rounded-xl border border-line">
          {scripts.map((script) => {
            const isActive = script.status === "ACTIVE";
            return (
              <li key={script.id} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/admin/ad-scripts/${script.id}`} className="font-semibold text-ink hover:text-primary">
                      {script.name}
                    </Link>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isActive ? "bg-ok/10 text-ok" : "bg-desk text-muted"
                      }`}
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                      {isActive ? "Showing" : "Paused"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {labelOf(AD_SCRIPT_SIZES, script.size)} · changed on{" "}
                    <time dateTime={script.updatedAt}>{formatDay(script.updatedAt)}</time>
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {script.pages.map((page) => (
                      <li key={page} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink">
                        {labelOf(AD_SCRIPT_PAGES, page)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 text-sm font-semibold">
                  <Link href={`/admin/ad-scripts/${script.id}`} className="rounded-lg border border-line px-3 py-1.5 text-ink hover:bg-desk">
                    Edit
                  </Link>
                  <ActionButton
                    action={toggleAdScript}
                    fields={{ scriptId: script.id }}
                    className="rounded-lg border border-line px-3 py-1.5 text-ink hover:bg-desk"
                    busyText="Saving..."
                  >
                    {isActive ? "Pause" : "Show again"}
                  </ActionButton>
                  <ActionButton
                    action={removeAdScript}
                    fields={{ scriptId: script.id }}
                    confirmText={`Delete the ad script "${script.name}"?`}
                    className="rounded-lg px-3 py-1.5 text-muted hover:bg-brand-soft hover:text-brand"
                    busyText="Deleting..."
                  >
                    Delete
                  </ActionButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
