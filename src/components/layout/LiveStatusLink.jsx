import LiveLink from "@/components/layout/LiveLink";
import { isStreamLive } from "@/lib/liveData";

export default async function LiveStatusLink() {
  const isLive = await isStreamLive();
  return <LiveLink isLive={isLive} />;
}
