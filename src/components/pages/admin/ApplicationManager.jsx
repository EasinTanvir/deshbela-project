import ApplicationRow from "@/components/pages/admin/ApplicationRow";
import SectionTitle from "@/components/common/SectionTitle";
import { getApplications } from "@/lib/applicationData";
import { requireEditor } from "@/lib/currentUser";

export default async function ApplicationManager() {
  await requireEditor();
  const applications = await getApplications();
  const waiting = applications.filter((application) => application.status === "PENDING");
  const answered = applications.filter((application) => application.status !== "PENDING");

  return (
    <div className="space-y-10">
      <section>
        <SectionTitle title={`Waiting for an answer (${waiting.length})`} />
        {waiting.length === 0 ? (
          <p className="text-muted">No applications are waiting.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {waiting.map((application) => (
              <ApplicationRow key={application.id} application={application} />
            ))}
          </ul>
        )}
      </section>

      {answered.length > 0 && (
        <section>
          <SectionTitle title={`Answered (${answered.length})`} />
          <ul className="divide-y divide-line border-y border-line">
            {answered.map((application) => (
              <ApplicationRow key={application.id} application={application} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
