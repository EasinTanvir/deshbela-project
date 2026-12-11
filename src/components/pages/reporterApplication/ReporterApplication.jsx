import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import ApplicationForm from "@/components/pages/reporterApplication/ApplicationForm";
import { getLatestApplication } from "@/lib/applicationData";
import { getCurrentUser, homePathFor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";

const linkClass = "inline-block bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark";

const duties = [
  "Write original stories on the topics you know best.",
  "Send each article to an editor, who reviews it before it goes live.",
  "Get a reporter page with your photo and a list of your stories.",
  "Earn money based on the views your published stories get.",
];

function Notice({ title, children }) {
  return (
    <div role="status" className="border border-line bg-surface p-5">
      <h2 className="font-serif text-2xl font-bold text-ink">{title}</h2>
      <div className="mt-2 space-y-3 text-muted">{children}</div>
    </div>
  );
}

async function Panel() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Notice title="Log in to apply">
        <p>You need a free DESHBELA account first. After you log in, you will come back to this page.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/login?from=/become-a-reporter" className={linkClass}>
            Log in to apply
          </Link>
          <Link href="/register" className="font-semibold text-ink underline hover:text-brand">
            Create an account
          </Link>
        </div>
      </Notice>
    );
  }

  if (user.roleId !== "role-reader") {
    return (
      <Notice title="You are already on the team">
        <p>Your account can already write for DESHBELA.</p>
        <Link href={homePathFor(user)} className={linkClass}>
          Go to my dashboard
        </Link>
      </Notice>
    );
  }

  const latest = await getLatestApplication(user.id);

  if (latest && latest.status === "PENDING") {
    return (
      <Notice title="Application under review">
        <p>
          We got your application on <time dateTime={latest.createdAt}>{formatDay(latest.createdAt)}</time>. An editor will
          read it soon. You will see the answer on this page.
        </p>
      </Notice>
    );
  }

  return (
    <div className="space-y-6">
      {latest && latest.status === "REJECTED" && (
        <Notice title="Your last application was not accepted">
          {latest.reviewNote && <p>Reason from the editor: {latest.reviewNote}</p>}
          <p>You can fix the points above and apply again.</p>
        </Notice>
      )}
      <ApplicationForm />
    </div>
  );
}

export default function ReporterApplication() {
  return (
    <Container className="mt-6">
      <Breadcrumb items={[{ label: "Become a reporter", href: "/become-a-reporter" }]} />
      <header className="mt-4 border-b-2 border-ink pb-4">
        <h1 className="font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">Become a reporter</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Do you want to write news for DESHBELA? Send us your application. An editor will read it and answer you.
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <h2 className="font-serif text-xl font-bold text-ink">What reporters do</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </aside>
        <div className="lg:col-span-8">
          <Panel />
        </div>
      </div>
    </Container>
  );
}
