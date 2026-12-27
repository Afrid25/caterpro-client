"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Popover } from "@base-ui/react/popover";
import { Bell } from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { ErrorState } from "@/components/shared/ErrorState";
import { Skeleton } from "@/components/shared/Skeletons";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";
import { useApi } from "@/hooks/useApi";
import { apiFetch } from "@/lib/api";
import { formatDateTime } from "@/lib/format";

const MAX_SHOWN_COUNT = 9;

function NotificationItem({ notification, onOpen }) {
  const { title, message, link, isRead, createdAt } = notification;
  return (
    <li>
      <Link
        href={link}
        onClick={() => onOpen(notification)}
        className={cn(
          "block rounded-lg p-3 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
          !isRead && "bg-primary/6"
        )}
      >
        <span className="flex items-start justify-between gap-3">
          <span className={cn("break-words", isRead ? "font-medium" : "font-semibold")}>{title}</span>
          {!isRead && (
            <span className="mt-2 size-2 shrink-0 rounded-full bg-primary">
              <span className="sr-only">Unread</span>
            </span>
          )}
        </span>
        <span className="mt-0.5 block text-sm break-words">{message}</span>
        <span className="mt-1 block text-sm text-muted-foreground">{formatDateTime(createdAt)}</span>
      </Link>
    </li>
  );
}

function NotificationList({ answer: { data, error, isLoading, refetch }, onOpen }) {
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <Skeleton className="h-24" />;
  if (!data.length) {
    return <p className="p-3 text-muted-foreground">Nothing new yet. We tell you here when something changes.</p>;
  }
  return (
    <ul className="grid gap-1">
      {data.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} onOpen={onOpen} />
      ))}
    </ul>
  );
}

/** The newest 20 notifications of the user. Loads on open and when the window gets focus again. */
export function NotificationBell() {
  const { user } = useAccount();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  // The part after # is never sent. It keeps the lists of two accounts in one browser apart.
  const answer = useApi(user ? `/notifications#${user.id}` : null);
  const { meta, refetch } = answer;
  const unreadCount = meta?.unreadCount ?? 0;

  useEffect(() => {
    window.addEventListener("focus", refetch);
    return () => window.removeEventListener("focus", refetch);
  }, [refetch]);

  if (!user) return null;

  async function markRead(path) {
    try {
      await apiFetch(path, { method: "PATCH" });
      refetch();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function handleOpenItem({ id, link, isRead }) {
    setIsOpen(false);
    if (!isRead) await markRead(`/notifications/${id}/read`);
    // A link to the page that is already open loads nothing, so its data would stay old.
    if (link === pathname) window.location.reload();
  }

  function handleOpenChange(isNextOpen) {
    setIsOpen(isNextOpen);
    if (isNextOpen) refetch();
  }

  return (
    <Popover.Root open={isOpen} onOpenChange={handleOpenChange}>
      <Popover.Trigger
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
        className={buttonVariants({ variant: "ghost", size: "icon", className: "relative cursor-pointer rounded-full" })}
      >
        <Bell aria-hidden="true" className="size-5" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground"
          >
            {unreadCount > MAX_SHOWN_COUNT ? `${MAX_SHOWN_COUNT}+` : unreadCount}
          </span>
        )}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="end" sideOffset={8} collisionPadding={16} className="z-50 outline-none">
          <Popover.Popup className="flex max-h-[min(32rem,var(--available-height))] w-96 max-w-[calc(100vw-2rem)] flex-col rounded-xl border bg-popover text-popover-foreground shadow-lg outline-none transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
            <div className="flex min-h-14 items-center justify-between gap-3 border-b px-4 py-1.5">
              <Popover.Title className="font-semibold">Notifications</Popover.Title>
              {unreadCount > 0 && (
                <Button variant="link" className="px-0" onClick={() => markRead("/notifications/read-all")}>
                  Mark all as read
                </Button>
              )}
            </div>
            <div className="min-h-0 overflow-y-auto p-2">
              <NotificationList answer={answer} onOpen={handleOpenItem} />
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
