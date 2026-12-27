"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    async function loadReviews() {
      const { data } = await supabase
        .from("reviews")
        .select("id, reviewer_name, rating, review_text, service, published_at")
        .eq("status", "approved")
        .not("published_at", "is", null)
        .order("published_at", { ascending: false })
        .limit(6);

      if (active && data) setReviews(data);
    }

    loadReviews();
    return () => { active = false; };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-ochre-500">In their words</p>
      <h2 className="mt-2 text-center font-display text-3xl text-forest-900">What clients say</h2>

      {reviews.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.id} className="rounded-2xl bg-sand-100 p-6">
              <p className="text-lg tracking-wide text-ochre-500" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
              <blockquote className="mt-3 whitespace-pre-wrap font-display text-lg italic text-forest-800">“{review.review_text}”</blockquote>
              <figcaption className="mt-4 text-sm font-medium text-forest-600">— {review.reviewer_name}</figcaption>
              {review.service && <p className="mt-1 text-xs text-forest-500">{review.service}</p>}
            </figure>
          ))}
        </div>
      ) : (
        <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-6 text-forest-700">
          Client experiences will appear here once reviews have been approved for publication.
        </p>
      )}

      <div className="mt-8 text-center">
        <Link href="/leave-review" className="inline-block rounded-full border border-forest-800 px-6 py-3 text-sm font-medium text-forest-900 transition hover:bg-forest-100">
          Share your experience
        </Link>
      </div>
    </section>
  );
}
