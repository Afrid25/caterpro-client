import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDateTime } from "@/lib/format";

/** The issues of a booking, newest first. `renderAction(issue)` draws the button of an open one. */
export function IssueList({ issues, renderAction }) {
  if (!issues.length) return null;

  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <h2 className="text-lg font-semibold">Reported issues</h2>
      <ul className="mt-2 divide-y">
        {issues.toReversed().map((issue) => (
          <li key={issue.id} className="grid gap-3 py-4 last:pb-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <StatusBadge status={issue.status} />
              <p className="text-sm text-muted-foreground">{formatDateTime(issue.createdAt)}</p>
            </div>
            <p className="break-words whitespace-pre-line">{issue.message}</p>
            {issue.status === "resolved" ? (
              <div className="rounded-lg bg-muted p-3">
                <p className="text-sm text-muted-foreground">Answer from CaterPro, {formatDateTime(issue.resolvedAt)}</p>
                <p className="mt-1 break-words whitespace-pre-line">{issue.note}</p>
              </div>
            ) : (
              renderAction && <div>{renderAction(issue)}</div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
