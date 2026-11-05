"use client";

import { useState } from "react";

function CheckoutDialog({ plan, yearly, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          planTitle: plan.title,
          price: yearly ? plan.yearly_price : plan.price,
          interval: yearly ? "year" : "month",
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success || !result.url) {
        throw new Error(
          result.error || "Failed to initiate checkout. Please try again.",
        );
      }

      window.location.assign(result.url);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Network error occurred. Please try again.",
      );
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="dark:bg-dark relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        <button
          type="button"
          onClick={onClose}
          className="text-text-light hover:text-text-dark absolute top-4 right-4"
          aria-label="Close"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h2
          id="checkout-title"
          className="text-h5 text-text-dark mb-4 font-bold"
        >
          Unlock {plan.title}
        </h2>
        <p className="text-text mb-6 text-sm">
          Please enter your details below so we can set up your account before
          payment.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="text-text-dark block text-sm font-medium">
            Full Name
            <input
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="border-border text-text-dark placeholder:text-text-light focus:border-primary focus:ring-primary/50 mt-1 w-full rounded-lg border bg-transparent px-4 py-3 focus:ring-2"
              placeholder="John Doe"
              disabled={loading}
            />
          </label>
          <label className="text-text-dark block text-sm font-medium">
            Email Address
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="border-border text-text-dark placeholder:text-text-light focus:border-primary focus:ring-primary/50 mt-1 w-full rounded-lg border bg-transparent px-4 py-3 focus:ring-2"
              placeholder="john@example.com"
              disabled={loading}
            />
          </label>
          {error && (
            <p role="alert" className="mt-2 text-sm text-red-500">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="from-primary-light to-primary text-dark mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-t px-8 py-3 font-normal capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Processing…" : "Proceed to Payment"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function PricingPlans({ plans, labels }) {
  const [yearly, setYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <>
      <div
        className="border-border bg-light mx-auto mb-10 flex w-fit items-center justify-center rounded-full border p-1.5"
        role="group"
        aria-label="Billing period"
      >
        <button
          type="button"
          onClick={() => setYearly(false)}
          aria-pressed={!yearly}
          className={`focus-visible:ring-primary rounded-full px-5 py-3 font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 ${yearly ? "text-text-light hover:text-text-dark" : "bg-primary/10 text-primary shadow-sm"}`}
        >
          {labels?.monthly_label ?? "Monthly"}
        </button>
        <button
          type="button"
          onClick={() => setYearly(true)}
          aria-pressed={yearly}
          className={`focus-visible:ring-primary rounded-full px-5 py-3 font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 ${yearly ? "bg-primary/10 text-primary shadow-sm" : "text-text-light hover:text-text-dark"}`}
        >
          {labels?.yearly_label ?? "Yearly"}
        </button>
      </div>
      <div className="relative z-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((plan) => (
          <article
            className={`border-border relative rounded-3xl border px-7 py-10 text-left shadow-sm ${plan.is_featured ? "bg-primary/[0.04] dark:bg-primary/[0.08]" : "bg-light"}`}
            key={plan.title}
          >
            {plan.is_featured && (
              <>
                <div className="border-primary/20 bg-primary/10 text-primary absolute top-10 right-5 rounded-lg border px-3 py-1.5 text-xs font-semibold">
                  {plan.offer_text ?? "Most Popular"}
                </div>
                <div className="absolute right-0 bottom-0 -z-10 grid size-160 translate-x-1/2 translate-y-1/2 place-items-center">
                  <div className="from-primary size-full rounded-full bg-radial from-0% to-transparent to-70%" />
                </div>
              </>
            )}
            <div
              className="text-text-dark mb-10 flex min-h-12 items-baseline gap-1 leading-none font-semibold"
              aria-live="polite"
            >
              <span className="text-h3">
                ${yearly ? plan.yearly_price : plan.price}
              </span>
              <span className="text-text text-sm font-normal">/ Per Month</span>
            </div>
            <h2 className="text-h6 text-text-dark mb-5">{plan.title}</h2>
            <p className="text-text-dark">{plan.description}</p>
            {plan.button.enable && (
              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className="from-primary-light to-primary text-dark my-10 block w-full cursor-pointer rounded-full bg-linear-to-t px-8 py-3 text-center font-normal capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
              >
                {plan.button.label}
              </button>
            )}
            <div className="text-text-dark mb-6 font-bold">
              Features Included
            </div>
            <ul className="space-y-4">
              {plan.features.map((feature) => (
                <li className="flex items-start gap-x-4" key={feature.label}>
                  <span
                    className={
                      feature.included ? "text-primary" : "text-text-light"
                    }
                    aria-hidden="true"
                  >
                    {feature.included ? "✓" : "—"}
                  </span>
                  <span>{feature.label}</span>
                  {feature.tooltip && (
                    <span
                      className="text-text-light text-sm"
                      title={feature.tooltip}
                    >
                      ⓘ
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {selectedPlan && (
        <CheckoutDialog
          plan={selectedPlan}
          yearly={yearly}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </>
  );
}
