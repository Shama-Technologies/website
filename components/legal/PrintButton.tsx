"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center rounded-full border border-line-2 bg-white/[0.03] px-4 py-2 text-sm font-semibold transition hover:bg-white/[0.07]"
    >
      Print or save as PDF
    </button>
  );
}
