import { cn } from "cn";

/** Two cards per row on phones, four on a wide screen. `className` changes the columns. */
export function StatGrid({ className, children }) {
  return <div className={cn("grid grid-cols-2 gap-3 xl:grid-cols-4", className)}>{children}</div>;
}

/** For five cards. The last one takes the free space of its row. */
export const FIVE_CARDS = "md:grid-cols-3 xl:grid-cols-5 *:last:col-span-2 xl:*:last:col-span-1";
