import Image from "next/image";
import Link from "next/link";
import { GET_IN_TOUCH_BANNER_CONTENT } from "@/content/getInTouchBanner";

interface GetInTouchBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function GetInTouchBanner({
  eyebrow = GET_IN_TOUCH_BANNER_CONTENT.getInTouch,
  title = GET_IN_TOUCH_BANNER_CONTENT.haveQuestionsAboutYourFleetOr,
  description = GET_IN_TOUCH_BANNER_CONTENT.reachOutToOurSpecialistsForEuropean,
  buttonLabel = GET_IN_TOUCH_BANNER_CONTENT.getInTouch,
  buttonHref = GET_IN_TOUCH_BANNER_CONTENT.contactContact,
}: GetInTouchBannerProps) {
  return (
    <section
      aria-label={GET_IN_TOUCH_BANNER_CONTENT.getInTouch}
      className="relative isolate overflow-hidden border-t border-white/10 bg-navy py-16 text-white lg:py-20"
    >
      <Image
        src={GET_IN_TOUCH_BANNER_CONTENT.imagesImagesJpg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-[0.14] mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1b2027]/95 via-[#252b34]/90 to-[#361c1e]/88"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a7f]">
            {eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/75">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
            <a
              href={GET_IN_TOUCH_BANNER_CONTENT.mailtoInfoTelemkoCom}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[#ff7a7f]">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{GET_IN_TOUCH_BANNER_CONTENT.infoTelemkoCom}</span>
            </a>
            <a
              href={GET_IN_TOUCH_BANNER_CONTENT.tel9779876543210}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[#ff7a7f]">
                <path
                  d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{GET_IN_TOUCH_BANNER_CONTENT.v9779876543210}</span>
            </a>
          </div>
        </div>

        <Link
          href={buttonHref}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-[5px] bg-brand px-8 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
