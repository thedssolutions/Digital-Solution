"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    setSending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Something went wrong. Please try again.",
        );
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Message sent! We'll be in touch shortly.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Network error — please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white/5 p-8 md:p-10">
      <form
        id="contact-form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-10"
      >
        <div className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            placeholder="Name"
            autoComplete="name"
            required
            className="border-border text-text-dark placeholder:text-text-dark focus:border-primary w-full rounded-full border bg-white/5 px-8 py-5 backdrop-blur-[44px] transition-colors focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            autoComplete="email"
            required
            className="border-border text-text-dark placeholder:text-text-dark focus:border-primary w-full rounded-full border bg-white/5 px-8 py-5 backdrop-blur-[44px] transition-colors focus:outline-none"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            autoComplete="tel"
            required
            className="border-border text-text-dark placeholder:text-text-dark focus:border-primary w-full rounded-full border bg-white/5 px-8 py-5 backdrop-blur-[44px] transition-colors focus:outline-none"
          />
          <textarea
            name="message"
            placeholder="Write your message..."
            rows={4}
            required
            className="border-border text-text-dark placeholder:text-text-dark focus:border-primary w-full resize-none rounded-[20px] border bg-white/5 px-8 py-5 backdrop-blur-[44px] transition-colors focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-6">
          {status.message && (
            <p
              role="status"
              className={`rounded-2xl border px-6 py-4 text-base ${
                status.type === "success"
                  ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
                  : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
              }`}
            >
              {status.message}
            </p>
          )}
          <button
            type="submit"
            id="contact-submit"
            className="btn btn-primary w-full py-4 text-lg font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
            disabled={sending}
          >
            {sending ? "Sending…" : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}
