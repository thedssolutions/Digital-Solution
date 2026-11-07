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
          className="home-dialog-close text-text-light hover:text-text-dark absolute top-4 right-4"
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
              className="form-input border-border text-text-dark placeholder:text-text-light focus:border-primary focus:ring-primary/50 mt-1 w-full rounded-lg bg-transparent focus:ring"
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
              className="form-input border-border text-text-dark placeholder:text-text-light focus:border-primary focus:ring-primary/50 mt-1 w-full rounded-lg bg-transparent focus:ring"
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
            className="btn btn-primary mt-6 flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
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
      <div className="price-togger">
        <input
          type="checkbox"
          data-pricing-toggle
          id="pricing-toggle"
          className="sr-only"
          aria-label={`${labels?.monthly_label ?? "Monthly"} or ${labels?.yearly_label ?? "Yearly"} billing`}
          checked={yearly}
          onChange={(event) => setYearly(event.target.checked)}
        />
        <label
          htmlFor="pricing-toggle"
          className={`price-toggler-btn ${yearly ? "" : "active"}`}
        >
          {labels?.monthly_label ?? "Monthly"}
        </label>
        <label
          htmlFor="pricing-toggle"
          className={`price-toggler-btn ${yearly ? "active" : ""}`}
        >
          {labels?.yearly_label ?? "Yearly"}
        </label>
      </div>
      <div className="relative z-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((plan) => (
          <article
            className={`relative rounded-3xl px-7 py-10 text-left ${plan.is_featured ? "bg-light/50 overflow-hidden" : "bg-light/80"}`}
            key={plan.title}
          >
            {plan.is_featured && (
              <>
                <div className="bg-primary/50 text-text-dark absolute top-10 right-5 rounded-lg px-3 py-1.5 text-xs font-semibold dark:text-on-accent">
                  {plan.offer_text ?? "Most Popular"}
                </div>
                <div className="absolute right-0 bottom-0 -z-10 grid size-160 translate-x-1/2 translate-y-1/2 place-items-center">
                  <div className="from-primary size-full rounded-full bg-radial from-0% to-transparent to-70%" />
                </div>
              </>
            )}
            <div className="price-tag relative mb-10 leading-none">
              <span className="text-h3 text-text-dark font-semibold opacity-0">
                I
              </span>
              <span
                className={`price-tag text-h3 text-text-dark absolute top-0 left-0 font-semibold ${yearly ? "inactive" : "active"}`}
                data-price-tag-monthly
                aria-hidden={yearly}
              >
                ${plan.price}
                <span className="text-text ml-1 text-sm transition-all duration-300">
                  / Per Month
                </span>
              </span>
              <span
                className={`price-tag text-h3 text-text-dark absolute top-0 left-0 font-semibold ${yearly ? "active" : "inactive"}`}
                data-price-tag-yearly
                aria-hidden={!yearly}
              >
                ${plan.yearly_price}
                <span className="text-text ml-0.5 text-sm transition-all duration-300">
                  / Per Month
                </span>
              </span>
            </div>
            <h2 className="text-h6 text-text-dark mb-5">{plan.title}</h2>
            <p className="text-text-dark">{plan.description}</p>
            {plan.button.enable && (
              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className="btn btn-primary my-10 block w-full cursor-pointer text-center"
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
