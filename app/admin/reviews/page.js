"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ReviewAdminPage() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  const loadReviews = useCallback(async () => {
    if (!supabase) {
      setErrorMessage("Supabase isn't connected yet. Add the project URL and publishable key to Vercel.");
      setLoading(false);
      return;
    }

    const { data: { session: currentSession } } = await supabase.auth.getSession();
    setSession(currentSession);

    if (!currentSession) {
      setLoading(false);
      return;
    }

    const { data: adminResult, error: adminError } = await supabase.rpc("is_review_admin");
    if (adminError || adminResult !== true) {
      setIsAdmin(false);
      setErrorMessage("This account is signed in but is not registered as a review administrator.");
      setLoading(false);
      return;
    }

    setIsAdmin(true);
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage("We couldn't load the reviews. Please refresh and try again.");
    } else {
      setReviews(data || []);
      setErrorMessage("");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash.includes("type=recovery")) {
      setRecoveryMode(true);
    }
    loadReviews();
    if (!supabase) return undefined;
    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (event === "PASSWORD_RECOVERY") setRecoveryMode(true);
      setSession(nextSession);
      if (!nextSession) {
        setReviews([]);
        setIsAdmin(false);
        setLoading(false);
      } else {
        setLoading(true);
        setTimeout(() => loadReviews(), 0);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, [loadReviews]);

  async function handlePasswordReset() {
    setErrorMessage("");
    setNotice("");
    if (!supabase) {
      setErrorMessage("Supabase is not configured. Please contact Kenneth.");
      return;
    }
    if (!email.trim()) {
      setErrorMessage("Enter your email address first, then choose Forgot password.");
      return;
    }
    const redirectTo = `${window.location.origin}/admin/reviews`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
    if (error) setErrorMessage(`Password reset could not be sent: ${error.message}`);
    else setNotice("Password reset email sent. Open it on this device and follow the link to return here.");
  }

  async function handlePasswordUpdate(event) {
    event.preventDefault();
    setErrorMessage("");
    if (!supabase) return;
    if (newPassword.length < 8) {
      setErrorMessage("Choose a password with at least 8 characters.");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setErrorMessage(`Password could not be updated: ${error.message}`);
      return;
    }
    setNewPassword("");
    setRecoveryMode(false);
    setNotice("Your password has been updated. You are now signed in.");
    setLoading(true);
    await loadReviews();
  }

  async function handleLogin(event) {
    event.preventDefault();
    setErrorMessage("");
    setNotice("");
    if (!supabase) {
      setErrorMessage("Supabase is not configured. Check the Vercel environment variables.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setErrorMessage(`Sign-in failed: ${error.message}`);
      return;
    }
    setPassword("");
    setLoading(true);
    await loadReviews();
  }

  async function changeStatus(review, status) {
    setBusyId(review.id);
    setNotice("");
    setErrorMessage("");
    const updates = {
      status,
      published_at: status === "approved" ? new Date().toISOString() : null,
    };
    const { error } = await supabase.from("reviews").update(updates).eq("id", review.id);
    if (error) {
      setErrorMessage("That change couldn't be saved. Please try again.");
    } else {
      setNotice(status === "approved" ? "Review approved and published." : "Review rejected and kept out of public view.");
      await loadReviews();
    }
    setBusyId(null);
  }

  async function saveEdit(event, review) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusyId(review.id);
    const { error } = await supabase.from("reviews").update({
      reviewer_name: String(form.get("reviewer_name")).trim(),
      service: String(form.get("service")).trim() || null,
      rating: Number(form.get("rating")),
      review_text: String(form.get("review_text")).trim(),
      moderation_note: String(form.get("moderation_note")).trim() || null,
    }).eq("id", review.id);

    if (error) {
      setErrorMessage("The edit couldn't be saved. Please check the fields and try again.");
    } else {
      setNotice("Review updated.");
      setEditingId(null);
      await loadReviews();
    }
    setBusyId(null);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setSession(null);
    setReviews([]);
    setIsAdmin(false);
  }

  if (loading) {
    return <main className="mx-auto max-w-5xl px-6 py-20 text-forest-800">Loading review administration...</main>;
  }

  if (recoveryMode) {
    return (
      <main className="mx-auto max-w-lg px-6 py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Private area</p>
        <h1 className="mt-2 font-display text-3xl text-forest-900">Choose a new password</h1>
        <form onSubmit={handlePasswordUpdate} className="mt-8 space-y-5 rounded-2xl bg-sand-100 p-6">
          <div>
            <label htmlFor="new-admin-password" className="mb-2 block text-sm font-medium text-forest-900">New password</label>
            <input id="new-admin-password" type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full rounded-lg border border-forest-100 bg-white px-4 py-3 text-forest-900" />
          </div>
          {errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
          <button type="submit" className="rounded-full bg-forest-800 px-7 py-3 text-sm font-medium text-sand-50">Save new password</button>
        </form>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-lg px-6 py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Private area</p>
        <h1 className="mt-2 font-display text-3xl text-forest-900">Review administration</h1>
        <p className="mt-4 leading-7 text-forest-800">Sign in with your administrator account to review submissions before publication.</p>
        <form onSubmit={handleLogin} className="mt-8 space-y-5 rounded-2xl bg-sand-100 p-6">
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-forest-900">Email address</label>
            <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-forest-100 bg-white px-4 py-3 text-forest-900" />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-forest-900">Password</label>
            <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-forest-100 bg-white px-4 py-3 text-forest-900" />
          </div>
          {errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
          {notice && <p role="status" className="text-sm text-green-800">{notice}</p>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="rounded-full bg-forest-800 px-7 py-3 text-sm font-medium text-sand-50 hover:bg-forest-600">Sign in</button>
            <button type="button" onClick={handlePasswordReset} className="text-sm underline text-forest-800">Forgot password?</button>
          </div>
        </form>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="font-display text-3xl text-forest-900">Administrator access not confirmed</h1>
        <p className="mt-4 text-forest-800">{errorMessage || "Your account does not currently have permission to manage reviews."}</p>
        <button onClick={signOut} className="mt-6 rounded-full border border-forest-700 px-6 py-2 text-sm text-forest-800">Sign out</button>
      </main>
    );
  }

  const pendingCount = reviews.filter((review) => review.status === "pending").length;

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Private area</p>
          <h1 className="mt-2 font-display text-3xl text-forest-900">Review administration</h1>
          <p className="mt-2 text-sm text-forest-700">Signed in as {session.user.email}</p>
        </div>
        <button onClick={signOut} className="rounded-full border border-forest-700 px-5 py-2 text-sm text-forest-800">Sign out</button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-sand-100 p-5"><p className="text-sm text-forest-700">Awaiting approval</p><p className="mt-1 font-display text-3xl text-forest-900">{pendingCount}</p></div>
        <div className="rounded-xl bg-sand-100 p-5"><p className="text-sm text-forest-700">Published</p><p className="mt-1 font-display text-3xl text-forest-900">{reviews.filter((r) => r.status === "approved").length}</p></div>
        <div className="rounded-xl bg-sand-100 p-5"><p className="text-sm text-forest-700">Rejected</p><p className="mt-1 font-display text-3xl text-forest-900">{reviews.filter((r) => r.status === "rejected").length}</p></div>
      </div>

      {notice && <p role="status" className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-800">{notice}</p>}
      {errorMessage && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}

      <div className="mt-10 flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl text-forest-900">All reviews</h2>
        <button onClick={() => { setLoading(true); loadReviews(); }} className="rounded-full border border-forest-700 px-4 py-2 text-sm text-forest-800">Refresh</button>
      </div>

      <div className="mt-5 space-y-5">
        {reviews.length === 0 && <p className="rounded-xl bg-sand-100 p-6 text-forest-800">No reviews have been submitted yet.</p>}
        {reviews.map((review) => (
          <article key={review.id} className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium text-forest-900">{review.reviewer_name} <span className="ml-2 text-ochre-500">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span></p>
                <p className="mt-1 text-xs text-forest-600">{review.service || "Service not specified"} · {review.source} · {new Date(review.created_at).toLocaleString("en-AU")}</p>
              </div>
              <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium capitalize text-forest-800">{review.status}</span>
            </div>

            {editingId === review.id ? (
              <form onSubmit={(event) => saveEdit(event, review)} className="mt-5 space-y-4">
                <input name="reviewer_name" defaultValue={review.reviewer_name} required maxLength={100} aria-label="Reviewer name" className="w-full rounded-lg border border-forest-100 px-3 py-2 text-forest-900" />
                <input name="service" defaultValue={review.service || ""} aria-label="Service" className="w-full rounded-lg border border-forest-100 px-3 py-2 text-forest-900" />
                <select name="rating" defaultValue={review.rating} aria-label="Rating" className="rounded-lg border border-forest-100 px-3 py-2 text-forest-900">{[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select>
                <textarea name="review_text" defaultValue={review.review_text} required maxLength={3000} rows={5} aria-label="Review text" className="w-full rounded-lg border border-forest-100 px-3 py-2 text-forest-900" />
                <textarea name="moderation_note" defaultValue={review.moderation_note || ""} rows={2} aria-label="Private moderation note" placeholder="Private moderation note (not published)" className="w-full rounded-lg border border-forest-100 px-3 py-2 text-forest-900" />
                <div className="flex gap-3"><button disabled={busyId === review.id} className="rounded-full bg-forest-800 px-5 py-2 text-sm text-white">Save changes</button><button type="button" onClick={() => setEditingId(null)} className="rounded-full border border-forest-700 px-5 py-2 text-sm text-forest-800">Cancel</button></div>
              </form>
            ) : (
              <>
                <p className="mt-4 whitespace-pre-wrap leading-7 text-forest-800">{review.review_text}</p>
                {review.source === "google" && review.original_review_date && <p className="mt-2 text-xs text-forest-600">Original review date: {new Date(review.original_review_date).toLocaleDateString("en-AU")}</p>}
                {review.moderation_note && <p className="mt-3 rounded-lg bg-sand-100 p-3 text-xs text-forest-700">Private note: {review.moderation_note}</p>}
                <div className="mt-5 flex flex-wrap gap-3">
                  <button onClick={() => setEditingId(review.id)} className="rounded-full border border-forest-700 px-4 py-2 text-sm text-forest-800">Edit</button>
                  {review.status !== "approved" && <button disabled={busyId === review.id} onClick={() => changeStatus(review, "approved")} className="rounded-full bg-forest-800 px-4 py-2 text-sm text-white disabled:opacity-50">Approve and publish</button>}
                  {review.status !== "rejected" && <button disabled={busyId === review.id} onClick={() => changeStatus(review, "rejected")} className="rounded-full border border-red-300 px-4 py-2 text-sm text-red-700 disabled:opacity-50">Reject</button>}
                  {review.status === "approved" && <button disabled={busyId === review.id} onClick={() => changeStatus(review, "pending")} className="rounded-full border border-forest-300 px-4 py-2 text-sm text-forest-700 disabled:opacity-50">Unpublish</button>}
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
