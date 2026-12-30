import Image from "next/image";
import Link from "next/link";
import { EDITORIAL_CARD_CONTENT } from "@/content/editorialCard";

interface EditorialCardProps {
  id?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel?: string;
  imageMode?: "cover" | "contain-light";
  useEnhancedFilter?: boolean;
  onKnowMore?: () => void;
}

export function EditorialCard({
  id,
  title,
  description,
  image,
  imageAlt,
  href,
  ctaLabel = EDITORIAL_CARD_CONTENT.knowMore,
  imageMode = "cover",
  useEnhancedFilter = false,
  onKnowMore,
}: EditorialCardProps) {
  const isLight = imageMode === "contain-light";

  const imageContent = (
    <Image
      src={image}
      alt={imageAlt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className={
        isLight
          ? "object-contain p-5 transition-transform duration-500 group-hover:scale-105"
          : useEnhancedFilter
            ? "hardware-photo-card object-cover object-center transition-transform duration-500 group-hover:scale-105"
            : "object-cover object-center transition-transform duration-500 group-hover:scale-105"
      }
    />
  );

  const arrowIcon = (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-brand text-white transition-all group-hover:translate-x-0.5 group-hover:bg-brand-hover">
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );

  return (
    <article
      id={id}
      className="group flex scroll-mt-24 flex-col overflow-hidden rounded-[10px] border border-border bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(6,19,43,0.18)]"
    >
      {onKnowMore ? (
        <button
          type="button"
          onClick={onKnowMore}
          aria-label={`View details for ${title}`}
          className={`relative block aspect-[16/10] w-full cursor-pointer overflow-hidden text-left ${
            isLight ? "bg-white" : "bg-[#101827]"
          }`}
        >
          {imageContent}
        </button>
      ) : (
        <Link
          href={href}
          className={`relative block aspect-[16/10] w-full overflow-hidden ${
            isLight ? "bg-white" : "bg-[#101827]"
          }`}
        >
          {imageContent}
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[21px] font-bold leading-snug tracking-[-0.015em] text-foreground">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-muted">
          {description}
        </p>

        <div className="mt-6 pt-1">
          {onKnowMore ? (
            <button
              type="button"
              onClick={onKnowMore}
              className="inline-flex cursor-pointer items-center gap-2.5 text-[14.5px] font-semibold text-foreground transition-colors hover:text-brand-hover"
            >
              <span>{ctaLabel}</span>
              {arrowIcon}
            </button>
          ) : (
            <Link
              href={href}
              className="inline-flex items-center gap-2.5 text-[14.5px] font-semibold text-foreground transition-colors hover:text-brand-hover"
            >
              <span>{ctaLabel}</span>
              {arrowIcon}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
