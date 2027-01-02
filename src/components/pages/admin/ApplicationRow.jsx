"use client";

import { useState } from "react";
import { approveReporterApplication, rejectReporterApplication } from "@/actions/admin/applicationActions";
import ActionButton from "@/components/common/ActionButton";
import { formatDay } from "@/lib/formatDate";

const statusNames = { PENDING: "Waiting", APPROVED: "Approved", REJECTED: "Rejected" };

export default function ApplicationRow({ application }) {
  const [note, setNote] = useState("");
  const isPending = application.status === "PENDING";

  return (
    <li className="grid gap-4 py-5 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <p className="font-semibold text-ink">
          {application.name}
          <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-brand">
            {statusNames[application.status]}
          </span>
        </p>
        <p className="text-sm text-muted">
          {application.email} · {application.phone}
        </p>
        <p className="text-xs text-muted">
          Sent <time dateTime={application.createdAt}>{formatDay(application.createdAt)}</time>
        </p>
        <p className="mt-3 text-sm text-ink">
          <span className="font-semibold">Topics:</span> {application.topics}
        </p>
        <p className="mt-2 whitespace-pre-line text-sm text-muted">{application.bio}</p>
        {(application.cvLink || application.sampleLink) && (
          <p className="mt-2 flex flex-wrap gap-4 text-sm">
            {application.cvLink && (
              <a href={application.cvLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline hover:text-brand">
                CV
              </a>
            )}
            {application.sampleLink && (
              <a href={application.sampleLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline hover:text-brand">
                Previous work
              </a>
            )}
          </p>
        )}
        {application.status === "REJECTED" && application.reviewNote && (
          <p className="mt-2 text-sm text-muted">Reason given: {application.reviewNote}</p>
        )}
      </div>

      {isPending && (
        <div className="lg:col-span-5">
          <label htmlFor={`note-${application.id}`} className="mb-1 block text-xs font-semibold text-muted">
            Reason (needed only to reject)
          </label>
          <textarea
            id={`note-${application.id}`}
            rows={3}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink"
          />
          <div className="mt-3 flex gap-3">
            <ActionButton
              action={approveReporterApplication}
              fields={{ applicationId: application.id }}
              label={`Approve ${application.name}`}
              confirmText={`Make ${application.name} a reporter?`}
              className="rounded-lg bg-primary px-4 py-1.5 text-sm font-semibold text-paper hover:bg-primary-dark"
            >
              Approve
            </ActionButton>
            <ActionButton
              action={rejectReporterApplication}
              fields={{ applicationId: application.id, note }}
              label={`Reject ${application.name}`}
              className="border border-ink px-4 py-1.5 text-sm font-semibold text-ink hover:bg-surface"
            >
              Reject
            </ActionButton>
          </div>
        </div>
      )}
    </li>
  );
}
