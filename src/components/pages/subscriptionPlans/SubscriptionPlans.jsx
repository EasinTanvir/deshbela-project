import Link from "next/link";
import { Suspense } from "react";
import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import DiscountBanner from "@/components/subscription/DiscountBanner";
import PlanCard from "@/components/subscription/PlanCard";
import PlanFeatures from "@/components/subscription/PlanFeatures";
import PlanAction from "@/components/pages/subscriptionPlans/PlanAction";
import { CANCEL_NOTE } from "@/lib/subscription/plans";
import { getOffers } from "@/lib/subscription/subscriptionData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

const questions = [
  { question: "Do I need a subscription to report?", answer: "No. Every reporter can write, send stories for review and earn from views for free. The subscription only adds extra tools." },
  { question: "Can I cancel in the middle?", answer: CANCEL_NOTE },
  {
    question: "How do I renew?",
    answer: "A plan does not renew by itself. In the last 7 days of your cycle a Renew now button appears on your desk. The new cycle starts when the old one ends, so you lose no days.",
  },
  { question: "How do I pay?", answer: "Online through SSLCommerz with a card, bKash, Nagad or internet banking. You get an invoice you can print or download as a PDF." },
];

export default async function SubscriptionPlans() {
  const settings = await getSubscriptionSettings();
  const offers = await getOffers(settings);
  const paused = !settings.enabled;

  return (
    <Container className="mt-6">
      <Breadcrumb items={[{ label: "Become a reporter", href: "/become-a-reporter" }, { label: "Reporter subscription", href: "/reporter-subscription" }]} />

      <header className="mt-4 border-y-4 border-double border-ink py-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">For Deshbela reporters</p>
        <h1 className="mt-2 font-serif text-4xl font-black leading-tight text-ink md:text-6xl">Reporter subscription</h1>
        <p className="mx-auto mt-3 max-w-2xl font-body text-lg italic text-muted">
          AI writing tools, a personal desk assistant and the top of the news feed. Regular reporting stays free.
        </p>
      </header>

      {paused && (
        <p role="status" className="mt-8 border-l-2 border-ink bg-surface px-4 py-3 text-sm text-ink">
          <span className="font-semibold">Subscription features are paused for now.</span> New plans will open again soon. Reporters who already
          have a plan keep every feature.
        </p>
      )}

      {!paused && (
        <div className="mt-8">
          <DiscountBanner offers={offers} look="paper" />
        </div>
      )}

      <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
        {offers.map((offer) => (
          <PlanCard key={offer.plan} offer={offer} highlight={offer.plan === "YEARLY"} look="paper">
            <Suspense fallback={<span className="block h-11 bg-surface" />}>
              <PlanAction paused={paused} highlight={offer.plan === "YEARLY"} />
            </Suspense>
          </PlanCard>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="mb-4 font-serif text-2xl font-bold text-ink">What subscribers get</h2>
        <PlanFeatures look="paper" />
      </section>

      <section className="mt-14 grid gap-8 border-t-2 border-ink pt-6 md:grid-cols-2">
        {questions.map((item) => (
          <div key={item.question}>
            <h3 className="font-serif text-lg font-bold text-ink">{item.question}</h3>
            <p className="mt-1 font-body text-base leading-7 text-muted">{item.answer}</p>
          </div>
        ))}
      </section>

      <p className="mt-10 border-t border-line py-6 text-center text-sm text-muted">
        Not a reporter yet?{" "}
        <Link href="/become-a-reporter" className="font-semibold text-ink underline hover:text-brand">
          Apply to become a reporter
        </Link>
      </p>
    </Container>
  );
}
