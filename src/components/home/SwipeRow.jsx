import { cn } from "cn";

/**
 * A row to swipe on phones, with the next card partly visible, and a grid from tablet up.
 * Plain CSS scrolling: no slider and no JavaScript. `relative` keeps screen-reader text
 * inside the row, or it would widen the page. `className` sets the grid columns.
 */
export function SwipeRow({ label, className, children }) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none] md:mx-0 md:grid md:gap-5 md:overflow-visible md:p-0 [&>li]:shrink-0 [&>li]:snap-start",
        className
      )}
    >
      {children}
    </ul>
  );
}
