"use client";

import { useRouter } from "next/navigation";

export default function MarkdownBody({ html, className = "" }) {
  const router = useRouter();

  function handleClick(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const anchor = event.target.closest?.("a");
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (
      !href ||
      !href.startsWith("/") ||
      anchor.getAttribute("target") === "_blank" ||
      anchor.hasAttribute("download")
    ) {
      return;
    }

    event.preventDefault();
    router.push(href);
  }

  return (
    <div
      className={`prose prose-headings:mb-[.3em] prose-headings:mt-[.6em] prose-headings:text-text-dark prose-p:text-text prose-a:text-primary prose-a:underline prose-a:underline-offset-4 prose-img:max-w-full prose-img:rounded-xl prose-strong:text-text-dark prose-hr:border-border prose-pre:rounded-lg prose-pre:bg-dark prose-li:text-text prose-blockquote:rounded-lg prose-blockquote:border-l-[10px] prose-blockquote:border-primary prose-blockquote:bg-light prose-blockquote:px-8 prose-blockquote:py-10 prose-blockquote:font-secondary prose-blockquote:text-2xl prose-blockquote:not-italic prose-blockquote:text-text-dark prose-th:text-text prose-td:text-text-dark dark:prose-invert max-w-none ${className}`}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
