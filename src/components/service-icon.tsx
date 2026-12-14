import type { ReactNode } from "react";
import type { ServiceIconName } from "../lib/content/services";

const paths: Record<ServiceIconName, ReactNode> = {
  edit: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M2.5 8.5h19M7.5 4l2.5 4.5M13.5 4l2.5 4.5" />
      <path d="m10.5 12 4 2.3-4 2.3V12Z" />
    </>
  ),
  reels: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path d="m10.5 8.5 4.5 3.5-4.5 3.5v-7Z" />
    </>
  ),
  motion: (
    <>
      <path d="M3 17c2.5-9 6-12 10.5-9.5S18.5 14 21 7" />
      <circle cx="3" cy="17" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="21" cy="7" r="1.2" fill="currentColor" stroke="none" />
      <path d="M12 12.5h.01" />
    </>
  ),
  camera: (
    <>
      <rect x="2.5" y="6.5" width="13" height="11" rx="2.5" />
      <path d="m15.5 10.5 6-3v9l-6-3" />
      <circle cx="7.5" cy="12" r="2" />
    </>
  ),
  ideas: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M8.2 15a6 6 0 1 1 7.6 0c-.5.4-.8 1.2-.8 2H9c0-.8-.3-1.6-.8-2Z" />
    </>
  ),
  social: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="17.5" cy="5.5" r="2.5" />
      <circle cx="17.5" cy="18.5" r="2.5" />
      <path d="m8.2 10.8 6.8-4.1M8.2 13.2l6.8 4.1" />
    </>
  ),
};

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
