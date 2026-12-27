import { siteConfig } from "@/config/site";

// lucide has no brand icons, so the logos are drawn here.
const socials = [
  {
    key: "facebook",
    label: "Facebook",
    path: "M14 8.5h2.5V5H14c-2.5 0-4 1.6-4 4v2H7.5v3.5H10V22h3.5v-7.5h2.7l.6-3.5h-3.3V9.2c0-.5.2-.7.5-.7Z",
  },
  {
    key: "instagram",
    label: "Instagram",
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
  {
    key: "x",
    label: "X",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
  },
];

const iconClass =
  "flex size-11 items-center justify-center rounded-full border border-background/30";

function SocialIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      className="size-5"
    >
      <path d={path} />
    </svg>
  );
}

/** Without a real address in the config, the logo is shown but is not a link. */
export function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {socials.map(({ key, label, path }) => {
        const href = siteConfig.social[key];
        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${label}`}
                className={`${iconClass} outline-none transition-colors duration-200 hover:bg-background hover:text-foreground focus-visible:ring-3 focus-visible:ring-background`}
              >
                <SocialIcon path={path} />
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${label}, link not added yet`}
                title={`${label}: link not added yet`}
                className={iconClass}
              >
                <SocialIcon path={path} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
