"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { PackageFilters } from "./PackageFilters";

/** The filters from tablet up: a panel that opens and closes, and a fixed sidebar on desktop. */
export function FilterPanel({ activeCount, ...filterProps }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside aria-label="Filters" className="hidden rounded-xl border bg-card p-4 md:block lg:sticky lg:top-24 lg:self-start">
      <Button
        variant="ghost"
        aria-expanded={isOpen}
        aria-controls="filter-panel"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between lg:hidden"
      >
        {activeCount ? `Filters (${activeCount})` : "Filters"}
        <ChevronDown aria-hidden="true" className={cn("transition-transform motion-reduce:transition-none", isOpen && "rotate-180")} />
      </Button>
      <div id="filter-panel" className={cn("max-lg:mt-4", !isOpen && "max-lg:hidden")}>
        <PackageFilters {...filterProps} idPrefix="panel" />
      </div>
    </aside>
  );
}
