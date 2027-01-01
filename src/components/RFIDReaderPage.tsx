import Image from "next/image";
import { ACCESSORIES_DATA } from "@/content/accessories";
import Link from "next/link";

interface AccessoryCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

function AccessoryCard({ id, name, description, image, imageAlt }: AccessoryCardProps) {
  return (
    <div
      key={id}
      className="group relative h-64 w-full rounded-lg overflow-hidden border border-border bg-surface transition-all duration-300 hover:border-brand/50 hover:shadow-sm"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        style={{ objectFit: "cover" }}
      />

      <div className="absolute inset-0 p-4 flex flex-col justify-end">
        <h3 className="text-sm font-semibold text-foreground truncate line-clamp-2">{name}</h3>
        <p className="mt-2 text-[13px] text-muted line-clamp-2 flex-1">{description}</p>
        <div className="mt-2">
          <Link
            href={`/products/accessories/${id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            Read more
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RFIDReaderPage() {
  const rfidReader = ACCESSORIES_DATA.find(
    (item) => item.id === "rfid-driver-id-reader"
  );

  if (!rfidReader) {
    return null;
  }

  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1_2] gap-12 items-center">
          {/* Left: Product photo */}
          <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-border">
            <Image
              src={rfidReader.image}
              alt={rfidReader.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Right: Description and newsletter cards */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand mb-3">
              Accessories
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground mb-4">
              {rfidReader.name}
            </h1>
            <p className="text-[15px] leading-relaxed text-muted mb-6">
              {rfidReader.description}
            </p>

            {/* Newsletter-style cards section */}
            <p className="text-[14px] font-medium text-foreground mb-4">Related Accessories</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ACCESSORIES_DATA
                .filter((item) => item.id !== "rfid-driver-id-reader")
                .map((item) => (
                  <AccessoryCard
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    description={item.description}
                    image={item.image}
                    imageAlt={item.imageAlt}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}