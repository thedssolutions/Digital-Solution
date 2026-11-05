"use client";

import { useState } from "react";

function ToolCard({ title, children }) {
  return (
    <section className="border-border bg-light rounded-2xl border p-6">
      <h2 className="text-h5 mb-5">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="mb-4 block text-sm font-medium">
      <span className="mb-2 block">{label}</span>
      <input className="w-full rounded-lg" {...props} />
    </label>
  );
}

export default function ToolsClient() {
  const [text, setText] = useState("");
  const [investment, setInvestment] = useState("");
  const [returnValue, setReturnValue] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [utmUrl, setUtmUrl] = useState("");
  const [utmError, setUtmError] = useState("");

  const spend = Number(investment);
  const revenue = Number(returnValue);
  const roi =
    investment !== "" &&
    returnValue !== "" &&
    Number.isFinite(spend) &&
    Number.isFinite(revenue) &&
    spend > 0
      ? ((revenue - spend) / spend) * 100
      : null;

  function buildUtmUrl(event) {
    event.preventDefault();
    setUtmError("");
    setUtmUrl("");

    try {
      const url = new URL(baseUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        setUtmError("Use an http:// or https:// destination URL.");
        return;
      }
      url.searchParams.set("utm_source", source.trim());
      url.searchParams.set("utm_medium", medium.trim());
      url.searchParams.set("utm_campaign", campaign.trim());
      setUtmUrl(url.toString());
    } catch {
      setUtmError("Enter a complete destination URL, including https://.");
    }
  }

  async function copyUtmUrl() {
    try {
      await navigator.clipboard.writeText(utmUrl);
    } catch {
      setUtmError("Could not copy the link. Select and copy it manually.");
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <ToolCard title="Character counter">
        <label className="block text-sm font-medium" htmlFor="character-text">
          Text to measure
        </label>
        <textarea
          className="mt-2 min-h-40 w-full resize-y rounded-lg"
          id="character-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Paste or type your copy here"
        />
        <p className="text-text-light mt-3 mb-0 text-sm" aria-live="polite">
          {text.length} characters ·{" "}
          {text.trim() ? text.trim().split(/\s+/).length : 0} words
        </p>
      </ToolCard>

      <ToolCard title="Marketing ROI estimator">
        <Field
          label="Marketing investment (INR)"
          type="number"
          min="0"
          step="any"
          value={investment}
          onChange={(event) => setInvestment(event.target.value)}
          placeholder="e.g. 25000"
        />
        <Field
          label="Revenue attributed (INR)"
          type="number"
          min="0"
          step="any"
          value={returnValue}
          onChange={(event) => setReturnValue(event.target.value)}
          placeholder="e.g. 60000"
        />
        <div className="border-border rounded-xl border p-4" aria-live="polite">
          <span className="text-text-light block text-sm">Estimated ROI</span>
          <strong className="text-h4">
            {roi === null
              ? "Add values above"
              : `${roi.toLocaleString("en-IN", { maximumFractionDigits: 2 })}%`}
          </strong>
          <p className="text-text-light mt-2 mb-0 text-xs">
            (Revenue - investment) / investment. This estimate is not a
            guarantee of campaign results.
          </p>
        </div>
      </ToolCard>

      <ToolCard title="UTM link builder">
        <form onSubmit={buildUtmUrl}>
          <Field
            label="Destination URL"
            type="url"
            required
            value={baseUrl}
            onChange={(event) => setBaseUrl(event.target.value)}
            placeholder="https://example.com/page"
          />
          <Field
            label="Source"
            required
            value={source}
            onChange={(event) => setSource(event.target.value)}
            placeholder="newsletter"
          />
          <Field
            label="Medium"
            required
            value={medium}
            onChange={(event) => setMedium(event.target.value)}
            placeholder="email"
          />
          <Field
            label="Campaign"
            required
            value={campaign}
            onChange={(event) => setCampaign(event.target.value)}
            placeholder="spring_launch"
          />
          <button
            className="from-primary-light to-primary inline-block w-full cursor-pointer rounded-full bg-linear-to-t px-8 py-3 font-normal text-[#fff] capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
            type="submit"
          >
            Build tracking link
          </button>
        </form>
        {utmError && (
          <p className="mt-4 text-sm text-red-600" role="alert">
            {utmError}
          </p>
        )}
        {utmUrl && (
          <div className="border-border mt-4 rounded-xl border p-3">
            <label
              className="text-text-light mb-2 block text-xs font-semibold"
              htmlFor="utm-result"
            >
              Your tracking link
            </label>
            <textarea
              className="w-full rounded-lg text-xs"
              id="utm-result"
              readOnly
              rows={3}
              value={utmUrl}
            />
            <button
              className="text-primary mt-2 text-sm font-semibold hover:underline"
              type="button"
              onClick={copyUtmUrl}
            >
              Copy link
            </button>
          </div>
        )}
      </ToolCard>
    </div>
  );
}
