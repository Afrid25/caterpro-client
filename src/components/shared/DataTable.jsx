import { cn } from "cn";

/**
 * One table for every list. CSS alone turns it into cards on phones. Text wraps, so every column
 * fits next to the buttons. The roles keep it a table for screen readers in both shapes.
 *
 * `columns`: `{ key, header, render?, align?, isCardTitle? }`. Without `render`, `row[key]` is shown.
 * A column with an empty `header`, such as the actions, gets the full card width.
 * If a table still has to scroll inside its box, that column stays at the right edge.
 */
export function DataTable({ caption, columns, rows, getRowId = (row) => row.id }) {
  return (
    // `relative` keeps the hidden labels inside the box, or they make the whole page scroll.
    <div className="relative md:overflow-x-auto md:rounded-xl md:border md:bg-card md:shadow-card">
      <table role="table" className="block w-full text-left md:table md:border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group md:bg-muted">
          <tr role="row" className="md:table-row">
            {columns.map(({ key, header, align }) => (
              <th
                key={key}
                role="columnheader"
                scope="col"
                className={cn(
                  "px-3 py-3 text-sm font-medium text-muted-foreground xl:px-4",
                  align === "right" && "text-right",
                  !header && "md:sticky md:right-0 md:bg-muted"
                )}
              >
                {header || <span className="sr-only">Actions</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="flex flex-col gap-3 md:table-row-group">
          {rows.map((row) => (
            <tr
              key={getRowId(row)}
              role="row"
              className="flex flex-col gap-2 rounded-xl border bg-card p-4 shadow-card md:table-row md:rounded-none md:border-0 md:border-t md:p-0 md:shadow-none"
            >
              {columns.map((column) => (
                <Cell key={column.key} column={column} row={row} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cell({ column, row }) {
  const { key, header, render, align, isCardTitle } = column;
  const hasLabel = Boolean(header) && !isCardTitle;

  return (
    <td
      role="cell"
      className={cn(
        "min-w-0 md:table-cell md:px-3 md:py-3 xl:px-4 md:align-middle",
        hasLabel && "flex items-start justify-between gap-4",
        isCardTitle && "text-lg font-semibold md:text-base md:font-medium",
        align === "right" && "md:text-right",
        !header && "md:sticky md:right-0 md:bg-background"
      )}
    >
      {hasLabel && (
        <span aria-hidden="true" className="shrink-0 text-sm text-muted-foreground md:hidden">
          {header}
        </span>
      )}
      <div className={cn("min-w-0 break-words", hasLabel && "text-right", align !== "right" && "md:text-left")}>
        {render ? render(row) : row[key]}
      </div>
    </td>
  );
}
