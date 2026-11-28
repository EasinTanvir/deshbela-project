import SectionTitle from "@/components/common/SectionTitle";
import AddBreakingForm from "@/components/pages/admin/AddBreakingForm";
import BreakingNewsOrder from "@/components/pages/admin/BreakingNewsOrder";
import { getBreakingCandidates, getBreakingNews } from "@/lib/breakingNewsData";
import { requireEditor } from "@/lib/currentUser";

export default async function BreakingNewsDesk() {
  await requireEditor();
  const [breaking, candidates] = await Promise.all([getBreakingNews(), getBreakingCandidates()]);

  return (
    <div className="space-y-10">
      <section>
        <SectionTitle title="Order in the slider and ticker" />
        <p className="mb-4 text-sm text-muted">Number 1 is shown first. Use Up and Down to change the order.</p>
        <BreakingNewsOrder articles={breaking} />
      </section>

      <section className="max-w-2xl">
        <SectionTitle title="Add breaking news" />
        <AddBreakingForm candidates={candidates} />
      </section>
    </div>
  );
}
