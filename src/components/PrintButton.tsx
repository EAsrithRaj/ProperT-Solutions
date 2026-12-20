"use client";

export function PrintButton() {
  return (
    <button type="button" className="text-action print-button" onClick={() => window.print()}>
      Print guide
    </button>
  );
}
