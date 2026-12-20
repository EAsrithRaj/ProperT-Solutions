import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function Arrow({
  direction = "right",
  ...props
}: IconProps & {
  direction?: "right" | "out" | "left" | "down" | "up";
}) {
  const angle = { right: 0, out: -45, left: 180, down: 90, up: -90 }[direction];
  return (
    <svg aria-hidden="true" width="20" height="20" fill="none" viewBox="0 0 24 24" {...props}>
      <path
        transform={`rotate(${angle} 12 12)`}
        d="M3 12h17m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Plus() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
      <path d="M2 11h18M11 2v18" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Pin() {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}
