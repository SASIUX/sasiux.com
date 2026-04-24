# GO-LIVE PLAYBOOK · sasiux.com

**You have 7 phases. Total time: 30–45 minutes** (plus DNS propagation wait).

---

## Phase 0 · Prerequisites (5 min)

You need accounts on:
- [vercel.com](https://vercel.com) — sign in with GitHub or email (free tier)
- [godaddy.com](https://godaddy.com) — you already own sasiux.com
- (optional) [workspace.google.com](https://workspace.google.com) — for sasi@sasiux.com email

Install the Vercel CLI globally:

```bash
npm install -g vercel
```

Verify Node/npm installed:

```bash
node -v   # should be v18 or higher
npm -v    # should be v9 or higher
```

---

## Phase 1 · Local sanity check (3 min)

Unzip the deploy bundle to a clean folder, then:

```bash
cd sasiux-portfolio
npm install
npm run build
npm run preview
```

Open `http://localhost:3000` and click through:
- Home loads, hero photo appears, CTAs are clickable
- "Explore Work" scrolls to the Selected Work section
- Each of the 3 case study cards opens its own page
- "Download CV" actually downloads the PDF
- Visit `http://localhost:3000/garbage-url` — confirm the 404 page appears

If anything is broken **stop here**. Don't deploy a broken site.

---

## Phase 2 · Deploy to Vercel (5 min)

From the project root:

```bash
vercel login          # opens browser, log in
vercel                # first deployment — creates a preview URL
```

Vercel will ask:
- **Set up and deploy?** → `Y`
- **Which scope?** → choose your personal account
- **Link to existing project?** → `N`
- **Project name?** → `sasiux` (lowercase, no spaces)
- **In which directory is your code?** → `./` (current)
- **Want to override settings?** → `N` (Vercel auto-detects Vite)

You'll get a preview URL like `sasiux-abc123.vercel.app`.

Test it end to end. Click every link. Make sure the 3 case studies load when accessed directly (not just from the home page) — this confirms the SPA rewrite in `vercel.json` is working.

If preview is good:

```bash
vercel --prod         # promotes to production
```

You now have a live URL like `sasiux.vercel.app`. Test it again. Move on.

---

## Phase 3 · Connect sasiux.com (10 min, then wait for DNS)

### Step 3.1 — Add domain in Vercel

1. Open [vercel.com](https://vercel.com) → your project → **Settings → Domains**
2. Click **Add Domain**
3. Enter `sasiux.com` → Add
4. Vercel will display the DNS records you need to set
5. Click **Add Domain** again, this time enter `www.sasiux.com`
6. When prompted, choose **Redirect to sasiux.com** (apex)

### Step 3.2 — Configure DNS at GoDaddy

1. Log into [godaddy.com](https://godaddy.com) → **My Products → Domains → sasiux.com → DNS**
2. Find the existing default `A` record pointing `@` to a parking IP (often `Parked` or `34.102.136.180`) → **delete it**
3. Add these two new records:

| Type   | Name | Value                     | TTL    |
|--------|------|---------------------------|--------|
| `A`    | `@`  | `76.76.21.21`             | 600s   |
| `CNAME`| `www`| `cname.vercel-dns.com`    | 600s   |

4. Save.

### Step 3.3 — Wait for propagation

DNS usually propagates in **5–60 minutes**. Verify with:

```bash
dig sasiux.com +short
# Should return:  76.76.21.21

dig www.sasiux.com +short
# Should return:  cname.vercel-dns.com.  (and an IP)
```

Or use [dnschecker.org](https://dnschecker.org) and paste `sasiux.com`.

### Step 3.4 — Vercel issues SSL automatically

Once DNS resolves, Vercel issues a free Let's Encrypt SSL cert within 1–5 minutes.
Refresh your Vercel Domains panel. The lock icon turns green. Your site is now `https://sasiux.com`.

---

## Phase 4 · Email (sasi@sasiux.com) (10 min)

Vercel does **not** handle email. Pick one:

### Option A · Google Workspace ($7.20/user/month, recommended)

Why: recruiters trust @gmail-style. Brand consistency with everyone you've ever emailed.

1. Sign up at [workspace.google.com](https://workspace.google.com)
2. Choose **Business Starter** plan
3. Verify domain ownership — Google will give you a TXT record to add at GoDaddy DNS
4. Add the MX records Google provides at GoDaddy DNS (5 records)
5. Create the mailbox `sasi@sasiux.com`
6. Wait 10–60 min for MX propagation
7. Test: send yourself an email from a different account. Reply to it.

### Option B · Zoho Mail (free for 5 users)

1. Sign up at [zoho.com/mail](https://zoho.com/mail)
2. Choose Free plan
3. Verify domain (TXT record at GoDaddy)
4. Add Zoho's MX records at GoDaddy
5. Create `sasi@sasiux.com` mailbox
6. Free, but recipients see Zoho headers — slightly less polished

### Test deliverability

Once email is set up, send a test message to:
- A Gmail address
- A Yahoo address
- A corporate address (if you have one)

Confirm none land in spam. If they do, add SPF + DKIM + DMARC records (Google/Zoho onboarding will guide you through this).

---

## Phase 5 · Analytics + Search Console (5 min)

### Vercel Analytics (free, 1-click)

Vercel dashboard → your project → **Analytics** tab → **Enable Web Analytics**.
That's it. You'll get pageview, top pages, top referrers, country breakdowns.

### Google Search Console

1. Open [search.google.com/search-console](https://search.google.com/search-console)
2. **Add property** → **URL prefix** → `https://sasiux.com`
3. Verify via DNS TXT record (Google provides) — add at GoDaddy
4. Once verified, submit your sitemap:
   - In Search Console → **Sitemaps** in left nav
   - Enter: `https://sasiux.com/sitemap.xml` → Submit
5. Google will start indexing within 24–72 hours

### (Optional) Bing Webmaster Tools

Same process at [bing.com/webmasters](https://bing.com/webmasters). Bing/DuckDuckGo traffic is small but free.

---

## Phase 6 · Social preview QA (3 min)

Before you announce, verify the preview cards actually render correctly.

### LinkedIn

1. Open LinkedIn → start a new post → paste `https://sasiux.com`
2. Wait 5–10 seconds for the preview card to generate
3. **Don't publish yet.** Just confirm:
   - The OG image (dark background with your headline) appears
   - The title says "Sasitharan A — Senior Product Designer · Open to EU"
   - The description mentions Pepul, Google Play, Nibav
4. If broken, paste your URL into [linkedin.com/post-inspector](https://www.linkedin.com/post-inspector/) and click **Inspect** — this forces LinkedIn to re-fetch
5. Discard the draft post

### Twitter/X

1. Paste `https://sasiux.com` into [cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator) (if available, otherwise just check by pasting in a tweet draft)
2. Confirm the large image card renders

### WhatsApp / Slack

Send the URL to yourself in WhatsApp or post in a private Slack channel. Confirm the preview image and text appear.

---

## Phase 7 · Launch (5 min, then own the day)

### Step 7.1 — Update LinkedIn profile

1. Edit your LinkedIn profile
2. **Featured** section → Add link → `https://sasiux.com`
3. **Contact info** → Website → `https://sasiux.com` (label: "Portfolio")
4. **About** section → first paragraph should now say *"Senior Product Designer. Portfolio at sasiux.com."*
5. **Experience** → for current role at Nibav Lifts, add a "View case study" link to `https://sasiux.com/case-study/nibav-iot`

### Step 7.2 — The launch post

Frame: **BAB** (Before → After → Bridge). Drop on a **Tuesday or Wednesday at 2:00 PM IST** (9:00 AM CET — when EU recruiters are at their desks).

Copy/paste this draft into LinkedIn:

---

> For 7 years I had a portfolio that looked like every other portfolio.
>
> Grid of screens. Generic copy. Nothing about who I am or why I ship differently.
>
> This week I rebuilt it from zero.
>
> sasiux.com is now a cinematic, case-study-first site showing the 10 V1 enterprise products I've shipped — including the life-safety IoT system at Nibav Lifts and the Google Play Best App-winning Pepul platform.
>
> If you're building a Senior Product Design team in Amsterdam, Berlin, Dublin, or Rotterdam — let's talk.
>
> Link in the first comment ↓

---

Then immediately post the link in the **first comment** (LinkedIn's algorithm down-ranks posts with links in the body — moving the link to a comment doubles reach).

### Step 7.3 — The first hour matters most

LinkedIn's algorithm decides your reach in the first 60 minutes based on engagement velocity. So:

- Reply to **every single comment** in the first hour, even just "Thank you"
- DM 10 people you trust (peers, ex-colleagues, mentors) and ask them to comment within the hour
- Don't edit the post in the first hour — edits reset reach

### Step 7.4 — Outbound the same day

While the post is live, send **5 cold messages** to EU recruiters or hiring managers you've already identified. Template:

> Hi [Name],
>
> I'm a Senior Product Designer based in Chennai, actively exploring senior roles in [Amsterdam / Berlin / Dublin]. Just shipped my new portfolio: sasiux.com.
>
> Background: ex-Pepul (Google Play Best App 2023), currently sole designer building 10 V1 enterprise products at Nibav Lifts. Aerospace engineer by training.
>
> Open to a 20-minute intro call if you're hiring or know someone who is.
>
> Best,
> Sasi

Speed matters (Commandment 6). Send these the day you launch, while your LinkedIn post is generating reach.

---

## Post-launch checklist (Week 1)

- [ ] Check Vercel Analytics daily for the first week — note any spikes and where they came from
- [ ] Check Google Search Console after 72 hours — confirm pages are being indexed
- [ ] Apply to 5 Senior Product Designer roles in EU per day (Amsterdam, Berlin, Dublin, Rotterdam)
- [ ] Write 1 LinkedIn post per week deepening one of the case studies
- [ ] Update your `Last updated` quietly in the resume PDF every 30 days so it never looks stale

---

## Troubleshooting

**DNS isn't propagating after 2 hours**
→ Verify you deleted the GoDaddy default `A` record. It often hides under "Parked" status. Use [dnschecker.org](https://dnschecker.org) to check global propagation.

**LinkedIn preview shows old/wrong image**
→ Use [linkedin.com/post-inspector](https://www.linkedin.com/post-inspector/) to force a re-scrape. LinkedIn caches OG images aggressively.

**Direct link to /case-study/crm-admin shows 404 on Vercel**
→ Confirm `vercel.json` is in your project root and was included in the deploy. Re-run `vercel --prod`.

**Email goes to spam**
→ Add SPF, DKIM, and DMARC records at GoDaddy DNS. Google/Zoho onboarding provides them. This is a 10-minute fix.

**Build fails on Vercel but works locally**
→ Most likely a missing dep. Check Vercel build logs. Make sure `package.json` and `package-lock.json` are committed.

---

**Now ship it. Today.**
