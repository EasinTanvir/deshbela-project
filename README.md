# DESHBELA News Portal

**Internship Batch 3, Group 2**

DESHBELA is an online news portal for Real Capita Group. It has four parts:

- a public website for readers,
- a reader account,
- a reporter desk,
- an admin panel (CMS) for editors and administrators.

This project is our practicum (internship) work for the BCSE degree. The features come from the Software
Requirements Specification (SRS), *DESHBELA News Portal Requirements Engineering Document*. Section numbers such
as 4.1 below refer to that document.

- Source code: https://github.com/EasinTanvir/deshbela-project
- Project document (PDF): [docs/deshbela-project-overview.pdf](docs/deshbela-project-overview.pdf)

## Tech stack

| Part | Tool |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions, Cache Components) |
| UI | React 19, JavaScript (no TypeScript) |
| Styling | Tailwind CSS 4 |
| Database | PostgreSQL on Neon (serverless) |
| ORM | Drizzle ORM, migrations with Drizzle Kit |
| Login | Auth.js (next-auth v5), email and password, JWT sessions |
| Photo storage | EdgeStore |
| AI | Groq models through LangChain |
| Payments | SSLCommerz (reporter subscriptions) |
| Email | Nodemailer (SMTP) |
| PDF and images | pdf-lib for invoices, sharp for share images |
| Video | hls.js for live `.m3u8` streams |
| Forms and UI helpers | react-hook-form, react-dropzone, Axios, react-hot-toast, lucide-react icons |
| Code quality | ESLint (eslint-config-next) |

## Run the project locally

### 1. What you need

- Node.js 20.9 or newer, and npm
- Git
- A free Neon account (https://neon.tech) for the database
- A free EdgeStore account (https://edgestore.dev) for photo uploads
- A Groq API key (AI features) and an SSLCommerz store (payments)

### 2. Get the code

```bash
git clone https://github.com/EasinTanvir/deshbela-project.git
cd deshbela-project
npm install
```

### 3. Make the `.env` file

```bash
cp .env.example .env
```

Then fill in the values:

1. `DATABASE_URL`: in Neon, create a project and copy its connection string.
2. `AUTH_SECRET`: any long random string. One way to make it:
   `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
3. `SITE_URL`: the public address of the site.
4. `EDGE_STORE_ACCESS_KEY` and `EDGE_STORE_SECRET_KEY`: from your EdgeStore project.
5. `GROQ_API_KEY`: from your Groq account.
6. `STORE_ID` and `STORE_PASSWD`: from your SSLCommerz store.
7. Optional: SMTP keys and `ADMIN_EMAIL`, `ADMIN_PASSWORD`.

| Key | Needed for |
|---|---|
| `DATABASE_URL` | Neon connection string (required) |
| `AUTH_SECRET` | Signs the login session (required) |
| `SITE_URL` | Public address of the site, for share links, preview images and payment callbacks (required) |
| `EDGE_STORE_ACCESS_KEY`, `EDGE_STORE_SECRET_KEY` | Photo uploads (required) |
| `GROQ_API_KEY`, `GROQ_MODEL` | AI story summary, chat assistants and the AI writing helper (required) |
| `STORE_ID`, `STORE_PASSWD` | SSLCommerz store for reporter subscriptions (required) |
| `SSLCOMMERZ_MODE` | Leave empty for the sandbox, `live` for real payments |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Emails to reporters from the earnings page (optional) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First administrator made by the seed (optional) |
| `AUTH_TRUST_HOST` | Set to `true`. Needed for `npm start`, or login fails with `UntrustedHost` (required) |

Never commit `.env`. Only `.env.example` goes to GitHub.

### 4. Make the tables and load the base data

Skip this step if `DATABASE_URL` points to the existing project database. It already has the tables and the data.

```bash
npm run db:migrate
npm run db:seed
```

`db:migrate` creates the tables from the files in `drizzle/`. `db:seed` clears every table and loads the base
data: roles, categories, ad places, static pages, site settings and one administrator. Do not run it on a site
with real content.

The seed creates one administrator: `admin@deshbela.com` with password `Admin@12345`, unless `ADMIN_EMAIL` and
`ADMIN_PASSWORD` are set. Change the password after the first login.

### 5. Start the site

```bash
npm run dev
```

Open http://localhost:3000. Log in with the administrator account to open the admin panel at `/admin`.

For a production build:

```bash
npm run build
npm run start
```

### Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build (must pass) |
| `npm run start` | Runs the production build |
| `npm run lint` | ESLint (must show no errors) |
| `npm run db:generate` | Makes a migration from changes in `src/db/schema/` |
| `npm run db:migrate` | Applies the migrations in `drizzle/` |
| `npm run db:seed` | Clears the tables and loads the base data |

## Users

| User | What they can do |
|---|---|
| Visitor | Reads news, searches, shares, watches videos, uses the Bangla converter and the news chat assistant. |
| Reader | Everything a visitor can do. Also comments, reacts, saves stories and gets AI story summaries. Can apply to become a reporter. |
| Reporter | Writes stories and sends them for review. Sees own dashboard, performance and earnings. Regular reporters earn nothing; monetized reporters earn from views. Can buy a reporter subscription. |
| Editor | Reviews, approves, schedules and publishes stories. Breaking news, comments, tags, media, applications, earnings, podcasts, live, ad scripts and subscriptions. |
| Administrator | Everything an editor can do, plus categories, users and roles, reporters, banner ads, messages, website pages, SEO and site settings. |

The admin menu only shows the pages the user's role may open, and every page and action checks the role again on
the server.

## Folder structure

```
src/
  app/                        routes; each page.js only imports its page component
    (admin)/admin/            route groups: the folder in brackets is not part of the URL
    (reporter)/reporter/      (admin), (reporter), (account), (login), (videos), (gallery)
    api/                      article views, Auth.js, EdgeStore, subscription payment callbacks and invoice PDFs
    opengraph-image.js        share images (also under news, videos and gallery)
  assets/fonts/               font files for share images and invoices
  components/
    pages/<page>/             one folder per page: the page component and its sections
    pages/admin/              admin panel pages
    pages/adminSubscriptions/ subscriber, payment and discount pages of the admin panel
    pages/reporter/           reporter desk pages
    pages/reporterSubscription/ reporter subscription and billing pages
    pages/subscriptionPlans/  public reporter subscription page
    subscription/             plan cards, discount banner, subscriber badge, invoice sheet
    aiWriter/                 "Write with AI" button and its window
    chatbot/                  public, admin and reporter chat assistants
    dashboard/                shared frame, menu and cards of the three panels
    common/                   parts used on many pages (NewsCard, SectionTitle, FormField, ActionButton ...)
    layout/                   Header, Footer, MobileMenu, NewsletterForm
    upload/                   EdgeStore dropzone and progress bar
  actions/                    server actions: user/, reporter/, admin/, common/
  db/schema/                  Drizzle tables
  lib/                        data functions (the only code that runs queries) and helpers
    subscription/             plans, prices, discounts, SSLCommerz client, ranking, invoice PDF
    ai/                       Groq model, story summary, AI writing helper
    chatbot/, adminChatbot/, reporterChatbot/   prompts and tools of the chat assistants
    banglaConverter/          Bijoy and Unicode converter
    share/                    share image layouts
  styles/                     globals.css, theme.css and one CSS file per page that has its own colours
drizzle/                      migrations
scripts/                      seed script and seed data
```

Tailwind classes are written directly in each component. Colours are named variables in `theme.css` or
`styles/pages/<page>.css`; no colour is hard-coded. The site uses a light theme only. Server actions never redirect.
They return `{ status, message, errors, redirectTo }` and the form shows a toast.

## Pages

### Public website

| Route | Page | SRS |
|---|---|---|
| `/` | Home: news ticker, Top Stories, breaking news slider, Trending, Featured, news by section, Video, Popular, Latest | 4.1, 4.3 |
| `/news/[slug]` | Story: reporters, share links, save, reactions, comments, AI summary, related news, schema markup | 4.3, 4.8, 4.9, 4.12 |
| `/category/[slug]` | Section page with sub-sections and Most Read | 4.3 |
| `/tag/[slug]` | Stories with one tag | 4.2 |
| `/search` | Keyword search with section, reporter and date filters | 4.4 |
| `/author/[slug]` | Reporter page with bio and stories | 4.4 |
| `/videos`, `/videos/[slug]` | Video news and video player | 4.7 |
| `/live` | Live stream | 4.7 |
| `/gallery`, `/gallery/[slug]` | Photo galleries and photo viewer | 4.7 |
| `/podcasts` | Podcast episodes with a player | 4.7 |
| `/become-a-reporter` | Reporter application form and its status | 4.5 |
| `/reporter-subscription` | Reporter subscription plans, features and questions | 4.5, 4.6 |
| `/bangla-converter` | Bijoy to Unicode and back | 4.12 |
| `/about`, `/contact`, `/privacy-policy`, `/terms`, `/editorial-policy`, `/advertise`, `/career` | Information pages; contact and advertise have forms with a spam trap | 4.13, 4.10 |
| `/register`, `/login` | Sign up and log in | 4.8 |
| (any wrong URL) | Not found (404) | - |

### Reader account

| Route | Page |
|---|---|
| `/account` | Profile and password |
| `/account/bookmarks` | Saved stories |

### Reporter desk

| Route | Page |
|---|---|
| `/reporter` | Dashboard: subscription card, earnings, stories by status, stories sent back, recent stories |
| `/reporter/articles`, `/reporter/articles/new`, `/reporter/articles/[id]` | My stories, write a story, edit a draft or a story sent back |
| `/reporter/media` | My photos |
| `/reporter/profile` | Job title, bio and photo |
| `/reporter/performance` | Views, approval rate, top stories, views by section |
| `/reporter/earnings` | Earnings and payments received |
| `/reporter/subscription` | Plans, current plan, renew, payment result |
| `/reporter/billing`, `/reporter/billing/[id]` | Payment history and invoices (print or PDF) |

### Admin panel

| Route | Page | Role |
|---|---|---|
| `/admin` | Dashboard | Editor, Admin |
| `/admin/articles`, `/admin/articles/new`, `/admin/articles/[id]` | All stories, write and edit (draft, publish now or schedule) | Editor, Admin |
| `/admin/reviews`, `/admin/reviews/[id]` | Review queue, approve or send back with a note | Editor, Admin |
| `/admin/breaking-news` | Order of breaking news | Editor, Admin |
| `/admin/comments` | Approve, hide or delete comments | Editor, Admin |
| `/admin/categories` | Sections and sub-sections | Admin |
| `/admin/tags` | Tags | Editor, Admin |
| `/admin/media` | Media library | Editor, Admin |
| `/admin/users` | Users, roles, block, add a user | Admin |
| `/admin/applications` | Reporter applications | Editor, Admin |
| `/admin/reporters` | Reporter profiles and pay rate; subscribers waiting for monetization come first | Admin |
| `/admin/earnings`, `/admin/earnings/[id]` | Monetized reporters, earned, paid and due | Editor, Admin |
| `/admin/payments`, `/admin/payments/[id]` | Pay reporters | Editor, Admin |
| `/admin/subscriptions`, `/admin/subscriptions/[id]` | Turn subscriptions on or off, prices, stats, search subscribers | Editor, Admin |
| `/admin/subscription-payments`, `/admin/subscription-payments/[id]` | Subscription payments and invoices | Editor, Admin |
| `/admin/subscription-discounts` | Flat and percentage discounts | Editor, Admin |
| `/admin/podcasts` | Podcast episodes by link | Editor, Admin |
| `/admin/live` | Live streams by link (YouTube, Facebook, Vimeo, `.m3u8`) | Editor, Admin |
| `/admin/ads` | Banner and AdSense ads | Admin |
| `/admin/ad-scripts` | Ad scripts and the pages they show on | Editor, Admin |
| `/admin/messages` | Contact messages and advertiser inquiries | Admin |
| `/admin/pages` | About, Contact, Privacy and the other pages | Admin |
| `/admin/seo` | Site title, meta description, share image, Google News | Admin |
| `/admin/settings` | Site name, logo, site icon (favicon), copyright text, footer note, social links, AdSense and Analytics IDs | Admin |

## Features

### Stories and reviews
- Reporters save a draft or send a story for review. Editors approve it (publish now or schedule) or send it back
  with a note. Scheduled stories are published when their time comes.
- Every story needs a cover photo. Photos are stored in EdgeStore; the database keeps only the link. Deleting a
  photo, a story or an ad also deletes the file.

### Reporters and earnings
- Readers apply on `/become-a-reporter`. Editors approve or reject on `/admin/applications`. Approving makes the
  reader a reporter and creates the profile.
- A reporter is monetized when the admin sets a pay rate (taka per views), otherwise a regular reporter. Editors
  record payments and can email a reporter from the earnings page.

### Reporter subscription
- Monthly 350 taka, or yearly 320 taka a month (3,840 taka a year). Regular reporting stays free.
- Subscribers get:
  - the AI writing helper,
  - a personal desk assistant,
  - their stories from the last 7 days first on the home page and section pages,
  - first place in the monetization list on `/admin/reporters`,
  - a Subscriber badge on the desk and in the admin lists.
- Payment goes through SSLCommerz. The gateway result is checked with the SSLCommerz validation API before the plan
  starts. Every paid payment gets an invoice that can be printed or downloaded as a PDF.
- A plan cannot be cancelled in the middle of its month or year. It does not renew by itself: in the last 7 days a
  Renew now button appears, and the new cycle starts when the old one ends.
- Editors and admins can turn new subscriptions off for a while. Reporters then see that subscriptions are paused;
  reporters who already have a plan keep it.
- Discounts are flat (taka) or percentage, for one plan or both, with a start and end date. The best running
  discount is shown on the plan cards.

### AI features (Groq)
- Story summary for logged-in readers on every story (5 a minute, cached).
- "Ask Deshbela" news assistant on the public site.
- Admin assistant for editors and admins, with quick buttons for site numbers, including reporter subscribers.
- Reporter desk assistant for subscribers: their stories, editor notes, views, earnings and plan, and headline help.
- "Write with AI" next to Description, Summary and Search title in the article forms. It needs a headline, and
  the summary also needs the description first (the form checks this order too). The helper opens with the
  current text of the field, writes nothing until Generate is clicked, takes optional instructions, and lets the
  writer edit the result before inserting it. Missing facts become
  placeholders in square brackets, and a quote that is not in the writer's own text is replaced with a placeholder.
  Editors and admins always have it; reporters need a subscription.

### Sharing and search engines
- Each story, video and gallery has its own share image drawn in the newspaper style; the home page has a front
  page image. Open Graph and Twitter tags use `SITE_URL`.
- Stories have NewsArticle schema markup. Meta titles and descriptions can be edited.

### Language
- The site is written in English. The বাংলা button translates the page in every browser, on phones too, and the
  choice is remembered.
  - When Chrome's built-in Translator is ready on the device, it is used, so nothing leaves the reader's computer.
  - Otherwise the text is sent to `/api/translate`. It uses Google Translate, with Groq as a backup, and keeps
    every answer in the `translations` table so the same text is never translated twice.
- `/bangla-converter` converts Bijoy text to Unicode and back.

### Ads
- Banner image ads and Google AdSense ads with places and dates (admin).
- Ad scripts with a choice of pages (editors and admins).

## Not built yet

These SRS pages are still open: `/admin/videos`, `/admin/galleries`, `/admin/reporters/[id]`, `/admin/ads/[id]`,
`/admin/sponsored`, `/admin/newsletter`, `/admin/notifications`, `/admin/reports`,
`/news-sitemap.xml` and the web app manifest. Readers do not pay: the only subscription is the reporter
subscription through SSLCommerz.
