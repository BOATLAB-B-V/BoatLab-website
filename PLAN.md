# BoatLab website: plan and progress

Running log of what is done, what is next, and open questions. Update it at the end of every work session.
Technical details (pages, project layout, how to build) are in `README.md`.

_Last updated: 8 Nov 2026 (new pages live on boatlabservice.nl; home page switch and contact form still open; see "Next session: start here")_

## Where things stand

- Multi-page site is built: Home, Services, Results, Why BoatLab, Facility, Contact, Privacy.
- Every page in English, Dutch and German (language switch on each page).
- Build script `boatlab-site/build.py` makes three versions: `dist/` (normal hosting), `inline/`, `tilda/` (paste into Tilda).
- **Preview link (current version from this repo):** https://claude.ai/artifact/GNe96iomnHhgrWhos7mqSj
  (private; share it from the page's Share menu). Rebuild and republish after every change.
  The older link in `README.md` (DNrMyNRKgsKyXCE7mQN8yH) belongs to another account and can't be updated from here.
- 16 web-ready images in `boatlab-site/img/` (crane, yard, workshop, hall, boat mover, aerial, logo, 2 before/after pairs).
- Not live yet. Hosting plan: Tilda (or any static host).

## Next up: photos

The owner has a large set of new photos. Plan:

1. ~~Get the photos into the session.~~ Done 29 Oct: Dropbox shared folder (69 photos + 1 video, Mar–Oct 2026).
   Originals stay in Dropbox. Photo library page (numbered 01–69 by date):
   https://claude.ai/artifact/CWG1wAXheZ35fa7EK1kBdF
2. ~~Sort them.~~ Done. Before/after pairs found: antifouling 06→12, 07/08→13/14, 30→34, 59/60→61 (confirm same boat);
   polishing 67 and 68 (already combined images). Crane: 36, 33, 41, 32 and more. Owner to confirm the picks.
3. **Prepare them for the web**: resize, compress, consistent names (e.g. `antifouling-before-2.jpg`).
   Large originals stay out of the repo; only web-ready versions go in `boatlab-site/img/`.
4. ~~Use them on the site~~ Done 29 Oct (owner's picks):
   - Results slider: Antifouling 07→14 (bow, same angle), Polishing (the two halves of 67 as a wipe), Osmosis repair 65→61 (wipe). 06→12 and 30→34 removed at the owner's request.
   - Polishing: 67 (one split image, not duplicated) and 05 with drawn Before/After markers and a dashed line.
   - Stories: osmosis repair 63, 65 → 61; antifouling prep 51, 52, 23.
   - Services: photos per service (washing 01, 22, 56; polishing 04, 55, 66; antifouling 23, 51, 14; osmosis 63, 64, 61;
     teak 20, 21; interior 17, 18; refit 35). New service: Teak & decking (incl. U-Dek).
   - Crane section: 36. Facility slider: 27, 36, 28, 35, 03, 32, 62, 37. Finished boats: 33, 39, 15, 49, 41, 40, 16.
   - About: Oleh Shevchuk (11).
   - [ ] Better crane photos and crane video for the home page (owner will shoot them).
   - [ ] Photos still missing for: coating, gelcoat, lamination, painting, inspection, engine, electronics (these show an animated icon for now).

## Services and partners (done 29 Oct, to review)

- Every service has a full description and 4–5 animated, clickable steps, in EN/NL/DE. **Owner: please check the steps match how BoatLab really works.**
- Partners: Focus Motor Yachts / Focus Marine Center as main partner (large block on About); sliding logos of Hempel (official partner),
  Renskib and U-Dek on Home and About; brand badges on each service.
- Logos are from the companies' own websites. Hempel: official file (press kit). Renskib: only a white logo exists online, recoloured to dark.
  U-Dek: small PNG. Focus Motor Yachts: PNG from focus-motoryachts.com. Focus Marine Center: white logo from focus-marine-center.nl, recoloured to dark.
  Both Focus logos sit side by side in the main-partner block (Home and About).
- Note: U-Dek is a brand of Ultralon (New Zealand); the Dutch site u-dek.com is a dealer. The text no longer calls U-Dek Dutch.
- [ ] Get written OK from the people shown in photos (staff faces) and from partners for logo use.

## Home page media and 3D (planned)

- [x] **Videos instead of photos** (done 30 Oct). Drone footage from SharePoint "Boatlab Website Files" (13 clips, 2 photos, 5.4 GB; originals stay in SharePoint).
      Four 9-10 s loops in `boatlab-site/video/` (MP4, 1600 px, 1.5-2.3 MB each, last 0.8 s crossfades into the start so the loop is seamless):
      `hero-yard` (154212 @12.5 s, drone flying in over the quay to the hall with the Focus sign) on the Home hero;
      `crane-sunset` (170322 @13 s, boat in the crane in front of the Focus Marine Center sign at sunset) in the crane section;
      `lift-topdown` (155232 @0.5 s) in the Home facility teaser; `hall-flight` (161656 @0.5 s, through the indoor hall) on the Facility page.
      Each has a poster photo (`img/<name>.jpg`); the video loads only near the viewport, pauses off screen, and is skipped for
      reduced-motion / data-saver visitors. Two drone photos added to the Facility slider (`aerial-yard`, `aerial-hall`).
      Other good footage for later: 153304 (84-100 s, approach over the harbour), 170038 (32-46 s, sunset crane wide), 170132 (60-72 s, boat in crane + sign),
      155720 (54-70 s, crane with hall and sign), phone clip (sunset, 1080p). 170420 is unusable after 96 s (drone landing).
- [ ] **Tilda**: video files must be uploaded to Tilda's file storage and the `video/...mp4` paths swapped, like the images.
- Footage lives in SharePoint. Two ways to pick the best parts: (a) Claude pulls the videos via the Microsoft 365 connector and cuts loops with ffmpeg in the cloud session;
  (b) the owner runs them through OpusClip. Prompt for OpusClip:
  > Find the best B-roll moments for a yacht service company website (BoatLab, Wanssum). No talking, no captions. Short, steady, well-lit shots of 4-8 s
  > for silent looping background video. Priority: 1) the blue 30 t crane lifting/lowering a boat with the "FOCUS Marine Center" sign on the hall in the
  > background; 2) the crane lifting a boat from any angle, boat in the slings, boat lowered into the water; 3) wide shots of the yard, hall, quay, harbour;
  > 4) work: polishing, washing, antifouling, teak, glossy hull close-ups; 5) the remote-controlled boat mover. Keep 16:9 (no vertical crop), skip shaky, dark,
  > blurry footage, faces close to camera and talking. Return timestamps and a one-line description per clip.
  Settings: clip length <15 s, aspect 16:9/original, captions off.
- [ ] **Focus 3D model**: an interactive 3D boat (Focus model from Focus Motor Yachts) on the Services/Home page with animated
      hotspots showing which part of the boat each service covers (hull/antifouling, topsides/polishing, deck/teak, engine, electronics).
      Needs: 3D file from Focus (glTF/GLB preferred), a lightweight viewer (e.g. `<model-viewer>` or Three.js), fallback image for slow devices.
- [ ] Ask partners for vector logos: Renskib (dark-on-white), U-Dek (SVG), Focus Motor Yachts / Focus Marine Center (SVG).

## Design direction (30 Oct)

- **Palette**: white content pages with deep-navy bands (`--navy #0b1726`) for the hero, crane section, facility teaser, CTA card and footer.
  Logo blue stays the accent (`#0b8fd6`, lifted to `#4db3ec` on navy); crane-hook yellow marks the free lift. Body text on navy is `#a7b6c8`.
- **Media**: photos and videos sit in crisp rounded frames (28 px radius). The old edge fades are gone everywhere.
- **Videos**: at most one per screen, only where motion adds something. Now: the yard fly-in in the Home facility teaser, the hall flight on the
  Facility page, and the crane orbit (155720 @57 s, boat in the slings in front of the Focus sign) at the top of the Services page. The Home hero and the crane section are stills (aerial yard photo with anchored callouts; sunset crane with the Focus sign).
- **Watermarks**: the BoatLab ship's wheel (SVG symbol `i-wheel`) sits faintly on the navy bands: hero (top right), crane section (bottom left)
  and the CTA card (right), turning very slowly while on screen. Keep it to these three; more would get busy.
- **Hero callouts** are pinned to real spots in the aerial photo (hall, Focus sign, crane, pontoon, wrapped boats in dry storage), positioned by
  script from image coordinates so they stay put at any crop. On phones the pins become numbered dots and the cards below carry the same numbers; tapping a dot lights its card.
- Video files are 1920 px, CRF 26 (5-6 MB each); quality over size here, and they load lazily anyway.

## Performance (done 29 Oct, keep in mind)

- Looping animations only run while their section is on screen; parallax on masked photos removed; blur effects reduced.
- Every photo has an 800 px copy (`img/NAME-sm.jpg`, generated by `build.py`) used on small screens and thumbnails.
- Hempel logo served as PNG (the official SVG was heavy). Logo strip is a real scroll area: drifts on its own, pauses under the pointer, drag or scroll to move it.
- Rule for new work: no `backdrop-filter` on moving elements, no infinite `box-shadow`/`filter` animations, photos max 1600 px, quality ~75.

## SEO & Ads audit (30 Oct 2026)

Report: https://claude.ai/artifact/9pUW5FMtJe9bpG48tWsxGV. Main findings, in priority order:

1. [x] **Critical: Dutch and German are not indexable.** (done 30 Oct) One URL per page, text swapped by JS; Google indexes English only.
       Fix in `build.py`: write `/nl/`, `/de/`, `/en/` copies with the right `lang`, titles, descriptions and `hreflang`; the language switch links to the sibling URL.
2. [x] **Titles/H1/meta** (done 30 Oct) with service + place keywords per language (home title e.g. "Jachtservice & botenonderhoud Wanssum, Limburg · Gratis hijsen · BoatLab"); descriptions 140–155 ch with a CTA.
3. [x] **Dedicated service pages** (done 30 Oct: antifouling, polishing, osmosis, storage, refit; FAQ + price note; no price figures yet) (3 languages): antifouling, polishing & coating, osmosis, winter storage (new service, top seasonal term), refit. FAQ + price indication + form on each.
4. [~] **Conversion plumbing before ads**: WhatsApp buttons, sticky mobile call bar, consent banner and conversion events are built (30 Oct). Still needed from the owner: a form endpoint (`CONFIG.formEndpoint`) and a Tag Manager id (`CONFIG.gtmId`).
5. [x] `robots.txt` + `sitemap.xml` (done 30 Oct) from `build.py`; JSON-LD: LocalBusiness (not AutoRepair), geo, hours, services, sameAs; OG image → new aerial.
6. [ ] Google Business Profile (category Boat repair shop), 10 reviews in 3 months, citations (HISWA, Jachthavens.nl, VVV Limburg, Focus Marine Center link).
7. [~] Fonts self-hosted and WebP done (30 Oct). Still needed from the owner: email, KvK, BTW.
8. Ads plan: brand campaign now; antifouling Feb–May; winter storage Sep–Nov; NL + DE, 40 km + NRW border; €15–25/day per language to start.
9. Winter & dry storage added as the 15th service with its own page (30 Oct), worded as "on the quay, or indoors when space allows". Owner to confirm the offer and wording.

## Next session: start here (updated 8 Nov 2026)

**LIVE since 8 Nov 2026:** the whole new site is on boatlabservice.nl, **including the home page `/`** (switched 8 Nov at the owner's request),
next to the contractor's quiz pages. The old quiz home is now at **`/antifouling-quiz`** (identical copy; local backup of the old `index.html` was
kept in the session's scratch folder). Ads that pointed to `/` should be pointed to `/antifouling-quiz` if they should keep landing on the quiz.

**How to upload (this PC):** WinSCP saved site **"Boatlab"** (FTP + explicit TLS, host `boatlabservice.nl` port 21, "force IP for passive mode" on;
password saved by the owner, Claude never types it). The FTP root is the web root. Rebuild, then refresh the upload folder and send it:
`cd boatlab-site && python build.py`, copy `dist/` to `upload-ftp/` without `_headers`, `_redirects` (since 8 Nov `index.html` goes up too), then
`"C:\Program Files (x86)\WinSCP\WinSCP.com" /command "option batch abort" "option confirm off" "open Boatlab" "put -transfer=binary upload-ftp\* /" "exit"`
and check with `synchronize remote -preview -criteria=size upload-ftp /`. (`ftp.boatlabservice.nl` from the contractor's message does not exist in DNS.)
Server contents (contractor's, never touch): `antifouling-quiz.html` (former quiz home), `antifolingcng.html`, `shblon-test.html`, `antifoulling/`, `painting/`, `success/`,
`filip/`, `api/` (lead program), `crm/`, `assets/leads.js`, `.htaccess` (HTTPS + clean URLs `/x` → `x.html`), `.user.ini`, `php.ini`, `cgi-bin/`, `.well-known/`.

**Still to do:**
1. ~~Contact form~~ done 8 Nov: posts to the contractor's `/api/leads` (`CONFIG.leadsApi`, only on boatlabservice.nl) like the quiz:
   `source` = `website_en/nl/de`, name, phone, email, all form details in `quizResult`, page_url, utm_*. Leads land in his database, Google Sheet and
   Telegram group (CRM: crm.boatlabservice.nl). Photos can't go through it: visitors with photos are asked to email them. One test lead was sent
   with the owner's OK ("TEST BoatLab website", answered 201). Asset links now carry `?v=<hash>` (build.py) so browsers load new CSS/JS after changes.
2. ~~Main page switch~~ done 8 Nov. **Tell the contractor** the quiz moved to `/antifouling-quiz` (check his ads / links that pointed to `/`).
2b. **Legal pages (8 Nov):** privacy policy rewritten (EN/NL/DE) to match how the site really works: request system + Google Sheet + Telegram
   notifications, Microsoft 365 mail, marketing partner as processor, Focus Marine Center gets name/phone/boat/dates for crane/berth/storage (owner
   confirmed), team only in NL (owner confirmed), photos by email, campaign pages with Meta Pixel, no cookies on our own pages. New **terms of use**
   page `/terms` (website terms only, owner's choice; the work itself is governed by the accepted quote). Footer: "Terms of use" + "Cookie settings"
   (reopens the banner when `gtmId` is set, else links to privacy §8). Banner now loads Tag Manager only after "Accept". robots.txt no longer
   blocks the legal pages (they carry noindex instead).
   **Open:** contractor must load the Meta Pixel on the quiz pages only after consent (policy says "we are adjusting these pages");
   data processing agreements with the hosting provider / marketing partner; Telegram has no EU data agreement (consider limiting what the
   notification contains); have a privacy professional review the texts.
2c. **Microsoft Clarity (8 Nov):** project "Boatlab", ID `zai86m4h1d` in `CONFIG.clarityId` (dashboard: clarity.microsoft.com, owner's Microsoft
   account). Cookie banner now shows on first visit; Clarity loads only after "Accept" (Consent API v2 granted), "Only necessary" loads nothing,
   withdrawing via "Cookie settings" calls `clarity("consent", false)` (cookies erased) and reloads. Contact form wrapper has `data-clarity-mask`.
   `lead_form`, `contact_whatsapp`, `contact_call` are sent as Clarity events. Privacy policy §3/§5/§8 updated (EN/NL/DE). Tested live in Chrome:
   first visit / only necessary / accept / withdraw all behave correctly.
2d. **Google Analytics 4 (8 Nov):** property "BOATLAB Analytics" (account BOATLAB B.V.), measurement ID `G-L3E2SR4KRM` in `CONFIG.ga4Id`, loaded
   directly with gtag.js (no Tag Manager) only after "Accept"; Consent Mode: analytics granted, ad storage stays denied, Google signals and ad
   personalisation off. Events `lead_form`, `contact_whatsapp`, `contact_call` go to GA4 (and Clarity). Withdrawal sets consent denied, deletes
   `_ga*` cookies and reloads. Banner text and privacy policy §5/§8 updated (EN/NL/DE; policy says data kept 14 months). Tested live.
   Owner to do in GA4: Admin → Data retention = 14 months; mark `lead_form` (and `contact_whatsapp`, `contact_call`) as key events once they appear;
   link Search Console (Admin → Product links). First test hits got HTTP 503 from Google (new property); check Realtime report.
2e. **Oleh's feedback round (8 Nov), done:** form privacy checkbox no longer floats (cookie banner CSS class renamed `.consent` → `.cookie-banner`;
   the clash made the form field `position:fixed`); cookie banner is a white card, compact on phones; refit page hero now `hall-motor-yacht.jpg`
   (was the same photo as its gallery) and refit has its own price answer (`priceText` in SP, "depends on the tasks, agreed in advance");
   Results story renamed to "Full underwater coating restoration"; email button next to phone on contact hero, CTA band and service pages.
   **Open from his list:** better primer photo for the antifouling page (current `af-primer.jpg` shows patchy primer; needs a new photo or
   pro retouch); before/after polishing photos of a Focus yacht for the Results slider.
   Facebook added 8 Nov: page "BoatLab | Wanssum", `https://www.facebook.com/p/BoatLab-61587361173898/` (`CONFIG.facebook`), in footer,
   contact section and LocalBusiness `sameAs`.
2f. **Yard slider + "Plan a visit" (8 Nov):** Facility slider showed a wide strip of each photo, upscaled (frame was full width × max 760 px).
   Now every photo is shown whole in its own shape (4:3, the two Focus photos 3:4 via `.bleed.tall`), equal height, max 960×720 so never
   upscaled; duplicate `aerial-hall` slide removed. New **"Plan a visit"** (`contact.html#visit`): button next to "Get an offer" in the header on
   screens ≥1440 px (header width raised to 1380 px there), link in the phone menu, buttons in the Focus partner block and the home yard teaser.
   The request form has a switch "Get an offer | Visit the yard"; visit mode hides services/length/location/photos, boat optional, date =
   "Preferred visit date", heading "Come and see the yard". Lead text starts "BoatLab visit request"; GA4/Clarity event `visit_request`
   (owner: mark it as key event in GA4 too).
2g. **Google reviews (8 Nov):** reviews section now sits right after "Why BoatLab" on Home and on About. Shows a Google rating pill
   (`CONFIG.googleRating` 4.9 / `googleCount` 12, update by hand when it changes) with "Read all reviews" / "Leave a review" buttons.
   Drifting review cards (Google mark on each) from `REVIEWS` in site.js: 11 reviews added 8 Nov from the owner's screenshots, word for word
   in the original language, emojis left out, names as first name + initial; page language shown first; long texts clamped to 8 lines.
   Hanne S. (4 stars) left out: only Google's Russian translation was in the screenshot; add when the original German text is available.
   Phones (≤820 px): no drifting band; one swipeable row (scroll-snap, next card peeks in, position dots, tap a card for the full text),
   compact cards with the name at the bottom. Switches automatically when the window crosses that width.
2h. **Leads to Google Sheet + email (30 Nov, owner's request):** the contact form no longer posts to the contractor's `/api/leads`.
   New `CONFIG.sheetEndpoint` = Google Apps Script web app in the owner's Google account, project "BoatLab — заявки с сайта",
   bound to the Google Sheet "BoatLab — заявки с сайта" (sheet "Заявки"); deployed as web app (execute as me, access: anyone). Each request = one row
   + an email to info@boatlabservice.nl (reply-to = customer). Photos are resized in the browser (max 1600 px JPEG), saved in the Drive folder
   "BoatLab — фото заявок", linked in the row and attached to the email. Script source: `tools/apps-script-leads.gs` (after editing it, use
   Deploy → Manage deployments → edit → New version so the /exec URL stays the same). Tested 30 Nov (one TEST row, can be deleted).
   Privacy policy (EN/NL/DE) updated: website form -> Google Sheet + email + Drive; campaign pages still use the request system.
   **Open:** upload the 40 changed files (all *.html + assets/site.js) via WinSCP, then send one test request through the live form.
3. Contractor should change the FTP password (it was pasted into a chat on 8 Nov).
4. Google Search Console: verification file `google616d1ee719025615.html` uploaded to the web root on 8 Nov (**never delete it**);
   **done 8 Nov:** owner verified (URL-prefix property `https://boatlabservice.nl/`), submitted `sitemap.xml` (one sitemap covers all 33 pages),
   requested indexing for `/`, `/nl/`, `/de/`. Google still showed the old quiz title for `/`; should update within days.
   For search results: `WebSite` data with site name "BoatLab" on the root home page, and a 96×96 favicon (`img/favicon-96.png`, Google wants
   multiples of 48 px). Sitelinks (the page "tree" under the result) are chosen by Google; expect them weeks after the pages are indexed. Business Profile; Tilda copy can stay as backup or be unpublished.

**Owner's decision:** once the new site is live on that server, the main page `/` switches from the antifouling quiz to our home page.

**Original steps (31 Oct; 1-5 done 8 Nov):**
1. Owner logs in to the server's control panel in Chrome (or the contractor sets up FTP/SSH for this computer). Claude never types passwords.
2. Look first (read-only): web root, where the quiz pages and `/api/leads` live, existing `assets/` (keep `leads.js`).
3. `cd boatlab-site && python build.py` (on this PC: `python`, not `python3`; git = GitHub Desktop's git, see session log).
4. Upload `dist/` **without** `index.html`, `_headers`, `_redirects` (Cloudflare-only files). Adds: 11 `*.html` pages, `robots.txt`, `sitemap.xml`,
   `nl/`, `de/`, `img/`, `video/`, `fonts/`, `assets/site.css`, `assets/site.js` (~43 MB). Checked 31 Oct: none of these addresses exist on the server yet.
5. Check the pages on boatlabservice.nl (`/services.html`, `/nl/`, `/de/`, photos, video, phone width, contact form).
6. Contact form: connect it to where `/api/leads` sends leads (ask contractor), via `CONFIG.formEndpoint` in `site.js`, or post to `/api/leads` like the quiz.
7. Main page switch (owner says go): first copy the current quiz home to a new address (e.g. `/antifouling-quiz/`) so ads keep a working page,
   tell the contractor, then upload our `index.html` as `/`. Consider an `.htaccess` for clean URLs (`/services` → `services.html`) and caching.
8. Afterwards: Tilda copy can stay as a backup or be unpublished (owner's choice); Google Search Console + sitemap; Business Profile.

## Tilda status (31 Oct 2026)

- **All 36 pages are published in the Tilda project "Boat Lab"** (id 34999403), each one T123 block + title, description, address, head code;
  privacy pages noindex. Check them on Tilda's test address: https://project34999403.tilda.ws/services (and `/home`, `/nl`, `/de/...`).
- **Important: boatlabservice.nl does not point to Tilda.** DNS sends it to another web server (LiteSpeed, IP 193.111.63.15), which serves the
  current home and the antifouling landing pages itself. So nothing changed for visitors, and `boatlabservice.nl/services` is still a 404.
  **Owner decision needed:** who runs that server (hosting company), and how the new pages get there: (a) point the domain to Tilda
  (check first that every quiz/landing page and its form works when served from Tilda), or (b) keep that server and upload the site there
  (`dist/` from `build.py` is a complete static site; Cloudflare/any static host works too). Until then the Tilda pages are a finished, checkable copy.
- **Who hosts what (looked up 31 Oct, public records only):**
  - Domain boatlabservice.nl: registered 1 Jul 2025 through **Intention B.V.** (Dutch hosting company, intention.nl); DNS also at Intention
    (`intention.ns01-04`). Whoever holds the Intention account can change where the domain points.
  - Website: shared server **eushared26.twinservers.net** (IP 193.111.63.15, LiteSpeed), in a network registered to the Ukrainian VPS company
    **VPS.ua**. This is **not** Intention's server.
  - **Intention account (checked 31 Oct, read-only):** one domain with a **Pro hosting package on s935.whserver.nl (87.239.9.35)**, control panel
    DirectAdmin at `https://s935.whserver.nl:2222` ("Inloggen op pakket" in mijn.intention.nl). That package is **empty** (only a 106-byte placeholder).
    The DNS zone at Intention points `@` and `www` to **193.111.63.15** (the other server); the zone was last changed on **29 Oct 2026, 23:10**.
    Other records: MX + DKIM to Microsoft 365, `mail` → 87.239.8.61, two leftover Tilda CNAMEs (`tilda.ws` / `tilda485924`).
    So: domain and DNS at Intention, paid hosting at Intention unused, live quiz pages + `/api/leads` on a separate server set up around 29 Oct.
  - The domain's registrant is a private person, not Boatlab BV (owner may want to change the holder to the company).
  - E-mail: Microsoft 365 (MX `boatlabservice-nl.mail.protection.outlook.com`). Any DNS change must keep the MX and TXT records as they are.
  - The live quiz/landing pages are **hand-built pages, not Tilda exports** (Tailwind, images from Tilda's image storage), and they send leads to
    **`/api/leads` on that same server** (a small back end; Google Sheet as fallback, see `/assets/leads.js`). Their source is not in this repo.
- **Go-live options:**
  0. **First find out who runs 193.111.63.15** (whoever changed the DNS on 29 Oct and built the quiz pages + `/api/leads`). Everything below depends on it.
  1. **Recommended: put the new site on that same server, next to the quiz pages.** `dist/` (from `build.py`) is a complete static site; its
     addresses (`/services.html`, `/nl/…`, `/de/…`, `img/`, `assets/`…) don't clash with the quiz pages (`/antifoulling/…`, `/success/…`, `/painting/…`).
     Only `/` (index.html) is shared: the new home replaces the quiz there only when the owner decides. Needs: access to that server and a word with whoever runs the quiz pages and `/api/leads`.
     Alternative: use the (paid, empty) Intention package: upload `dist/` there via DirectAdmin and move the quiz pages + `/api/leads` too,
     then point `@`/`www` back to 87.239.9.35. More work, but everything would sit in one account. `_redirects`/`_headers` are Cloudflare files; LiteSpeed would need an `.htaccess` instead.
  2. Point the domain to Tilda: **not advised**. It would break `/api/leads` and the hand-built quiz pages (Tilda only holds older versions of them).
  3. Keep the Tilda copy as a preview only (current state).
- Addresses differing from `tilda/PAGES.md`'s defaults: **EN home is `/home`** (temporary, `/` stays the old home; you switch the main page yourself),
  **EN antifouling is `/antifouling-service`** (`/antifouling` is taken by an existing Tilda page; set in `TILDA_RENAME` in `build.py`).
- Site settings: site name "BoatLab Yacht Services"; favicon `img/favicon.png` and phone icon `img/apple-touch-icon.png` uploaded; only our 36 pages
  were re-published to pick them up. The 13 old pages were not edited or published (the old home still has its own unpublished changes).
- Still open in Tilda: "Made on Tilda" label shows at the bottom (can be switched off in Site settings on the Business plan; owner's choice);
  Tilda adds its own canonical link next to ours (same address, harmless; `/home` says `/home` until it becomes the main page).
- **When switching the main page** (owner): Site settings → Home page → choose "Yacht & boat service in Wanssum…" (`/home`). The old home keeps `/antifouling`.
- **Re-pasting a changed page**: open it in Tilda, edit the T123 block's content, select all, paste the new `tilda/<page>.html`, Save, Publish.
  Page ids are in the session log below.

## Go-live runbook: tomorrow's session

**Decision (owner, 30 Oct): the site goes live inside Tilda.** The existing Tilda project stays, the quiz pages stay untouched,
and the new pages are added next to them. Claude drives the owner's Chrome to do the clicking, once the session runs on the
owner's computer (see "Connecting Claude to Tilda"). Cloudflare Pages remains the fallback (section at the end).

**How it works technically (already built and tested in a simulated Tilda page)**
- `cd boatlab-site && python3 build.py` writes `tilda/`: one body-only HTML file per page and language (36 pages), plus a
  `.head.html` snippet per page and `tilda/PAGES.md`, a checklist with every page's Tilda address, title and description.
- Each Tilda page = one **T123 "HTML code" block** with the file pasted in, padding 0, nothing else on the page. The paste holds the
  text and layout only (40-70 KB). Photos, videos, fonts, CSS and JS are loaded from a CDN, so they never have to be uploaded to
  Tilda, and a push to GitHub updates them on every page at once. Only text changes need a re-paste of the affected pages.
- Page addresses: EN `/`, `/services`, …; NL `/nl`, `/nl/services`, …; DE `/de`, `/de/services`, …. Links in the pages are already
  written that way. If Tilda refuses a slash in a page address, change `TILDA_HOME`/`TILDA_PREFIX` at the top of `build.py`
  (e.g. `nl-services`) and rebuild; nothing else changes.
- The CDN is jsDelivr reading the GitHub repo (`https://cdn.jsdelivr.net/gh/BOATLAB-B-V/BoatLab-website@main/boatlab-site/`).
  jsDelivr serves **public** repos only, and ours is private. **Decision needed first thing tomorrow**, one of:
  1. Make `BOATLAB-B-V/BoatLab-website` public (GitHub → Settings → Danger zone → Change visibility). The repo holds only the
     website: texts, photos and videos that are public on the site anyway. Simplest; recommended.
  2. Keep the repo private and let Claude publish a second, public repo `BOATLAB-B-V/boatlab-assets` with only `img/`, `video/`,
     `fonts/`, `assets/` (about 42 MB); then `python3 build.py --tilda-assets=https://cdn.jsdelivr.net/gh/BOATLAB-B-V/boatlab-assets@main/`.
  3. Upload all files to Tilda's own file storage (Site settings → Files). Works, but about 230 files by hand with random addresses;
     only if 1 and 2 are both unwanted.
  Note: jsDelivr caches a file for up to 12 hours after a push (fine for photos; a `@<commit>` address instead of `@main` forces a refresh).

**Connecting Claude to Tilda (owner, once, 10 min)**
Claude cannot log in to Tilda, and a cloud session cannot see the owner's Chrome. The session has to run on the owner's computer:
1. Install the **Claude Desktop app** (claude.ai/download) and sign in with the same account.
2. Install GitHub Desktop (or `git`) and clone `BOATLAB-B-V/BoatLab-website` to a folder on the computer.
3. In the Claude Desktop app: Settings → Claude Code → Remote Control → add that folder. Start a Claude Code session on that folder
   from the desktop app (or continue this one: it can then attach to the computer).
4. Open Chrome, log in to Tilda, leave it open. Claude's browser tool connects to the Chrome running on that computer and does the
   clicking while the owner watches; the owner can take over at any moment.
Without this, plan B is: the owner does the pasting with `tilda/PAGES.md` next to them (about 3 minutes per page, 36 pages), Claude on
the phone or laptop answering questions.

**Unattended run (owner away from the computer)**
- Preconditions the owner sets before leaving: repo public on GitHub (or an assets repo), folder pulled, Chrome open and logged in to
  Tilda (no 2FA prompt pending), computer set not to sleep, the session started with permissions set so it does not wait for approval.
- Order of work: inventory → one test page (`/services` EN) checked in the browser (photos, fonts, menu, mobile width) → all other
  pages → site settings (favicon, name) → **main page switch last**, only if the owner said so in the first message.
- Never edit, rename or delete existing quiz/landing pages. If an address clashes with an existing page, change ours in `build.py`,
  rebuild, continue.
- If blocked (Tilda refuses something, login expired, CDN files missing): do not improvise in Tilda; write what happened and what was
  finished into the session log below, push, and stop. Nothing half-done is left on the live site because the main page switch is last.
- End of run: write the session log entry (pages published, addresses, anything skipped), push to GitHub.

**Step 1: inventory (5 min)**
- Tilda → Site settings → Pages: which pages exist, their addresses, which is the current main page, which are used by running ads.
  Check that none of them uses one of our addresses (`services`, `contact`, `nl`, `de`, …). If one does, rename ours in `build.py`.
- Note the Tilda plan (Personal/Business) and whether boatlabservice.nl is connected (Site settings → Domain).

**Step 2: first page as a test (15 min)**
- Create `/services` (EN) from `tilda/services.html` + `tilda/services.head.html`, publish, open it on phone and laptop. Check: fonts,
  photos, video, menu, language switcher (links to `/nl/services`, which does not exist yet: fine), the "Get an offer" button.
- If Tilda's own padding or a Tilda header/footer shows, fix the block/page settings; Claude adjusts CSS if Tilda's styles interfere.

**Step 3: all pages (1-2 h with Claude clicking)**
- Follow `tilda/PAGES.md` row by row: 12 pages × 3 languages. Privacy pages: tick *noindex* in page settings.
- Site settings: favicon (`img/favicon.png`), site name "BoatLab Yacht Services", default language EN.
- Last: make the new EN home the site's **main page** (Site settings → Main page). Rename the old home page's address first
  (e.g. `/old-home`) so nothing is lost. The quiz pages are not touched at any point.

**Step 4: measurement and form (same day if time allows)**
- Tilda statistics: leave on or off (owner's choice); GTM: create a container, Claude puts the id in `CONFIG.gtmId` (the consent
  banner is ours, so Tilda's cookie banner must stay off to avoid two banners).
- Form: Formspree with file uploads (`CONFIG.formEndpoint`) so photos arrive at info@boatlabservice.nl. Alternative: a Tilda form
  block instead of ours (loses the photo upload unless the plan allows file fields).
- Google Search Console: verify the domain, submit the sitemap Tilda generates. Google Business Profile: claim and verify.

**Keeping it up to date afterwards**
- Text or layout change: Claude edits `src/`, rebuilds, pushes, and re-pastes only the changed pages (via Chrome, or the owner pastes).
- Photo/video/CSS/JS change: push to GitHub is enough; the CDN serves the new file to every page (up to 12 h cache).

**Fallback: Cloudflare Pages** (free static hosting that rebuilds from GitHub on every push; the repo is ready for it:
`boatlab-site/requirements.txt`, `_redirects`, `_headers`). Build command
`pip install -r boatlab-site/requirements.txt && cd boatlab-site && python3 build.py`, output `boatlab-site/dist`; the Tilda project
then moves to `go.boatlabservice.nl` and `_redirects` keeps the old quiz addresses working. Zero pasting, but DNS changes needed.

## BoatLab Preview: AI before/after on the customer's own boat (decided 23 Nov 2026)

**What it is.** A page where a customer uploads a photo of their boat, ticks the services (polishing, antifouling with colour choice,
teak, cleaning), enters name and email, and after a short animated wait sees their own boat in the before/after slider as it would
look after the work, with "Get an offer for this" pre-filled. Product name in all three languages: **BoatLab Preview**, tagline
"See your boat after the service, before you book". Address `/preview` (+ `/nl/preview`, `/de/preview`).
Purpose: lead magnet for Instagram, TikTok and ads; the email is asked before the result is shown.

**Two placements, one engine.**
- Own page `/preview` with the full flow; "Preview" replaces "Plan a visit" in the header (planning a visit stays a tab in the offer
  form); on phones a card under the home hero instead.
- Inside *Get an offer*: once a photo is uploaded and polishing/antifouling/teak/cleaning is ticked, a card appears "Want to see the
  result on your boat? Preview it in 30 seconds"; the slider shows above the submit button, the form stays filled. Never mandatory.

**Scope of services shown.** Only work that is visible from outside: polishing/gloss, antifouling (colour), teak, cleaning.
Osmosis, engine, refit and interior are left out (no visible change or too vague).

**How it is built.** The customer never leaves the site. Browser resizes the photo and sends it to a small server function (contractor's
server, or Cloudflare Worker); the function calls the image-editing model with a fixed prompt per service, returns the picture, and
stores the lead with both pictures through the existing `/api/leads` (or a new endpoint). Waiting animation over the hull with messages
("removing oxidation", "applying antifouling"); result in the existing before/after slider; download/share button.

**Guard rails.** Label every result "AI impression based on your photo; the real result depends on the hull, confirmed on inspection".
Captcha (Turnstile) + per-visitor limit against budget abuse. Privacy: consent tick, paragraph in the privacy policy (photos processed by
a third-party AI service), delete uploaded photos after 30 days. Example photos to guide the upload (side view, whole boat, daylight).

**Steps.**
1. [ ] Owner sends ~10 typical customer photos (dirty hulls, dull gelcoat, worn teak).
2. [ ] Claude runs them through 2–3 image-editing models (OpenAI image edit, Google Gemini image editing, Flux Kontext) with the prompts
       we would use; owner judges the results side by side. Decision: build or not. (half a day)
3. [ ] Build: page in 3 languages, server function, lead storage, animation, slider, offer-form card, privacy text. (2–4 days)
4. [ ] Launch: header button, home card, Instagram/TikTok posts and an ad pointing at `/preview`.
Rough running cost: a few cents to ~20 cents per generated image; generation takes 15–60 s.

## Landing page for marketing campaigns

A separate page that people reach from ads and campaigns (Instagram, TikTok, Google, flyers), built to turn a visit into a booking or a call.

- [ ] Decide which campaign(s) it is for first (e.g. spring antifouling, free crane lift, winter storage/maintenance).
- [ ] One clear offer and one action: book / call / WhatsApp. Short, no full menu.
- [ ] Content: headline + offer, best before/after photos, the free 30 t crane lift, 3 reasons to choose BoatLab, reviews, booking form.
- [ ] In English, Dutch and German, same style as the main site.
- [ ] Campaign tracking (UTM links) so we can see which ads bring bookings, while staying GDPR-compliant (cookie consent if tracking is used).
- [ ] Add it to `build.py` as its own page (e.g. `actie.html` / `offer.html`), not in the main menu.

## Still to do before going live

- [ ] **Email address** for bookings and privacy questions (`CONFIG.email` is still the placeholder `info@boatlabservice.nl`).
- [ ] **KvK and BTW (VAT) numbers** in `CONFIG.kvk` / `CONFIG.vat` (required by Dutch law; shown in footer and privacy page).
- [ ] **Booking form delivery**: the form now also takes up to 5 boat photos (fields `photo1..photo5`); the endpoint must accept file uploads (Formspree paid plan, Tilda form with file field, or Make/Zapier webhook). Until then the summary lists the photo names and asks the visitor to attach them to the email.
- [ ] **Hero photo retouch**: owner wants the cluttered yard area (right of the hall, behind the quay) cleaned up or replaced by tidy boats in dry storage. Needs a photo editor with generative fill (Photoshop, Canva, Pixelmator) or a fresh drone shot after a tidy-up; the first option keeps the real scene most honest.
- [ ] **Old booking form delivery**: native Tilda form, or a Formspree URL in `CONFIG.formEndpoint`.
- [ ] **Reviews**: paste real Google reviews into `REVIEWS` in `site.js` (the reviews band stays hidden until then).
- [x] **Fonts (GDPR)**: self-hosted (30 Oct).
- [ ] **Focus Marine Center**: confirm whether customer data is shared; if yes, name them in the privacy policy.
- [ ] **Tilda**: upload photos and swap image paths for Tilda URLs; turn off Tilda tracking; data processing agreements with Tilda and the email provider.
- [ ] Privacy policy checked by a legal/privacy professional.
- [ ] Publish and connect the domain boatlabservice.nl.

## Open questions for the owner

- Which email address should receive bookings?
- KvK and BTW numbers?
- Tilda or another host? Who manages the Tilda account?
- OK to self-host the fonts?
- Is customer data shared with Focus Marine Center?

## Session log

- **29 Oct 2026**: Repo connected to a Claude Code session. Wrote this plan and `CLAUDE.md`. Installed the `find-skills` skill.
  Published a new preview of the current site. Added to the plan: Tilda/Claude publishing route, and a marketing landing page.
- **29 Oct 2026 (later)**: New photos on Results, Services, About, Facility and Home. Detailed service pages with animated steps. Oleh section. Partner logos. Preview updated (version 2).
- **29 Oct 2026 (evening)**: Partner block redesigned (both Focus logos, smaller heading) and added to Home. Logo strip rebuilt (drag/scroll, pauses on hover).
  Performance pass (see above). Installing the `web-perf` and `animation-performance` skills was blocked by the session's permission check; fixes applied by hand.
- **30 Oct 2026**: Drone videos and photos pulled from SharePoint (anonymous share link works with curl). Four background loops on Home and Facility, two aerial photos in the slider.
- **30 Oct 2026 (later)**: Dark-navy redesign, framed media, hero still with callouts, videos reduced to two and re-encoded at higher quality. Services hero photo swapped for the aerial hall shot.
- **30 Oct 2026 (night)**: SEO/ads audit fixes. Site now built per language (`/`, `/nl/`, `/de/`) with hreflang, sitemap and robots; keyword titles,
  H1s and descriptions; LocalBusiness/Service/FAQ schema; five service landing pages ×3 languages; Winter & dry storage as new service;
  WhatsApp everywhere + sticky mobile call bar; consent banner + GTM hook + conversion events (inactive until `gtmId` is set); self-hosted fonts; WebP images.
  Open for the owner: form endpoint, GTM id, Google Business Profile, reviews, price indications, geo coordinates check.
- **31 Oct 2026**: Cleaned-up hero photo from the owner in place (home, contact, facility slider, share image). KvK 42025956, vestigingsnummer 000065289390 and BTW NL869361193B01 added (footer, privacy page, structured data); email info@boatlabservice.nl confirmed. Tilda publishing plan written (above).
- **31 Oct 2026 (late)**: Registration number retouched out of the About photo. Repo prepared for Cloudflare Pages (requirements.txt, _redirects, _headers copied into dist by build.py). Go-live runbook written for tomorrow.
- **31 Oct 2026 (unattended go-live run): BLOCKED before anything was published. Nothing in Tilda was changed.**
  - Blocker: this computer has neither **Python** nor **Node.js** installed (`python`/`python3` only open the Microsoft Store page; no `node`).
    `build.py` needs both (Node renders the texts from `site.js`), so the `tilda/` paste files could not be generated. Not committed, so they are not in the repo either.
    Claude did not install software on the unattended computer. **Owner, once:** install Python 3 (python.org, tick "Add python.exe to PATH")
    and Node.js LTS (nodejs.org), then restart the Claude app. git is available via GitHub Desktop
    (`%LOCALAPPDATA%\GitHubDesktop\app-3.6.10\resources\app\git\cmd\git.exe`), not on PATH; that's enough for pushing.
  - Checked OK: the repo is public; jsDelivr serves `boatlab-site/assets/site.js` (HTTP 200), so the CDN route works.
  - Tilda inventory (read-only): plan **Tilda Business** (up to 5 sites, 1000 pages each). Two projects:
    1. **"Boat Lab"** (id 34999403), domain **boatlabservice.nl** connected, 13 pages. Main page: "Boat Lab - Professionele antifouling voor jachten"
       (pageid 220937903, address `/`; it has unpublished changes, left alone). Others: `/success/antifouling`, `/antifolingcng`, `/success/antifouling/cng`,
       `/antifoulling/landing`, `/antifoulling/de`, `/success/antifouling/de`, `/shblon-test`, `/painting/de`, `/filip/work`, `page305817803.html` (unpublished blank),
       `/painting/success`, `/success/painting/de`, plus one more blank page (pageid 220950103).
       Existing addresses already use slashes, so `/nl/services` style addresses work. **No clash** with our addresses (`/services`, `/contact`, `/nl…`, `/de…`).
    2. **"Boatlab Main Site"** (id 46360703), empty, no domain (only Tilda's free test address `wisely-employable-shawl.til…`). **Owner: is this meant for the new site?**
       Publishing into the empty project first would let everything be checked on the test address before boatlabservice.nl changes at all
       (then move the domain, keeping the quiz pages working is a separate question). Otherwise the pages go into "Boat Lab" next to the quiz pages, as planned.
  - Push from the session failed: command-line git has no GitHub login on this computer (GitHub Desktop keeps its own). This log is committed
    locally only; **owner: open GitHub Desktop and click "Push origin"**. For future runs, sign in once with `gh auth login` or Git Credential Manager.
  - Next run: install Python + Node, answer the project question, then follow the runbook from Step 2 (inventory above is done).
  - Follow-up (same day): owner installed Python 3.15 and Node 26; `python build.py` works (36 Tilda pages + 36 head files; committed `assets/` unchanged).
    Owner: "Boatlab Main Site" was made by mistake, **never work in it**; all pages go into the "Boat Lab" project. Tilda login in Chrome OK.
    Use `python` (not `python3`, which is the Store stub here). Push: Git Credential Manager sign-in started from the Terminal panel.
- **31 Oct 2026 (publishing run)**: GitHub sign-in done, pushes work from the session. **All 36 pages published in Tilda project "Boat Lab"**; main page NOT switched.
  - Found: boatlabservice.nl is hosted on a separate LiteSpeed server (193.111.63.15), not Tilda, so the pages are only visible on
    https://project34999403.tilda.ws/… for now (see "Tilda status" at the top). Owner decision needed on how to go live.
  - Fixes on the way (pushed, CDN purged): phones scrolled sideways on the Services page (off-screen sections reserved 640 px of *width*;
    now height only, `site.css`); Tilda head snippets linked to `.html` addresses (now `/services` etc., `build.py`); EN antifouling renamed
    to `/antifouling-service` because `/antifouling` belongs to an existing Tilda page (`TILDA_RENAME` in `build.py`, honoured in `site.js`).
  - Checked: `/services` in detail (fonts, 33 photos, CDN video, padding 0, language links, "Get an offer" → `/contact#book`, 375 px phone width
    without sideways scroll after the fix); all 36 addresses answer 200 with our page; privacy pages carry noindex; favicon on all 36.
  - Method (for next time): Chrome blocks tilda.cc from reading a local server, so each page file was copied to the Windows clipboard and pasted
    into the T123 code editor (Ctrl+V); settings and head code were filled in Tilda's own forms. Page ids (EN/NL/DE, order home, services, results,
    about, facility, contact, privacy, antifouling, polishing, osmosis, storage, refit):
    EN 350330003, 350314203, 350334903, 350337003, 350338503, 350339503, 350342003, 350343903, 350356003, 350357503, 350359003, 350360503;
    NL 350361803, 350363603, 350365503, 350367003, 350368803, 350373603, 350377603, 350380103, 350384703, 350386303, 350387603, 350389403;
    DE 350390303, 350391603, 350393003, 350394003, 350395203, 350395903, 350397103, 350399203, 350401103, 350402603, 350404503, 350406803.
  - Site settings: site name → "BoatLab Yacht Services" (was "Boat Lab"); favicon + apple-touch icon uploaded.
- **31 Oct 2026 (hosting)**: Looked up and checked the Intention account read-only: domain + DNS at Intention, the paid Intention hosting package is empty,
  the domain points to a separate server run by the marketing contractor (quiz pages + `/api/leads`). Owner asked him for login details
  (message drafted in Russian). Owner decided: our home page replaces the antifouling quiz on `/` once the site is live. Handover written above.
- **8 Nov 2026 (go-live on the real server)**: Contractor sent FTP details. `ftp.boatlabservice.nl` doesn't exist, so WinSCP uses `boatlabservice.nl`;
  passive mode needed "force IP" (server advertises another address). Owner installed WinSCP and saved the login. Looked first (read-only: root listing,
  `.htaccess`, `assets/`), then uploaded 268 files (43 MB) without `index.html`; size check says all files complete. Checked live: all 33 new addresses
  answer 200, quiz home + landing + `leads.js` unchanged, photos/fonts/video load, no console errors, 375 px phone width OK. `upload-ftp/` added to `.gitignore`.
  Then, on the owner's go: quiz home copied to `/antifouling-quiz` (verified identical, lead script works), our `index.html` uploaded as `/`
  (verified: 22 photos, no errors, all 15 internal links OK).
  Contact form connected to `/api/leads` (see "Still to do" 1); tested with one real labelled test lead and an intercepted form submit on `/nl/contact`.
  Found that browsers kept the old `site.js` from cache; build now adds a version code to the CSS/JS links.
- **30 Oct 2026 (night)**: Owner decided: publish inside Tilda, Claude to drive Chrome. Built the Tilda mode: `tilda/` pages load assets from a CDN (jsDelivr on the GitHub repo), links mapped to Tilda addresses, head snippets, `tilda/PAGES.md` checklist; `boatlab-site/assets/` (generated CSS/JS copy) is now committed for the CDN. Tested in a simulated Tilda page with Playwright: fonts, photos, video, links all fine. Open: make repo public (or assets repo) so the CDN works; owner sets up Claude Desktop + Remote Control.
- **23 Nov 2026**: Preview artifact refreshed from `main`. Decided with the owner: **BoatLab Preview** (AI before/after on the customer's own boat) as own page `/preview` plus a card inside Get an offer; section written above; first step is the photo test with ~10 customer photos.
