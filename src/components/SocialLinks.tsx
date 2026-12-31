import {
  FOOTER_LABELS,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from "@/content/footer";

function SocialIcon({
  id,
  size = 16,
}: {
  id: SocialLinkItem["id"];
  size?: number;
}) {
  switch (id) {
    case "facebook":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.9 8.5H3.6V20h3.3V8.5zM5.2 3.5a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.4 13.4c0-3.4-1.8-5.1-4.3-5.1-1.9 0-2.8 1-3.3 1.8V8.5H9.6V20h3.3v-6.1c0-1.6.3-3.1 2.2-3.1 1.9 0 1.9 1.8 1.9 3.2V20h3.4v-6.6z" />
        </svg>
      );
  }
}

interface SocialLinksProps {
  className?: string;
  variant?: "compact" | "cards";
}

export function SocialLinks({
  className = "",
  variant = "compact",
}: SocialLinksProps) {
  if (variant === "cards") {
    return (
      <div className={className} aria-label={FOOTER_LABELS.socialNavAriaLabel}>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a7f]">
          {FOOTER_LABELS.connectHeading}
        </p>

        <div className="mt-3.5 grid max-w-md grid-cols-1 gap-2.5 sm:grid-cols-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} — ${social.handle}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[8px] border border-white/15 bg-white/[0.05] p-3.5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-hover/80 hover:bg-white/[0.1] hover:shadow-[0_14px_30px_-14px_rgba(227,27,35,0.5)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-white/10 text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white">
                  <SocialIcon id={social.id} size={16} />
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff7a7f]"
                >
                  <path
                    d="M5 11L11 5M6.5 5H11v4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="mt-3">
                <p className="text-[13.5px] font-bold leading-tight text-white transition-colors group-hover:text-white">
                  {social.label}
                </p>
                <p className="mt-0.5 truncate text-[11.5px] text-white/60 transition-colors group-hover:text-white/80">
                  {social.handle}
                </p>
              </div>

              {/* Sliding bottom accent bar */}
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2.5 ${className}`}
      aria-label={FOOTER_LABELS.socialNavAriaLabel}
    >
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={`${social.label} (${social.handle})`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-white/20 bg-white/5 text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-hover hover:bg-brand-hover hover:text-white"
        >
          <SocialIcon id={social.id} />
        </a>
      ))}
    </div>
  );
}
