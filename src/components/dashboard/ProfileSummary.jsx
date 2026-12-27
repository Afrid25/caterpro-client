import { UserAvatar } from "@/components/layout/UserAvatar";
import { cn } from "cn";

const ROLE_NAMES = { customer: "Customer", manager: "Manager", admin: "Admin" };

/** Photo, name and role. `textClassName` can hide the text where only the photo fits. */
export function ProfileSummary({ user, textClassName }) {
  return (
    <div className="flex items-center gap-3">
      <span className="shrink-0">
        <UserAvatar user={user} />
      </span>
      <div className={cn("min-w-0", textClassName)}>
        <p className="truncate font-semibold">{user.name}</p>
        <p className="text-sm text-muted-foreground">{ROLE_NAMES[user.role]}</p>
      </div>
    </div>
  );
}
