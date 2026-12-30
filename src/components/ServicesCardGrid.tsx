import { EditorialCard } from "./EditorialCard";

const SERVICE_CARDS: {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  useEnhancedFilter?: boolean;
}[] = [
  {
    id: "quality-products",
    title: "Quality Products",
    description:
      "From our software to hardware, all are made by high class Engineers from Europe with 99.8% build quality.",
    image: "/images/thumb.jpg",
    imageAlt: "Precision vehicle hardware inspection and maintenance",
  },
  {
    id: "business-solution",
    title: "Business Solution",
    description:
      "Our business professionals will help you to maximize your business profit through our services.",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician running diagnostic software on a fleet vehicle",
  },
  {
    id: "support-24-7",
    title: "24/7 Support",
    description:
      "We are all about customer service. Get all the support you need wherever and whenever needed.",
    image: "/images/images (1).jpg",
    imageAlt: "Friendly service specialist ready for 24/7 customer support",
  },
  {
    id: "professional-installation",
    title: "Professional Installation",
    description:
      "Trained professionals will install the required hardware in your vehicle.",
    image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
    imageAlt: "Trained professional installing hardware inside a vehicle engine bay",
  },
];

export function ServicesCardGrid() {
  return (
    <section className="bg-surface pt-8 pb-16 lg:pt-10 lg:pb-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {SERVICE_CARDS.map((service) => (
            <EditorialCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              imageAlt={service.imageAlt}
              href="/contact#contact"
              useEnhancedFilter={service.useEnhancedFilter}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
