"use client";

import { toggleAdScript } from "@/actions/admin/adScriptActions";
import ActionButton from "@/components/common/ActionButton";
import { AD_PAGES, AD_POSITIONS, findAdPage } from "@/constants/adScriptOptions";

export default function AdPlacePicker({ page, position, onPageChange, onPositionChange, showing, errors }) {
  const positions = findAdPage(page)?.positions || [];

  return (
    <div className="space-y-5">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">Page</span>
        <select
          name="page"
          value={page}
          onChange={(event) => onPageChange(event.target.value)}
          className="w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-primary"
        >
          {AD_PAGES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.page && <span className="mt-1 block text-sm text-brand">{errors.page}</span>}
      </label>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold text-ink">Position</legend>
        <div className="space-y-2">
          {positions.map((value) => {
            const taken = showing.find((script) => script.page === page && script.position === value);
            return (
              <div key={value} className="rounded-lg border border-line has-[:checked]:border-primary has-[:checked]:bg-primary-soft">
                <label className="flex cursor-pointer items-start gap-3 p-3">
                  <input
                    type="radio"
                    name="position"
                    value={value}
                    checked={position === value}
                    onChange={() => onPositionChange(value)}
                    className="mt-0.5 h-4 w-4 accent-primary"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-ink">{AD_POSITIONS[value].label}</span>
                    <span className="block text-xs text-muted">{AD_POSITIONS[value].hint}</span>
                  </span>
                </label>
                {taken && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2 text-xs">
                    <span className="text-warn">
                      Showing now: <b>{taken.name}</b>
                    </span>
                    <ActionButton
                      action={toggleAdScript}
                      fields={{ scriptId: taken.id }}
                      busyText="Pausing..."
                      className="rounded-md border border-line bg-paper px-2.5 py-1 font-semibold text-ink hover:bg-desk"
                    >
                      Pause it
                    </ActionButton>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {errors.position && <p className="mt-2 text-sm text-brand">{errors.position}</p>}
      </fieldset>
    </div>
  );
}
