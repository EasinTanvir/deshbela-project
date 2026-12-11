"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { postComment } from "@/actions/user/commentActions";

const bodyRules = {
  validate: (value) => {
    const length = (value || "").trim().length;
    if (length === 0) return "Please write your comment.";
    if (length < 3) return "Your comment is too short.";
    return length <= 1000 || "Please keep your comment under 1000 letters.";
  },
};

export default function CommentForm({ articleId, isLoggedIn }) {
  const [serverError, setServerError] = useState("");
  const [pending, setPending] = useState(false);
  const { register, handleSubmit, reset, formState } = useForm({ mode: "onChange" });
  const error = formState.errors.body ? formState.errors.body.message : serverError;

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

  async function send(data) {
    const formData = new FormData();
    formData.set("articleId", articleId);
    formData.set("body", data.body);
    setPending(true);
    setServerError("");
    try {
      const result = await postComment(formData);
      if (result.status === "error") {
        setServerError(result.errors.body || result.errors.form);
        return;
      }
      toast.success(result.message);
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(send)} noValidate className="space-y-3">
      <label htmlFor="comment-body" className="block text-sm font-semibold text-ink">
        Write a comment
      </label>
      <textarea
        id="comment-body"
        rows={4}
        {...register("body", bodyRules)}
        onChange={(event) => {
          setServerError("");
          return register("body", bodyRules).onChange(event);
        }}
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
