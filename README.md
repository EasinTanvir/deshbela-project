# DESHBELA News Portal

DESHBELA is an online news portal for Real Capita Group. It has three parts:

- a public website for readers,
- an admin panel (CMS) for editors and administrators,
- a dashboard for reporters.

This project is my practicum (internship) work for the BCSE degree. All features come from the
Software Requirements Specification (SRS), *DESHBELA News Portal Requirements Engineering Document*.
No feature is added that the SRS does not ask for. Section numbers such as 4.1 below refer to that document.

## Tech stack

- Next.js 16 (App Router) with React 19
- Tailwind CSS 4
- Neon PostgreSQL with Drizzle ORM
- Auth.js (next-auth v5) credentials login with JWT sessions
- Axios for HTTP calls and react-hot-toast for messages

## Getting started

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Put `DATABASE_URL` (the Neon connection string) and `AUTH_SECRET` in `.env` (optional keys are listed, commented, in `.env.example`).
`db:migrate` creates the tables and `db:seed` clears them and loads only the base data: roles, categories, membership plans, ad places, static pages, site settings and one administrator.

Open http://localhost:3000 in the browser.

## Folder structure

```
src/
  app/                       routes (each page.js only imports its page component; dynamic routes also list their slugs and metadata)
    (admin)/admin/           route groups: the folder in brackets is not part of the URL. Sections with several pages
    (reporter)/reporter/     sit in their own group: (admin), (reporter), (account), (login), (membership), (videos), (gallery)
    (admin)/admin/layout.js  admin layout: title, breadcrumb and side menu shared by every admin page
  assets/fonts/              Bangla font files for the share cards
  app/api/edgestore/         EdgeStore upload route (checks the logged-in user before an upload)
  components/
    upload/                  EdgeStore upload parts: UploaderProvider, SingleImageDropzone, ProgressBar
    pages/home/              Home.jsx and every section of the home page
    pages/article/           Article.jsx and the parts of the news details page
    pages/category/          Category.jsx and the parts of the category page
    pages/tag/               Tag.jsx and the parts of the tag page
    pages/search/            Search.jsx, the search form and the result list
    pages/author/            Author.jsx and the parts of the reporter page
    pages/notFound/          NotFound.jsx, the 404 page
    pages/about/             About.jsx and the newsroom list
    pages/contact/           Contact.jsx and the contact form
    pages/privacy/, terms/, editorialPolicy/, career/, advertise/   info pages built on common/InfoPageLayout
    pages/videos/            Videos.jsx and the lead video
    pages/videoDetails/      VideoDetails.jsx, the player and the title bar
    pages/live/              Live.jsx, the live box, schedule and past streams
    pages/gallery/           Gallery.jsx, the list of photo galleries
    pages/galleryDetails/    GalleryDetails.jsx and the photo viewer
    pages/membership/        Membership.jsx, plan cards, benefits and questions
    pages/membershipResult/  MembershipResult.jsx and the payment result message
    pages/podcasts/          Podcasts.jsx, the episode player and the episode list
    pages/register/, login/, loginVerify/   sign-up, login and two-factor code pages, built on common/AuthCard
    pages/account/           the five reader account pages, AccountShell (side menu) and their sections
    pages/reporter/          the seven reporter desk pages, ReporterShell (side menu), the article form and their sections
    pages/admin/             the eighteen admin pages, AdminShell (menu by role), the staff article form and their sections
    common/                  reusable parts: NewsCard, SectionTitle, CategoryBadge, AdSlot, Breadcrumb, RankedNewsList, TagList, PageBody, ContactDetails ...
    layout/                  Header, NavLinks, Footer, MobileMenu, NewsletterForm
  actions/                   server actions, one file per form (contact, advertise, register, login, verify, logout, profile, password, bookmark, notification, feed, article, media, reporterProfile, adminArticle, review, breakingNews, category, tag, libraryMedia, user, reporterAdmin, ad, message, page, seo, settings)
  db/                        Drizzle schema and database client
  lib/                       data functions (homeData.js, articleData.js, categoryData.js, tagData.js, searchData.js, authorData.js, notFoundData.js, pageData.js, siteData.js, advertiseData.js, videoData.js, liveData.js, galleryData.js, membershipData.js, podcastData.js, accountData.js, reporterData.js, adminArticleData.js, reviewData.js, breakingNewsData.js, taxonomyData.js, mediaLibraryData.js, userAdminData.js, reporterAdminData.js, adData.js, messageData.js, pageAdminData.js, siteSettingsData.js, adminDashboardData.js) and helpers
  styles/
    globals.css              main stylesheet
    theme.css                shared colours and fonts
    pages/home.css           home page colours and ticker animation
    pages/article.css        news details colours (sponsored label, members-only box)
    pages/live.css           live label colour and blinking animation
```

Tailwind classes are written directly in each component. Colours are not hard-coded: each one is a named
variable in `theme.css` (shared) or `styles/pages/<page>.css` (one page). For example
`--color-home-breaking` gives the class `text-home-breaking`.

Fonts: Source Serif 4 for headlines and Source Sans 3 for body text. The site uses a light theme only.
The full set of conventions is in `CLAUDE.md`.

## Pages built so far

| Route | Page | Sections |
|---|---|---|
| `/` | Home (SRS 4.1) | Live news ticker, Top Stories, breaking news slider, Trending, banner ad, Featured, news by category, Video, Popular, Latest Updates |
| `/news/[slug]` | News details (SRS 4.3, 4.6, 4.8, 4.9) | Breadcrumb, headline, authors, sponsored label, members-only notice, share links, save button, photo with caption, body, tags, reactions, comments, related news, Latest and Most Read sidebar, ads, NewsArticle schema markup |
| `/category/[slug]` | Category (SRS 4.3) | Breadcrumb, sub-category links, lead story, more news list, Most Read in the category, ad |
| `/tag/[slug]` | Tag (SRS 4.2) | Breadcrumb, topic name and story count, lead story, list of the other stories, Other Topics, Most Read, ad |
| `/search` | Search (SRS 4.4) | Keyword box, category, author and date filters, result count and list, Popular Topics, ad |
| `/author/[slug]` | Author (SRS 4.4) | Breadcrumb, reporter name, designation and bio, story count, list of their news, Other Reporters, ad |
| (any wrong URL) | Not found (404) | Message, search box, links to the front page and sections, Latest News |
| `/about` | About Us (SRS 4.13) | Page text, Our Newsroom (links to every reporter), About DESHBELA links, office details |
| `/contact` | Contact Us (SRS 4.13, 4.10) | Page text, contact form checked on the server with a hidden spam trap field, office details, About DESHBELA links |

| `/privacy-policy` | Privacy Policy (SRS 4.13) | Page text with last updated date, About DESHBELA links, office details |
| `/terms` | Terms and Conditions (SRS 4.13) | Page text with last updated date, About DESHBELA links, office details |
| `/editorial-policy` | Editorial Policy (SRS 4.13) | Page text with last updated date, About DESHBELA links, office details |
| `/advertise` | Advertise With Us (SRS 4.13, 4.10) | Page text, table of ad options, advertiser inquiry form (name, email, phone, message) with a hidden spam trap field |
| `/career` | Career (SRS 4.13) | Page text, how to apply with a careers email link |
| `/videos` | Video News (SRS 4.7) | Lead video, Up Next list, ad, More Videos grid |
| `/videos/[slug]` | Video details (SRS 4.7) | YouTube player (or the thumbnail until the video is uploaded), category, title, date, length, share links, Latest Videos, ad, More Videos |
| `/live` | Live (SRS 4.7) | Live stream box with a blinking LIVE label, Coming Up schedule, ad, Past Live Streams |
| `/gallery` | Photo Gallery (SRS 4.7) | Lead gallery, second gallery, ad, More Galleries |
| `/gallery/[slug]` | Gallery details (SRS 4.7) | Title, date, photo count, share links, photo viewer (previous and next buttons, arrow keys, thumbnails, caption and photographer), ad, More Galleries |
| `/membership` | Membership (SRS 4.6) | Three plans with price and price per month, best value plan, What members get, Common questions |
| `/membership/result` | Membership result (SRS 4.6) | Payment result from `?status=success\|failed\|cancelled&plan=<id>`, plan summary, next step link |
| `/podcasts` | Podcasts (SRS 4.7) | Episode player, All Episodes list with Listen buttons, About the show, ad |

| `/register` | Register (SRS 4.8, 4.10) | Name, email, password, confirm password, accept terms, hidden spam trap field. Checks that the email is not used yet. The password is hashed with scrypt |
| `/login` | Log in (SRS 4.8) | Email and password checked against the stored hash. Readers are logged in; staff go on to the code page |
| `/login/verify` | Two-factor code (SRS 4.10) | 6-digit code sent to staff by email, valid for 10 minutes, kept in a signed cookie |

| `/account` | My profile (SRS 4.8) | Name, role and member-since date, edit name and email, change password (checks the current one) |
| `/account/bookmarks` | Saved news (SRS 4.3) | Saved stories with the date saved and a Remove button |
| `/account/feed` | My news feed (SRS 4.8, 4.12) | Pick favourite sections (`CategoryPreference`), news from those sections |
| `/account/notifications` | Notifications (SRS 4.8) | Morning newsletter on or off (`NewsletterSubscriber`), breaking news alerts in this browser |
| `/account/membership` | My membership (SRS 4.6) | Current plan with start and end date, or a link to the plans, and the payment history |

| `/reporter` | Reporter dashboard (SRS 4.5) | Count of own articles by status, rejected articles with the editor's note, recent articles |
| `/reporter/articles` | My articles (SRS 4.5) | Own articles with status, filter by status (`?status=draft`), message after saving |
| `/reporter/articles/new` | Write an article (SRS 4.2, 4.5) | Headline, web address (slug), section, summary, story, photo from My media, tags, search title. Save as draft or send for review |
| `/reporter/articles/[id]` | My article (SRS 4.2, 4.5) | Editor feedback (`EditorialReview`). Drafts and rejected articles can be changed and sent again; drafts can be deleted. Other articles are read only |
| `/reporter/media` | My media (SRS 4.2) | Upload a JPG, PNG or WebP photo (up to 2 MB) with a description, list of own photos, delete photos that are not used |
| `/reporter/profile` | My profile (SRS 4.5) | Job title, bio and photo shown on the public reporter page |
| `/reporter/performance` | Performance (SRS 4.5) | Published stories, total and average views, approval rate, stories by views, views by section |

| `/admin` | Admin dashboard (SRS 4.2) | Article count by status, articles waiting for review, latest comments, latest messages (administrator only) |
| `/admin/articles` | Articles (SRS 4.2) | All articles with status tabs and section and author filters, message after saving |
| `/admin/articles/new` | New article (SRS 4.2, 4.3, 4.9) | Headline, web address, section, authors, summary (meta description), story, photo from the media library, tags, meta title, featured, breaking, save as draft / publish now / schedule |
| `/admin/articles/[id]` | Edit article (SRS 4.2) | Same form for drafts, scheduled and published articles, delete with a confirm step. Articles in review link to the review page |
| `/admin/reviews` | Review queue (SRS 4.2, 4.5) | Articles in review, the one that has waited longest first |
| `/admin/reviews/[id]` | Review article (SRS 4.2, 4.5) | The full article, earlier feedback, approve (publish now or schedule) or send back with feedback (`EditorialReview`) |
| `/admin/breaking-news` | Breaking news (SRS 4.1, 4.3) | Order of the breaking news in the slider and ticker with Up, Down and Remove, add a published article |
| `/admin/categories` | Categories (SRS 4.2, 4.3) | Add and edit sections and sub-sections, delete only when a section has no articles and no sub-sections. Administrator only |
| `/admin/tags` | Tags (SRS 4.2) | Add, edit and delete tags with the number of articles that use them |
| `/admin/media` | Media library (SRS 4.2) | Photos from every reporter and editor, upload, delete photos that are not used in an article or gallery |
| `/admin/users` | Users and roles (SRS 4.2, 4.10) | All users with role filter, change role, block or unblock. Staff roles turn on the login code. Your own account can not be changed |
| `/admin/reporters` | Reporters (SRS 4.5) | Reporter profiles (job title, bio), create a profile for a user who was given the Reporter role |
| `/admin/ads` | Banner ads (SRS 4.6) | Ads with place, dates and status, add a banner image ad or a Google AdSense ad, pause, run again, remove |
| `/admin/earnings` | Monetized reporters | Earnings of all monetized authors (earned, paid, pending), filters and sorting, one author page to record payments and send an email |
| `/admin/podcasts` | Podcasts | Add, edit and delete episodes by link (YouTube, Facebook, Vimeo, audio or video file) |
| `/admin/live` | Live streams | Paste a YouTube or Facebook link to go live at once, end a stream, no schedule |
| `/admin/messages` | Messages (SRS 4.13) | Advertiser inquiries (mark as replied) and contact messages (delete), with email reply links |
| `/admin/pages` | Website pages (SRS 4.9, 4.13) | Edit the title, text, meta title and meta description of About, Contact, Privacy and the other pages |
| `/admin/seo` | SEO settings (SRS 4.9) | Site title and default meta description (used by every page), social preview image, Google News name and language |
| `/admin/settings` | Site settings (SRS 4.6, 4.7, 4.11) | Site name, tagline, logo, social media links, Google AdSense publisher ID and Google Analytics ID |

Data lives in Neon PostgreSQL. The tables are in `src/db/schema/` (Drizzle) and the migrations are in `drizzle/`.
`src/lib/*Data.js` are the only files that run queries. The base data for the seed script is in `scripts/seed-data/`;
`npm run db:seed` clears every table and loads it again, so do not run it on a site with real content.

Login uses Auth.js (`src/auth.js`) with the credentials provider and a 7 day JWT session. `src/proxy.js` sends
visitors who are not logged in away from `/admin`, `/reporter` and `/account`, and every page and action checks
the role again on the server. Email verification and the staff login code are switched off for now.

Server actions are split by who uses them: `src/actions/user/`, `src/actions/reporter/`, `src/actions/admin/` and
`src/actions/common/` (login, register, contact, newsletter). Actions never redirect. They return
`{ status, message, errors, redirectTo }` and the component shows a toast. Forms keep their loading and error state
in `useState` and call the action directly. HTTP calls use the shared Axios client in `src/lib/http/apiClient.js`
(article views go to `/api/articles/[id]/views`).

The seed creates one administrator: `admin@deshbela.com` with password `Admin@12345`. Change the password after the first login. Create reporters and editors from the register page and change their role in Admin > Users.

Reporters land on `/reporter` after login. Only the Reporter role can open these pages; other users are
sent to `/account`. Uploaded photos are kept as data URLs in the database for now; they will move to file storage later.

Editors and administrators land on `/admin`. Editors see the content pages (dashboard, articles, reviews,
breaking news, comments, tags, media); administrators also see categories, users, reporters, ads, messages, website
pages, SEO and settings. Readers can react, save articles and comment (comments wait for an editor).
Membership uses a sandbox payment: choosing a plan creates the membership and a payment record without a real gateway.

The site is written in English. The বাংলা button in the top bar (`layout/TranslateButton.jsx`, SRS 4.12 automatic
content translation) uses Chrome's built-in Translator API, so the page is translated on the reader's own computer
at no cost. It works in Chrome on a computer; other browsers show a note to use the browser's own Translate option.
The choice is remembered, and the English button brings the original text back.

## Users

| User | What they can do |
|---|---|
| Visitor | Reads news, searches, shares and watches media without an account. |
| Registered Reader | Everything a visitor can do. Also comments, reacts, bookmarks, subscribes and gets a personal feed and notifications. |
| Subscriber / Member | A registered reader with a paid membership. |
| Reporter | Submits articles and sees own dashboard and performance. |
| Editor | Reviews, approves, schedules and publishes articles. Sets breaking news priority. Moderates comments. |
| Administrator | Manages users, roles, categories, ads, memberships, SEO and reports. |

Reporter, Editor and Administrator are staff. Staff log in with two-factor authentication (4.10).

## Frontend pages

Priority follows the SRS: **Must** = first release, **Should** = if time allows, **Could** = optional or later.
When a page covers several requirements, it takes the highest priority among them.

### 1. Public website

| # | Route | Page | What it contains | SRS | Priority |
|---|---|---|---|---|---|
| 1 | `/` | Home | Breaking news slider, live news ticker, Top Stories, Trending News, Featured News, news by category, Video News, Popular Articles, Latest Updates, ad slots | 4.1, 4.3, 4.6 | Must |
| 2 | `/news/[slug]` | Article details | Full article, authors, sponsored label, social share buttons, bookmark, reactions, comments, related news, ad slots, schema markup, AI summary and translation (Could) | 4.3, 4.8, 4.9, 4.12 | Must |
| 3 | `/category/[slug]` | Category | Articles of one category, with its sub-categories | 4.3 | Must |
| 4 | `/tag/[slug]` | Tag | Articles with one tag | 4.2 | Must |
| 5 | `/author/[slug]` | Author | Articles written by one author | 4.4 | Should |
| 6 | `/search` | Search | Keyword search with category, date range and author filters, voice search button (Could) | 4.4 | Must |
| 7 | `/videos` | Video news | List of video news | 4.7 | Should |
| 8 | `/videos/[slug]` | Video details | Video player (YouTube embed) and description | 4.7 | Should |
| 9 | `/live` | Live stream | Current live stream | 4.7 | Should |
| 10 | `/gallery` | Photo gallery | List of photo galleries | 4.7 | Should |
| 11 | `/gallery/[slug]` | Gallery details | Photos of one gallery | 4.7 | Should |
| 12 | `/podcasts` | Podcasts | Podcast episodes with audio player | 4.7 | Could |
| 13 | `/membership` | Membership plans | Plans and prices, buy button that goes to the payment gateway | 4.6 | Should |
| 14 | `/membership/result` | Payment result | Success or failure message after payment | 4.6 | Should |
| 15 | `/about` | About Us | Static page | 4.13 | Must |
| 16 | `/contact` | Contact Us | Contact details and contact form with spam protection | 4.13, 4.10 | Must |
| 17 | `/privacy-policy` | Privacy Policy | Static page | 4.13 | Must |
| 18 | `/terms` | Terms and Conditions | Static page | 4.13 | Must |
| 19 | `/advertise` | Advertise With Us | Ad information and advertiser inquiry form | 4.13 | Should |
| 20 | `/editorial-policy` | Editorial Policy | Static page | 4.13 | Should |
| 21 | `/career` | Career | Static page | 4.13 | Could |
| 22 | (any wrong URL) | Not found (404) | Message and links back to the site | - | Must |

### 2. Login and registration

| # | Route | Page | What it contains | SRS | Priority |
|---|---|---|---|---|---|
| 23 | `/register` | Register | Registration form for readers | 4.8 | Must |
| 24 | `/login` | Log in | Login form for readers and staff | 4.8 | Must |
| 25 | `/login/verify` | Two-factor code | Code sent by email, for staff accounts only | 4.10 | Must |

### 3. Reader account (logged-in readers)

| # | Route | Page | What it contains | SRS | Priority |
|---|---|---|---|---|---|
| 26 | `/account` | My profile | Name, email, password change | 4.8 | Must |
| 27 | `/account/bookmarks` | Bookmarks | Saved articles | 4.3 | Should |
| 28 | `/account/notifications` | Notifications | Newsletter and push notification settings | 4.8 | Should |
| 29 | `/account/membership` | My membership | Current plan, expiry date, payment history | 4.6 | Should |
| 30 | `/account/feed` | My news feed | Personalised feed and favourite categories | 4.8, 4.12 | Could |

### 4. Reporter dashboard (Reporter role)

| # | Route | Page | What it contains | SRS | Priority |
|---|---|---|---|---|---|
| 31 | `/reporter` | Dashboard | Summary of own articles by status | 4.5 | Must |
| 32 | `/reporter/articles` | My articles | Own articles with status (Draft, In review, Rejected, Scheduled, Published) | 4.5 | Must |
| 33 | `/reporter/articles/new` | Submit article | Article form, save as draft or submit for review | 4.5 | Must |
| 34 | `/reporter/articles/[id]` | Edit article | Edit a draft or rejected article, see editor feedback, submit again | 4.2, 4.5 | Must |
| 35 | `/reporter/media` | My media | Upload images and files for own articles | 4.2 | Must |
| 36 | `/reporter/profile` | My profile | Reporter profile (photo, bio) | 4.5 | Must |
| 37 | `/reporter/performance` | Performance | Own published articles, views and approval rate | 4.5 | Should |

### 5. Admin panel / CMS (Editor and Administrator roles)

The menu shows only the pages allowed for the user's role (role-based access control, 4.10).
E = Editor, A = Administrator.

| # | Route | Page | What it contains | Role | SRS | Priority |
|---|---|---|---|---|---|---|
| 38 | `/admin` | Dashboard | Overview of content, reviews waiting, latest comments and messages | E, A | 4.2 | Must |
| 39 | `/admin/articles` | Articles | All articles with filters by status, category and author | E, A | 4.2 | Must |
| 40 | `/admin/articles/new` | New article | Article form: content, authors, category, tags, slug, featured image, meta title and description, featured, breaking, schedule date | E, A | 4.2, 4.3, 4.9 | Must |
| 41 | `/admin/articles/[id]` | Edit article | Same form as above, delete button | E, A | 4.2 | Must |
| 42 | `/admin/reviews` | Review queue | Articles waiting for review | E, A | 4.2, 4.5 | Must |
| 43 | `/admin/reviews/[id]` | Review article | Read the article, approve or reject with feedback, publish now or schedule | E, A | 4.2, 4.5 | Must |
| 44 | `/admin/breaking-news` | Breaking news | Set the order of breaking news in the slider and ticker | E, A | 4.3 | Must |
| 45 | `/admin/categories` | Categories | Create, edit and delete categories and sub-categories | A | 4.2, 4.3 | Must |
| 46 | `/admin/tags` | Tags | Create, edit and delete tags | E, A | 4.2 | Must |
| 47 | `/admin/media` | Media library | Upload, organise and reuse images and files | E, A | 4.2 | Must |
| 48 | `/admin/comments` | Comments | Approve, hide or delete comments, spam list | E, A | 4.8, 4.10 | Should |
| 49 | `/admin/videos` | Video news | Add and edit video news (YouTube links) | E, A | 4.7 | Should |
| 50 | `/admin/live` | Live stream | Set the live stream link and status | E, A | 4.7 | Should |
| 51 | `/admin/galleries` | Photo galleries | Create galleries and add photos | E, A | 4.7 | Should |
| 52 | `/admin/podcasts` | Podcasts | Add and edit podcast episodes | E, A | 4.7 | Could |
| 53 | `/admin/users` | Users and roles | All users, assign roles, block users, manage author accounts | A | 4.2, 4.10 | Must |
| 54 | `/admin/reporters` | Reporters | Create and edit reporter profiles | A | 4.5 | Must |
| 55 | `/admin/reporters/[id]` | Reporter performance | Articles, views and approval rate of one reporter | A | 4.5 | Should |
| 56 | `/admin/ads` | Banner ads | Create, place, schedule and remove banner ads | A | 4.6 | Must |
| 57 | `/admin/ads/[id]` | Ad statistics | Views and clicks of one ad by day | A | 4.6 | Should |
| 58 | `/admin/sponsored` | Sponsored content | Mark articles as sponsored, sponsor name and period | A | 4.6 | Should |
| 59 | `/admin/memberships` | Memberships | Membership plans, members and payments | A | 4.6 | Should |
| 60 | `/admin/newsletter` | Newsletter | Newsletter subscribers | A | 4.8 | Should |
| 61 | `/admin/notifications` | Push notifications | Send a push notification to subscribed readers, sent list | E, A | 4.8 | Should |
| 62 | `/admin/messages` | Messages | Contact messages and advertiser inquiries | A | 4.13 | Must |
| 63 | `/admin/pages` | Website pages | Edit content and meta tags of About, Contact, Privacy and other pages | A | 4.9, 4.13 | Must |
| 64 | `/admin/seo` | SEO settings | Site title, default meta tags, social preview image, Google News settings | A | 4.9 | Must |
| 65 | `/admin/reports` | Reports | Most read news, real-time visitors, user behaviour, revenue, ad analytics (data from Google Analytics and the portal) | A | 4.11, 4.6 | Should |
| 66 | 67 | `/admin/settings` | Site settings | Site name, logo, social media links, Google AdSense and Google Analytics IDs | A | 4.6, 4.7, 4.11 | Must |

### 6. Generated files (no visible page)

| Route | What it is | SRS | Priority |
|---|---|---|---|
| `/sitemap.xml` | XML sitemap, built automatically | 4.9 | Must |
| `/news-sitemap.xml` | Google News sitemap | 4.9 | Should |
| `/robots.txt` | Rules for search engine crawlers | 4.9 | Must |
| `/manifest.webmanifest` | PWA manifest so the site can be installed | 4.12 | Should |

### Shared parts used on many pages

These are components, not separate pages:

- Header with menu, categories and search box; footer with links to the essential pages (4.13).
- Live news ticker and breaking news slider (4.1).
- Social share buttons and Open Graph preview tags (4.3, 4.9).
- Newsletter subscribe form in the footer (4.8).
- Ad slots for banner ads and Google AdSense (4.6).
- Push notification permission prompt (4.8).

### Requirements that need no frontend page

- SSL (HTTPS) and firewall protection (4.10): set up on the server and hosting.
- Scheduled publishing: the system publishes scheduled articles automatically.
- Android and iOS app integration (4.12, Could): served by the backend API.
- Google Analytics tracking (4.11): a script added to every public page.

### Page count

| Area | Pages |
|---|---|
| Public website | 22 |
| Login and registration | 3 |
| Reader account | 5 |
| Reporter dashboard | 7 |
| Admin panel | 30 |
| **Total** | **67** |

## Photos, summaries and forms
- Every photo is stored in EdgeStore (`files.edgestore.dev`); the database keeps only the link. Set
  `EDGE_STORE_ACCESS_KEY` and `EDGE_STORE_SECRET_KEY` in `.env`. `next.config.mjs` allows these links in `next/image`.
  Deleting a photo, an article, an ad or replacing a profile photo also deletes the file.
- Article forms and the media pages use the EdgeStore dropzone: drag and drop (or click) a photo, see a small preview,
  describe it, then press Upload photo to see the progress bar. The photo is uploaded as temporary and the server
  confirms it when it is saved in the media library. Every story needs a cover photo.
- Ads, the logo, the share image and reporter photos are sent with their form and uploaded to EdgeStore by the server.
- Logged-in readers see a "Summary of this story" button on every story. It uses Groq through LangChain
  (`src/lib/ai/`). Set `GROQ_API_KEY` (and optionally `GROQ_MODEL`) in `.env`. The story text is cut to 5000
  letters, the answer to 400 tokens, each reader gets 5 summaries a minute and finished summaries are cached.
- Forms use react-hook-form (`src/lib/forms/useActionForm.js`, rules in `src/lib/forms/rules.js`). They check the
  input while you type. The server actions check it again.

## Becoming a reporter
- Anyone can open `/become-a-reporter`. Logged-out visitors are asked to log in first and come back to the form.
- A reader sends phone, topics, a short bio, an optional writing link and photo. The page then shows the status
  (waiting, or the reason if it was rejected, with a new form to apply again).
- Editors and admins review applications on `/admin/applications`. Approving makes the reader a reporter and creates
  the reporter profile (pay is set later by an admin). Rejecting needs a reason.
- Admins can also add a user with any role from `/admin/users`.
- Paid plans stay on `/membership`.

## Reporter subscription
- Reporters can buy a monthly (350 taka) or yearly (320 taka a month, paid as 3,840 taka) plan on
  `/reporter/subscription`. The public page `/reporter-subscription` shows the plans and is linked from
  `/become-a-reporter`. Regular reporting stays free.
- Subscribers get the AI writing helper (summary, full story and search title, from the headline), a personal desk
  assistant, their new stories first in the news feed and section pages for 7 days, and first place in the
  monetization list on `/admin/reporters`. Editors and admins always have the AI writing helper.
- Payment goes through SSLCommerz. Set `STORE_ID` and `STORE_PASSWD` in `.env` (sandbox by default). Set
  `SSLCOMMERZ_MODE=live` for the live gateway. `SITE_URL` must be the public address so the gateway can call back.
- A plan cannot be cancelled in the middle of a cycle. Auto renew is off by default. SSLCommerz has no recurring
  charge in its standard API, so with auto renew on the reporter gets a renew button in the last 7 days of the cycle.
  The new cycle starts when the old one ends.
- Reporters see their invoices on `/reporter/billing` and can print them or download a PDF.
- Editors and admins manage everything under Subscriptions in the admin menu: `/admin/subscriptions` (turn new
  subscriptions on or off, prices, search subscribers), `/admin/subscription-payments` (all payments and invoices) and
  `/admin/subscription-discounts` (flat or percentage discounts with dates). When subscriptions are off, reporters who
  already have a plan keep it.
- Code: `src/lib/subscription/`, `src/components/subscription/`, `src/components/pages/reporterSubscription/`,
  `src/components/pages/adminSubscriptions/`, `src/components/aiWriter/`, `src/lib/reporterChatbot/`.
