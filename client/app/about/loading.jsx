export default function AboutLoading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center px-6 py-20"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading about page</span>
      <span
        aria-hidden="true"
        className="border-primary/20 border-t-primary size-9 animate-spin rounded-full border-[3px]"
      />
    </div>
  );
}
