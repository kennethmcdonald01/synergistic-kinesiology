import { NextResponse } from "next/server";

// This route sends new sign-ups to Mailchimp.
// It needs three environment variables set in Vercel (see DEPLOYMENT.md):
//   MAILCHIMP_API_KEY   e.g. abc123-us21
//   MAILCHIMP_SERVER    the part after the dash in the API key, e.g. "us21"
//   MAILCHIMP_LIST_ID   your Audience/List ID from Mailchimp
//
// If those aren't set yet, the form still works and logs the sign-up
// instead of failing, so you can launch before the mailing list is wired up.

export async function POST(request) {
  const { name, email } = await request.json();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const { MAILCHIMP_API_KEY, MAILCHIMP_SERVER, MAILCHIMP_LIST_ID } = process.env;

  if (!MAILCHIMP_API_KEY || !MAILCHIMP_SERVER || !MAILCHIMP_LIST_ID) {
    console.log("Newsletter sign-up (Mailchimp not configured yet):", { name, email });
    return NextResponse.json({ ok: true, note: "stored-locally-only" });
  }

  const url = `https://${MAILCHIMP_SERVER}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `apikey ${MAILCHIMP_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email_address: email,
      status: "subscribed",
      merge_fields: { FNAME: name || "" },
    }),
  });

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    // Mailchimp returns 400 for "already a member" — treat that as success.
    if (detail?.title === "Member Exists") {
      return NextResponse.json({ ok: true });
    }
    console.error("Mailchimp error:", detail);
    return NextResponse.json({ error: "Mailchimp error" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
