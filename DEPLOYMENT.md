# Deployment guide

## 1. Push the code to GitHub

1. Create a free GitHub account at https://github.com if you don't have one.
2. Create a new, empty repository (e.g. `synergistic-kinesiology`) — don't add
   a README or .gitignore when prompted, since this project already has them.
3. On your computer, open a terminal in this project folder and run:
   ```
   git init
   git add .
   git commit -m "Initial version of new website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/synergistic-kinesiology.git
   git push -u origin main
   ```
   (If you're using Claude Code, you can just say "initialise git here and push
   this to a new GitHub repo called synergistic-kinesiology" and it will guide
   you through connecting your GitHub account.)

## 2. Deploy on Vercel (free tier)

1. Create a free account at https://vercel.com — sign up with your GitHub
   account, it's the simplest option.
2. Click **Add New → Project**, and select the `synergistic-kinesiology`
   repository.
3. Vercel will detect it's a Next.js project automatically. Leave the default
   settings and click **Deploy**.
4. After a minute or two you'll get a live URL like
   `synergistic-kinesiology.vercel.app` — that's your site, live on the internet.
5. From now on, every time new code is pushed to the `main` branch on GitHub,
   Vercel rebuilds and updates the live site automatically — no extra steps.

## 3. Point your domain at Vercel

You said you'll transfer the domain — here's how, without any downtime:

1. In the Vercel dashboard, open your project → **Settings → Domains** → add
   `synergistickinesiology.com.au`.
2. Vercel will show you either an **A record** and **CNAME**, or ask you to
   change the domain's **nameservers**. Either works — the A/CNAME option is
   usually simpler if you don't want to move DNS management away from your
   current registrar.
3. Log in to wherever the domain is currently registered (check your GoDaddy,
   VentraIP, Crazy Domains, or similar account — or the current WordPress
   host's admin panel usually lists the registrar).
4. In that registrar's DNS settings, update the records to match exactly what
   Vercel showed you in step 2.
5. DNS changes can take anywhere from a few minutes to 24 hours to fully
   propagate. The site keeps working at the `.vercel.app` URL the whole time,
   so there's no outage risk — worst case, visitors just take a little longer
   to see the new site at the real domain.
6. Once the domain shows a green tick in Vercel's Domains tab, you can safely
   cancel the WordPress hosting.

**Before switching:** export the old site's blog posts (if any exist you want
to keep) and any photos from the WordPress media library so nothing is lost
when hosting is cancelled.

## 4. Connect the mailing list (Mailchimp)

1. Create a free account at https://mailchimp.com (free up to 500 contacts).
2. Create an **Audience** (your mailing list).
3. Go to **Audience → Settings → Audience name and defaults** and copy the
   **Audience ID** (this is your `MAILCHIMP_LIST_ID`).
4. Go to **Account → Extras → API keys**, create a key. It looks like
   `abc123def456-us21` — everything after the final dash (`us21` in this
   example) is your `MAILCHIMP_SERVER`, and the whole string is your
   `MAILCHIMP_API_KEY`.
5. In Vercel: **Project → Settings → Environment Variables**, add all three:
   `MAILCHIMP_API_KEY`, `MAILCHIMP_SERVER`, `MAILCHIMP_LIST_ID`.
6. Redeploy (Vercel → Deployments → ⋯ → Redeploy) so the new variables take
   effect. Sign-ups will now flow straight into Mailchimp.

## 5. Connect live chat (Tawk.to — free)

1. Create a free account at https://www.tawk.to.
2. Add a "property" for your website.
3. Go to **Administration → Channels → Chat Widget**, and find the widget
   embed code — it contains two IDs, e.g.
   `embed.tawk.to/60f.../1f6...`.
4. In Vercel, add environment variables `NEXT_PUBLIC_TAWK_PROPERTY_ID` (the
   first ID) and `NEXT_PUBLIC_TAWK_WIDGET_ID` (the second ID).
5. Redeploy. The chat bubble will now appear in the bottom corner of the site,
   and you can answer chats from the Tawk.to app on your phone.

## 6. Connect online booking (Cal.com — free)

1. Create a free account at https://cal.com and set your username.
2. Create two **event types**:
   - "Kinesiology" — set the slug to `kinesiology`, choose a 60-minute
     duration (or offer 60/90-minute options), and connect your calendar.
   - "Hyperbaric Oxygen" — set the slug to `hyperbaric-oxygen`, 60-minute
     duration.
3. Set your available hours and any buffer time between bookings.
4. Open `app/book-appointment/page.js` in this project and replace
   `YOUR-USERNAME` with your actual Cal.com username (or ask Claude to do this
   for you). Push the change — Vercel updates the live site automatically.

## Optional next step: an AI chatbot

Tawk.to above gives you real-time human chat. If down the track you'd like an
**AI chatbot** that can answer common questions (prices, what hyperbaric
therapy is, opening hours) even when you're not online, that's a separate
build using the Claude API — flag it and Claude can scope that out as a
phase-two addition once the core site is live and settled.
