"use client";

import type { FormEvent } from "react";

const fieldClass = "mt-2 w-full rounded-xl border border-ink/30 bg-paper px-4 py-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay";

export function ContactForm({ email }: { email?: string }) {
  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const replyEmail = String(form.get("email")).trim();
    const message = String(form.get("message")).trim();
    const body = encodeURIComponent(`Name: ${name}\r\nEmail: ${replyEmail}\r\n\r\n${message}`);

    window.location.href = `mailto:${email}?subject=Life%20coaching%20inquiry&body=${body}`;
  }

  return (
    <form method="post" onSubmit={openEmailDraft} aria-labelledby="contact-form-title" className="theme-card mt-8 rounded-3xl border border-line bg-paper p-6 sm:p-8">
      <h2 id="contact-form-title" className="text-2xl text-evergreen">Write to Pam</h2>
      <p id="contact-form-help" className="mt-2 text-muted">
        {email
          ? "All fields are required. The form opens a draft in your email app for you to review and send."
          : "The contact form will be available once Pam’s email is set up."}
      </p>
      <fieldset disabled={!email} aria-describedby="contact-form-help" className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block font-medium text-ink">
          Name
          <input className={fieldClass} name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="block font-medium text-ink">
          Email address
          <input className={fieldClass} name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <label className="block font-medium text-ink sm:col-span-2">
          Message
          <textarea className={fieldClass} name="message" rows={5} maxLength={1000} required />
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60">
            Open email draft
          </button>
        </div>
      </fieldset>
    </form>
  );
}
