import type { ProjectLogo } from "@/data/project-logos";

/** Decorative line drawing of a project's logo. The line keeps its width at any size. */
export function OutlineLogo({ logo, className }: { logo: ProjectLogo; className?: string }) {
  const draw = (d: string) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />;

  return (
    <svg
      aria-hidden="true"
      viewBox={logo.viewBox}
      preserveAspectRatio="xMinYMid meet"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={"overflow-visible " + (className ?? "")}
    >
      {logo.paths.map(draw)}
      {logo.inner && <g transform={logo.inner.transform}>{logo.inner.paths.map(draw)}</g>}
    </svg>
  );
}
