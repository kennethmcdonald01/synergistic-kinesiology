# Your website — how to make changes

This website is built with a system called Next.js. You don't need to learn to
code — you can ask **Claude** to make changes for you, in plain English. This
guide explains how.

## The three places this website lives

1. **The code** — sits in a folder on your computer (or in "Claude Code" / "Claude
   Cowork", which can also work directly on it for you).
2. **GitHub** — an online backup/version-history of that folder.
3. **Vercel** — takes whatever is on GitHub and turns it into the live website,
   automatically, every time something changes.

So the normal flow for any change is:
**Ask Claude to edit a file → Claude saves it → it gets pushed to GitHub → Vercel
updates the live site within about a minute.**

## The easiest way: Claude Code or Claude Cowork

If you have the Claude desktop app, open this project folder in **Claude Code**
(for direct file/code edits) or **Claude Cowork** (for a more guided,
non-technical experience) and just type what you want in plain English, for example:

- "Change my phone number in the footer to 04XX XXX XXX"
- "Add a new blog post about how kinesiology helped with sleep issues"
- "Change the kinesiology price from $200 to $220 an hour"
- "Add a photo of me to the home page"

Claude will make the edit, and can also run the commands to save it to GitHub
for you (git add, commit, push) if you ask it to — just say "save this and push
it to GitHub" when you're happy with a change.

## Adding a new blog post yourself (no Claude needed, if you want)

1. Go to the `content/blog` folder.
2. Copy one of the existing `.md` files and rename it, e.g. `my-new-post.md`.
3. At the top, edit the `title`, `date` (format YYYY-MM-DD) and `excerpt`.
4. Write your post underneath in plain text. Use `##` before a line to make it
   a heading.
5. Save. Push to GitHub (or ask Claude to do this step). It'll appear on the
   live blog automatically.

## Changing prices, text, or contact details

Most of the page text lives in the matching page file inside the `app` folder,
for example:

- Home page → `app/page.js`
- Kinesiology page → `app/kinesiology/page.js`
- Hyperbaric page → `app/hyperbaric-oxygen-therapy/page.js`
- Prices page → `app/prices/page.js`
- Contact page → `app/contact/page.js`

You can open any of these and just tell Claude "in this file, change X to Y" —
you don't need to touch the surrounding code yourself.

## Turning on the mailing list pop-up properly

Right now the sign-up pop-up works, but new sign-ups just get logged quietly
instead of landing in a real mailing list, until you connect Mailchimp (free for
up to 500 contacts). Steps are in `DEPLOYMENT.md` under "Connect the mailing
list."

## Turning on the chat widget

The live chat bubble is built in but switched off until you create a free
Tawk.to account and add two IDs as environment variables. Steps are in
`DEPLOYMENT.md` under "Connect live chat."

## Turning on real online booking

The booking page currently points at placeholder Cal.com links. Steps to set up
your two free Cal.com event types (Kinesiology, Hyperbaric Oxygen) are in
`DEPLOYMENT.md` under "Connect online booking."

## If something breaks

Don't panic — nothing you do here can damage the live website until it's pushed
to GitHub. If a change looks wrong, tell Claude "please undo that last change"
or "revert to the previous version," and it can use GitHub's history to roll it
back.
