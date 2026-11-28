import SectionTitle from "@/components/common/SectionTitle";
import ContactMessageList from "@/components/pages/admin/ContactMessageList";
import InquiryList from "@/components/pages/admin/InquiryList";
import { requireAdmin } from "@/lib/currentUser";
import { getAdvertiserInquiries, getContactMessages } from "@/lib/messageData";

export default async function MessageInbox() {
  await requireAdmin();
  const [inquiries, messages] = await Promise.all([getAdvertiserInquiries(), getContactMessages()]);
  const newCount = inquiries.filter((inquiry) => inquiry.status === "NEW").length;

  return (
    <div className="space-y-10">
      <section>
        <SectionTitle title={`Advertiser inquiries (${newCount} new)`} />
        <p className="mb-4 text-sm text-muted">Sent from the Advertise With Us page.</p>
        <InquiryList inquiries={inquiries} />
      </section>

      <section>
        <SectionTitle title={`Contact messages (${messages.length})`} />
        <p className="mb-4 text-sm text-muted">Sent from the Contact Us page.</p>
        <ContactMessageList messages={messages} />
      </section>
    </div>
  );
}
