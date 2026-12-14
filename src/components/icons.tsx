import type { SVGProps } from "react";

type IconProps = {
  className?: string;
};

type StrokeIconProps = IconProps & Omit<SVGProps<SVGSVGElement>, "className">;

/** Wspólna baza ikon liniowych: 16 px, stroke 1.5, zaokrąglone końce. */
function StrokeIcon({
  className,
  children,
  viewBox = "0 0 16 16",
  ...rest
}: StrokeIconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </StrokeIcon>
  );
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75" />
    </StrokeIcon>
  );
}

export function ArrowUpIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M8 13.5v-11M4 6.5l4-4 4 4" />
    </StrokeIcon>
  );
}

export function ArrowDownIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M8 2.5v11M4 9.5l4 4 4-4" />
    </StrokeIcon>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
    </StrokeIcon>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4 6l4 4 4-4" />
    </StrokeIcon>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M8 3v10M3 8h10" />
    </StrokeIcon>
  );
}

export function MenuToggle({
  open,
  className,
}: IconProps & { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative block h-4 w-5 ${className ?? ""}`}
    >
      <span
        className="absolute left-0 top-1/2 block h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-[var(--ease-brand)]"
        style={{
          transform: open ? "translateY(0) rotate(45deg)" : "translateY(-3.5px)",
        }}
      />
      <span
        className="absolute left-0 top-1/2 block h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-[var(--ease-brand)]"
        style={{
          transform: open ? "translateY(0) rotate(-45deg)" : "translateY(3.5px)",
        }}
      />
    </span>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M4.75 2.75v10.5L13 8 4.75 2.75Z" />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
    </StrokeIcon>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="m3 8.5 3.2 3L13 4.5" />
    </StrokeIcon>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="m2.5 4.5 5.5 4 5.5-4" />
    </StrokeIcon>
  );
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5M12 9.5v3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" />
    </StrokeIcon>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="2" y="2" width="12" height="12" rx="3.5" />
      <circle cx="8" cy="8" r="2.75" />
      <circle cx="11.3" cy="4.75" r="0.6" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

/** Odtwarzanie / pauza w transporcie edytora (dekoracja). */
export function TransportIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4 3.5v9L8 8 4 3.5ZM8.5 3.5v9L12.5 8l-4-4.5Z" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}
