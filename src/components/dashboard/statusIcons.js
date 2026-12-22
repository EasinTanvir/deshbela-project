import { CalendarClock, CircleCheck, Clock, FilePen, FileX } from "lucide-react";

export const STATUS_ICONS = {
  draft: FilePen,
  "in-review": Clock,
  rejected: FileX,
  scheduled: CalendarClock,
  published: CircleCheck,
};
