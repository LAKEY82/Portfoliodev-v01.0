import { solutions } from "@/data/portfolio";

/**
 * Steady, endless strip of the product types I build. Pure CSS (see `.solutions-*` in index.css):
 * two identical copies slide by exactly one copy's width, so the loop has no visible seam.
 * Pauses on hover; with reduced motion it becomes a static, wrapped list.
 */
export function SolutionsCarousel() {
  const list = (copy: number) => (
    <ul key={copy} aria-hidden={copy > 0 || undefined} className="solutions-list type-display">
      {solutions.map((item) => (
        <li key={item} className="flex shrink-0 items-center whitespace-nowrap">
          <span className="transition-colors duration-300 hover:text-accent-ink">{item}</span>
          <span aria-hidden="true" className="mx-6 h-[0.8em] w-0.5 rotate-[18deg] bg-accent-ink md:mx-10" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="What I build" className="solutions border-y border-line py-6 md:py-8">
      <div className="solutions-track">
        {list(0)}
        {list(1)}
      </div>
    </section>
  );
}
