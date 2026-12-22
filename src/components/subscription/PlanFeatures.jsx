import { FEATURE_ICONS } from "@/components/subscription/featureIcons";
import { SUBSCRIPTION_FEATURES } from "@/lib/subscription/plans";

const looks = {
  panel: {
    list: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
    item: "flex gap-3 rounded-xl border border-line p-4",
    icon: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary",
    title: "text-sm font-semibold text-ink",
  },
  paper: {
    list: "grid border-t border-ink sm:grid-cols-2 lg:grid-cols-5",
    item: "flex gap-3 border-b border-line py-4 sm:pr-4 lg:flex-col lg:border-b-0 lg:border-l lg:px-4 lg:first:border-l-0 lg:first:pl-0",
    icon: "flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-ink",
    title: "font-serif text-lg font-bold leading-snug text-ink",
  },
};

export default function PlanFeatures({ look = "panel" }) {
  const style = looks[look];

  return (
    <ul className={style.list}>
      {SUBSCRIPTION_FEATURES.map((feature) => {
        const Icon = FEATURE_ICONS[feature.icon];
        return (
          <li key={feature.title} className={style.item}>
            <span className={style.icon}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className={`block ${style.title}`}>{feature.title}</span>
              <span className="mt-1 block text-sm text-muted">{feature.text}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
