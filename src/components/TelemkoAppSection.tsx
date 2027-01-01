import Image from "next/image";
import { SOFTWARE_APP_CONTENT } from "@/content/softwareApp";

function GooglePlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l.1.1 9.2-9.2v-.2L3.7 2.3l-.1.1z" />
      <path d="M16 15.6l-3.1-3.1v-.2L16 9.2l.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2-.1 0z" opacity="0.85" />
      <path d="M16.1 15.5l-3.2-3.2-9.3 9.3c.4.4 1 .4 1.6.1l10.9-6.2z" opacity="0.7" />
      <path d="M16.1 9.3L5.2 3.1c-.6-.3-1.2-.3-1.6.1l9.3 9.3 3.2-3.2z" opacity="0.95" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.1 1.7-3.2 1.8-3.3-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2-1.5 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.2-.8-2.2-3zM14.3 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z" />
    </svg>
  );
}

export function TelemkoAppSection() {
  return (
    <section
      id="mobile-app"
      className="scroll-mt-24 border-t border-border bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10">
        {/* Left column: copy, modules, download buttons */}
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            {SOFTWARE_APP_CONTENT.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            {SOFTWARE_APP_CONTENT.heading}
          </h2>

          <div className="mt-5 space-y-3.5 text-[15.5px] leading-relaxed text-muted">
            {SOFTWARE_APP_CONTENT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          {/* Download Now buttons */}
          <div className="mt-9">
            <p className="text-sm font-bold text-foreground">
              {SOFTWARE_APP_CONTENT.downloadLabel}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3.5">
              <a
                href={SOFTWARE_APP_CONTENT.googlePlay.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[54px] min-w-[186px] items-center gap-3 rounded-[8px] bg-[#1a1f26] px-5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-lg"
              >
                <GooglePlayIcon />
                <span className="leading-tight">
                  <span className="block text-[9.5px] font-medium uppercase tracking-[0.08em] text-white/75">
                    {SOFTWARE_APP_CONTENT.googlePlay.prefix}
                  </span>
                  <span className="block text-[15px] font-bold">
                    {SOFTWARE_APP_CONTENT.googlePlay.label}
                  </span>
                </span>
              </a>

              <a
                href={SOFTWARE_APP_CONTENT.appStore.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[54px] min-w-[186px] items-center gap-3 rounded-[8px] bg-[#1a1f26] px-5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-lg"
              >
                <AppleIcon />
                <span className="leading-tight">
                  <span className="block text-[9.5px] font-medium tracking-[0.04em] text-white/75">
                    {SOFTWARE_APP_CONTENT.appStore.prefix}
                  </span>
                  <span className="block text-[15px] font-bold">
                    {SOFTWARE_APP_CONTENT.appStore.label}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: clean phone frame preview */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[300px] rounded-[36px] border-[8px] border-[#1a1f26] bg-[#1a1f26] p-2 shadow-[0_30px_70px_-24px_rgba(26,31,38,0.45)]">
            {/* Notch */}
            <div
              className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/20"
              aria-hidden="true"
            />
            <div className="overflow-hidden rounded-[24px] bg-white">
              <div className="bg-navy px-4 py-3.5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-tight text-[#ff7a7f]">
                    {SOFTWARE_APP_CONTENT.previewTitle}
                  </span>
                  <span className="rounded-full bg-brand/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#ff9ea2]">
                    {SOFTWARE_APP_CONTENT.previewStatus}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-white/65">
                  {SOFTWARE_APP_CONTENT.previewSubtitle}
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full bg-surface">
                <Image
                  src={SOFTWARE_APP_CONTENT.previewImage}
                  alt={SOFTWARE_APP_CONTENT.previewImageAlt}
                  fill
                  sizes="284px"
                  className="object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 p-3.5">
                {SOFTWARE_APP_CONTENT.modules.slice(0, 6).map((mod) => (
                  <div
                    key={mod}
                    className="rounded-[6px] border border-border bg-surface px-2.5 py-2 text-[11px] font-semibold text-foreground"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
