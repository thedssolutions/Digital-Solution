import {
  jsxs as _jsxs,
  Fragment as _Fragment,
  jsx as _jsx,
} from "react/jsx-runtime";
function _nullishCoalesce(lhs, rhsFn) {
  if (lhs != null) {
    return lhs;
  } else {
    return rhsFn();
  }
}
function _optionalChain(ops) {
  let lastAccessLHS = undefined;
  let value = ops[0];
  let i = 1;
  while (i < ops.length) {
    const op = ops[i];
    const fn = ops[i + 1];
    i += 2;
    if ((op === "optionalAccess" || op === "optionalCall") && value == null) {
      return undefined;
    }
    if (op === "access" || op === "optionalAccess") {
      lastAccessLHS = value;
      value = fn(value);
    } else if (op === "call" || op === "optionalCall") {
      value = fn((...args) => value.call(lastAccessLHS, ...args));
      lastAccessLHS = undefined;
    }
  }
  return value;
}
import React, { useState } from "react";
export default function PricingCheckout({
  planTitle,
  monthlyPrice,
  yearlyPrice,
  buttonLabel = "Get Access",
  isFeatured = false,
}) {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      setError("Please enter your name and email.");
      return;
    }

    setLoading(true);
    setError("");

    // Determine interval dynamically directly from the DOM checkbox
    const toggleEl = document.getElementById("pricing-toggle");
    const isYearly = _nullishCoalesce(
      _optionalChain([toggleEl, "optionalAccess", (_) => _.checked]),
      () => false,
    );

    const priceToCharge = isYearly ? yearlyPrice : monthlyPrice;
    const intervalToCharge = isYearly ? "year" : "month";

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          planTitle,
          price: priceToCharge,
          interval: intervalToCharge,
        }),
      });

      const data = await res.json();
      if (data.success && data.url) {
        window.location.href = data.url;
      } else {
        setError(
          data.error || "Failed to initiate checkout. Please try again.",
        );
        setLoading(false);
      }
    } catch (err) {
      setError("Network error occurred. Please try again.");
      setLoading(false);
    }
  };

  return _jsxs(_Fragment, {
    children: [
      _jsx("button", {
        onClick: () => setShowModal(true),
        className:
          "btn btn-primary w-full my-10 block text-center cursor-pointer",
        children: buttonLabel,
      }),
      showModal &&
        _jsx("div", {
          className:
            "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4",
          children: _jsxs("div", {
            className:
              "bg-white dark:bg-dark p-8 rounded-3xl w-full max-w-md shadow-2xl relative",
            children: [
              _jsx("button", {
                onClick: () => setShowModal(false),
                className:
                  "absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-on-accent",
                "aria-label": "Close",
                children: _jsxs("svg", {
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    _jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                    _jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                  ],
                }),
              }),
              _jsxs("h3", {
                className:
                  "text-h5 font-bold mb-4 text-text-dark dark:text-on-accent",
                children: ["Unlock ", planTitle],
              }),
              _jsx("p", {
                className: "text-sm text-text mb-6",
                children:
                  "Please enter your details below so we can set up your account before payment.",
              }),
              _jsxs("form", {
                onSubmit: handleCheckout,
                className: "space-y-4",
                children: [
                  _jsxs("div", {
                    children: [
                      _jsx("label", {
                        className:
                          "block text-sm font-medium text-text-dark dark:text-on-accent mb-1",
                        children: "Full Name",
                      }),
                      _jsx("input", {
                        type: "text",
                        required: true,
                        value: name,
                        onChange: (e) => setName(e.target.value),
                        className:
                          "form-input w-full rounded-lg border-border bg-transparent focus:border-primary focus:ring focus:ring-primary/50 text-dark dark:text-on-accent placeholder:text-text-light dark:placeholder:text-gray-400",
                        placeholder: "John Doe",
                        disabled: loading,
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    children: [
                      _jsx("label", {
                        className:
                          "block text-sm font-medium text-text-dark dark:text-on-accent mb-1",
                        children: "Email Address",
                      }),
                      _jsx("input", {
                        type: "email",
                        required: true,
                        value: email,
                        onChange: (e) => setEmail(e.target.value),
                        className:
                          "form-input w-full rounded-lg border-border bg-transparent focus:border-primary focus:ring focus:ring-primary/50 text-dark dark:text-on-accent placeholder:text-text-light dark:placeholder:text-gray-400",
                        placeholder: "john@example.com",
                        disabled: loading,
                      }),
                    ],
                  }),
                  error &&
                    _jsx("p", {
                      className: "text-red-500 text-sm mt-2",
                      children: error,
                    }),
                  _jsx("button", {
                    type: "submit",
                    disabled: loading,
                    className:
                      "btn btn-primary w-full mt-6 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed",
                    children: loading
                      ? _jsxs("svg", {
                          className: "animate-spin h-5 w-5 text-on-accent",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          children: [
                            _jsx("circle", {
                              className: "opacity-25",
                              cx: "12",
                              cy: "12",
                              r: "10",
                              stroke: "currentColor",
                              strokeWidth: "4",
                            }),
                            _jsx("path", {
                              className: "opacity-75",
                              fill: "currentColor",
                              d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z",
                            }),
                          ],
                        })
                      : "Proceed to Payment",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
