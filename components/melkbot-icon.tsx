import type { SVGProps } from "react";

export function MelkbotIcon({
  className,
  strokeWidth = 1.8,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3.5 11.5L12 4.5L20.5 11.5" />
      <path d="M5.5 18.5L12 13L18.5 18.5" />
    </svg>
  );
}
