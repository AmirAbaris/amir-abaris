import type { SVGProps } from "react";

export function DifflyIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  const svgProps = { ...props };
  delete svgProps.strokeWidth;

  return (
    <svg
      viewBox="0 0 10 10"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...svgProps}
    >
      <rect x="1" y="1" width="2" height="8" />
      <rect x="3" y="1" width="4" height="2" />
      <rect x="3" y="7" width="4" height="2" />
      <rect x="7" y="3" width="2" height="4" />
      <rect x="4" y="4" width="2" height="2" opacity="0.42" />
    </svg>
  );
}
