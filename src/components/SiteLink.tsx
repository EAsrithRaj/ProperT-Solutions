import Link from "next/link";
import type { ComponentProps } from "react";

// Keep page data and route CSS off the network until someone selects a destination.
// This avoids fetching every property and service when a directory enters the viewport.
export function SiteLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
