import { cn } from "cn";
import { controlStyles } from "@/components/shared/FormField";
import { SORT_OPTIONS } from "./packageQuery";

export function SortSelect({ value, onChange }) {
  return (
    <div className="shrink-0">
      <label htmlFor="package-sort" className="sr-only">
        Sort packages
      </label>
      <select
        id="package-sort"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(controlStyles, "h-11")}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
