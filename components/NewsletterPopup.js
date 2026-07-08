"use client";

import { useEffect, useState } from "react";

export default function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("sk_newsletter_dismissed");
    if (alreadySeen) return;

    const timer = setTimeout(() => setOpen(true), 12000); // 12s delay
    return () => clearTimeout(timer);
  }, []);

  function close() {
    setOpen(false);
    sessionStorage.setItem("sk_newsletter_dismissed", "1");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setTimeout(close, 2500);
    } catch (err) {
      setStatus("error");
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-forest-900/40 p-4 md:items-center">
      <div className="relative w-full max-w-md rounded-2xl bg-sand-50 p-8 shadow-xl">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 text-forest-800 hover:text-ochre-500"
        >
          ✕
        </button>
        <p className="font-display text-2xl text-forest-900">Stay in the loop</p>
        <p className="mt-2 text-sm text-forest-800">
          Get occasional notes on kinesiology, hyperbaric oxygen therapy, and wellbeing —
          plus first access to seasonal offers. No spam, unsubscribe any time.
        </p>

        {status === "success" ? (
          <p className="mt-6 rounded-lg bg-forest-100 p-4 text-sm text-forest-800">
            Thanks — you're on the list.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <input
              type="text"
              required
              placeholder="First name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-forest-100 bg-white px-4 py-2 text-sm text-forest-900 focus:border-ochre-400 focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-forest-100 bg-white px-4 py-2 text-sm text-forest-900 focus:border-ochre-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-lg bg-forest-800 px-4 py-2 text-sm text-sand-50 transition hover:bg-forest-600 disabled:opacity-60"
            >
              {status === "sending" ? "Signing you up…" : "Sign me up"}
            </button>
            {status === "error" && (
              <p className="text-xs text-red-700">
                Something went wrong — please try again, or email us directly.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
