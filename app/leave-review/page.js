"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function LeaveReviewPage() {
  const [name, setName] = useState("");
  const [service, setService] = useState("Kinesiology");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      setState("error");
      setMessage("The review form is not connected yet. Please try again later or contact Kenneth directly.");
      return;
    }

    if (!consent) {
      setState("error");
      setMessage("Please confirm that you give permission for your review to be considered for publication.");
      return;
    }

    setState("sending");
    const { error } = await supabase.from("reviews").insert({
      source: "website",
      reviewer_name: name.trim(),
      rating,
      review_text: review.trim(),
      service,
      status: "pending",
      consent_to_publish: true,
      published_at: null,
    });

    if (error) {
      setState("error");
      setMessage("We couldn't submit your review just now. Please try again, or contact Kenneth directly.");
      return;
    }

    setState("success");
    setName("");
    setService("Kinesiology");
    setRating(5);
    setReview("");
    setConsent(false);
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Your experience</p>
      <h1 className="mt-2 font-display text-4xl text-forest-900">Leave a review</h1>
      <p className="mt-5 leading-7 text-forest-800">
        If you've had a session with Kenneth, you're welcome to share your experience.
        Reviews are checked before they appear on this website.
      </p>

      {state === "success" ? (
        <div className="mt-8 rounded-2xl border border-forest-100 bg-sand-100 p-8">
          <h2 className="font-display text-2xl text-forest-900">Thank you for sharing your experience.</h2>
          <p className="mt-3 leading-7 text-forest-800">
            Your review has been received and is awaiting approval. It won't appear publicly until Kenneth has reviewed it.
          </p>
          <Link href="/" className="mt-6 inline-block text-sm font-medium text-forest-700 underline">
            Return to the home page
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-2xl bg-sand-100 p-6 md:p-8">
          <div>
            <label htmlFor="review-name" className="mb-2 block text-sm font-medium text-forest-900">Your name</label>
            <input id="review-name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-forest-100 bg-white px-4 py-3 text-forest-900 outline-none focus:border-forest-600" />
          </div>

          <div>
            <label htmlFor="review-service" className="mb-2 block text-sm font-medium text-forest-900">Which service did you use?</label>
            <select id="review-service" value={service} onChange={(e) => setService(e.target.value)} className="w-full rounded-lg border border-forest-100 bg-white px-4 py-3 text-forest-900">
              <option>Kinesiology</option>
              <option>Hyperbaric Oxygen Therapy</option>
              <option>Both</option>
              <option>Other</option>
            </select>
          </div>

          <fieldset>
            <legend className="mb-2 block text-sm font-medium text-forest-900">Your rating</legend>
            <div className="flex gap-2" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button key={value} type="button" onClick={() => setRating(value)} aria-pressed={rating === value} aria-label={`${value} out of 5 stars`} className={`text-3xl transition ${value <= rating ? "text-ochre-500" : "text-forest-100"}`}>
                  ★
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="review-text" className="mb-2 block text-sm font-medium text-forest-900">Your review</label>
            <textarea id="review-text" required minLength={10} maxLength={3000} rows={6} value={review} onChange={(e) => setReview(e.target.value)} placeholder="Tell us about your experience..." className="w-full rounded-lg border border-forest-100 bg-white px-4 py-3 text-forest-900 outline-none focus:border-forest-600" />
            <p className="mt-1 text-xs text-forest-600">{review.length}/3000 characters</p>
          </div>

          <label className="flex items-start gap-3 text-sm leading-6 text-forest-800">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-forest-800" />
            <span>I confirm this review reflects my own experience and give permission for it to be considered for publication on this website. I understand it will only be published after review and approval.</span>
          </label>

          {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
          <button type="submit" disabled={state === "sending"} className="rounded-full bg-forest-800 px-7 py-3 text-sm font-medium text-sand-50 transition hover:bg-forest-600 disabled:opacity-60">
            {state === "sending" ? "Submitting..." : "Submit review"}
          </button>
          <p className="text-xs leading-5 text-forest-600">Please don't include private medical information. Your review will remain unpublished unless it is approved.</p>
        </form>
      )}
    </section>
  );
}
