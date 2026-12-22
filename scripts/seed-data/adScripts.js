const bannerCode = `<div id="ad" style="height:90px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 24px;box-sizing:border-box;font-family:Arial,sans-serif;background:#f4f1ea;border-top:3px solid #1f3a5a"></div>
<script>
  var offers = [
    { text: "Fresh vegetables at your door by 9 am", brand: "Bazaar Mart" },
    { text: "Open a savings account in five minutes", brand: "Padma Bank" },
    { text: "Dhaka to Cox's Bazar from 4,999 taka", brand: "Sky Bangla Air" }
  ];
  var offer = offers[Math.floor(Math.random() * offers.length)];
  document.getElementById("ad").innerHTML =
    '<div><div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#666">' + offer.brand + '</div>' +
    '<div style="font-size:20px;font-weight:bold;color:#1c1c1c">' + offer.text + '</div></div>' +
    '<a href="https://example.com" style="padding:10px 18px;background:#1f3a5a;color:#fff;text-decoration:none;font-size:14px;font-weight:bold">Learn more</a>';
</script>`;

const boxCode = `<div id="box" style="height:250px;box-sizing:border-box;padding:24px;font-family:Arial,sans-serif;background:#1f3a5a;color:#fff;display:flex;flex-direction:column;justify-content:space-between"></div>
<script>
  var hours = new Date().getHours();
  var greeting = hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";
  document.getElementById("box").innerHTML =
    '<div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:.7">Sponsored</div>' +
    '<div><div style="font-size:14px;opacity:.8">' + greeting + ' from Grameen Tea</div>' +
    '<div style="font-size:26px;font-weight:bold;line-height:1.2;margin-top:6px">A cup of Sylhet in every morning</div></div>' +
    '<a href="https://example.com" style="align-self:flex-start;padding:8px 16px;background:#fff;color:#1f3a5a;text-decoration:none;font-size:13px;font-weight:bold">Shop now</a>';
</script>`;

const adScripts = [
  {
    id: "script-1",
    name: "Demo banner (every page)",
    code: bannerCode,
    size: "leaderboard",
    pages: ["all"],
    status: "ACTIVE",
    updatedAt: "2026-12-22T09:00:00.000Z",
  },
  {
    id: "script-2",
    name: "Demo side box",
    code: boxCode,
    size: "rectangle",
    pages: ["home", "article", "category", "search", "tag"],
    status: "ACTIVE",
    updatedAt: "2026-12-22T09:05:00.000Z",
  },
  {
    id: "script-3",
    name: "Demo video page banner",
    code: bannerCode,
    size: "leaderboard",
    pages: ["videos"],
    status: "PAUSED",
    updatedAt: "2026-12-22T09:10:00.000Z",
  },
];

export default adScripts;
