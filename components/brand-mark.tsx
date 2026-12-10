export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="2" width="4" height="2" fill="currentColor" />
      <rect x="2" y="4" width="2" height="10" fill="currentColor" />
      <rect x="8" y="4" width="2" height="10" fill="currentColor" />
      <rect x="4" y="8" width="4" height="2" fill="currentColor" />
      <rect x="12" y="12" width="2" height="2" fill="currentColor" />
    </svg>
  );
}
