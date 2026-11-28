import { NEWS_IMAGES } from "@/constants/images";

const advertisements = [
  {
    id: "ad-1",
    title: "Green Leaf Bank savings account",
    type: "IMAGE",
    placement: "placement-1",
    imageUrl: NEWS_IMAGES.citySkylineClouds,
    targetUrl: "https://example.com/green-leaf-bank",
    adsenseSlotId: null,
    startDate: "2026-11-15",
    endDate: "2026-12-15",
    status: "ACTIVE",
  },
  {
    id: "ad-2",
    title: "Google AdSense side box",
    type: "ADSENSE",
    placement: "placement-3",
    imageUrl: null,
    targetUrl: null,
    adsenseSlotId: "1234567890",
    startDate: "2026-10-01",
    endDate: "2027-09-30",
    status: "ACTIVE",
  },
  {
    id: "ad-3",
    title: "Winter sale at City Mart",
    type: "IMAGE",
    placement: "placement-2",
    imageUrl: NEWS_IMAGES.townRooftopsSunset,
    targetUrl: "https://example.com/city-mart",
    adsenseSlotId: null,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    status: "PAUSED",
  },
];

export default advertisements;
