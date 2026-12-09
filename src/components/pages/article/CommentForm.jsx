"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { postComment } from "@/actions/user/commentActions";

export default function CommentForm({ articleId, isLoggedIn }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="border border-line bg-surface p-4 text-sm text-ink">
        <Link href="/login" className="font-semibold text-brand hover:underline">
          Log in
        </Link>{" "}
        or{" "}
        <Link href="/register" className="font-semibold text-brand hover:underline">
          create an account
        </Link>{" "}
        to write a comment. Comments are checked before they are shown.
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setError("");
    try {
      const result = await postComment(new FormData(form));
      if (result.status === "error") {
        setError(result.errors.body || result.errors.form);
        return;
      }
      toast.success(result.message);
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <input type="hidden" name="articleId" value={articleId} />
      <label htmlFor="comment-body" className="block text-sm font-semibold text-ink">
        Write a comment
      </label>
      <textarea
        id="comment-body"
        name="body"
        rows={4}
        aria-invalid={error ? true : undefined}
        className={`w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink ${error ? "border-brand" : "border-line"}`}
      />
      {error && (
        <p role="alert" className="text-sm text-brand">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Sending..." : "Post comment"}
      </button>
      <p className="text-xs text-muted">Comments are checked before they are shown.</p>
    </form>
  );
}
