import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import ApplicationForm from "@/components/pages/reporterApplication/ApplicationForm";
import { getLatestApplication } from "@/lib/applicationData";
import { getCurrentUser, homePathFor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";

const linkClass = "inline-block bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark";

const steps = [
  { title: "Apply", text: "Tell us about yourself and the topics you want to cover." },
  { title: "Editor review", text: "An editor reads your application and answers on this page." },
  { title: "Start writing", text: "Get your reporter desk and send your first story." },
];

const duties = [
  "Write original stories on the topics you know best.",
  "Send each article to an editor, who reviews it before it goes live.",
  "Get a reporter page with your photo and a list of your stories.",
  "Earn money based on the views your published stories get.",
];

function Notice({ title, children }) {
  return (
    <div role="status" className="border-t-2 border-ink bg-surface px-6 py-8 sm:px-8">
      <h2 className="font-serif text-2xl font-bold text-ink md:text-3xl">{title}</h2>
      <div className="mt-3 max-w-xl space-y-4 text-muted">{children}</div>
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
      <header className="mt-4 border-b border-line pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Join the newsroom</p>
        <h1 className="mt-2 font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">Become a reporter</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Do you want to write news for DESHBELA? Send us your application. An editor will read it and answer you.
        </p>
      </header>

      <ol className="grid border-b-2 border-ink sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4 border-b border-line py-5 last:border-b-0 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
            <span className="font-serif text-4xl font-bold leading-none text-brand">{index + 1}</span>
            <span>
              <span className="block font-serif text-lg font-bold text-ink">{step.title}</span>
              <span className="mt-1 block text-sm text-muted">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-8 lg:pr-10">
          <Panel />

          <section className="mt-8 flex flex-col gap-4 border border-line p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-lg">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Optional, for reporters</p>
              <h2 className="mt-1 font-serif text-xl font-bold text-ink">Reporter subscription</h2>
              <p className="mt-1 text-sm text-muted">
                AI writing tools, a personal assistant and a top place in the news feed, with a monthly or yearly plan.
              </p>
            </div>
            <Link href="/reporter-subscription" className="shrink-0 border border-ink px-5 py-2.5 text-center text-sm font-semibold text-ink hover:bg-ink hover:text-paper">
              See the plans
            </Link>
          </section>
        </div>

        <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
          <section>
            <h2 className="border-t-2 border-ink pt-3 font-serif text-xl font-bold text-ink">What reporters do</h2>
            <ul className="mt-2">
              {duties.map((duty) => (
                <li key={duty} className="flex gap-3 border-b border-line py-3 text-sm text-muted last:border-b-0">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />
                  {duty}
                </li>
              ))}
            </ul>
          </section>

        </aside>
      </div>
    </Container>
  );
}
