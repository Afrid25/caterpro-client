import { Avatar } from "@base-ui/react/avatar";
import { getCloudinaryUrl, isCloudinaryUrl } from "@/lib/cloudinary";

// The circle is 40px wide. Sharp screens need more pixels.
const PHOTO_WIDTH = 96;

function getPhotoUrl(src) {
  return isCloudinaryUrl(src) ? getCloudinaryUrl({ src, width: PHOTO_WIDTH }) : src;
}

function getInitials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words.at(-1)] : words;
  return picked.map((word) => Array.from(word)[0].toUpperCase()).join("");
}

export function UserAvatar({ user }) {
  return (
    <Avatar.Root className="inline-flex size-10 items-center justify-center overflow-hidden rounded-full border bg-muted text-foreground text-sm font-semibold select-none">
      {user.image && (
        <Avatar.Image src={getPhotoUrl(user.image)} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
      )}
      <Avatar.Fallback>{getInitials(user.name)}</Avatar.Fallback>
    </Avatar.Root>
  );
}
