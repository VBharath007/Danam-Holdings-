import ServiceCard from "./ServiceCard";
import type { Service } from "../data/company";

interface Props {
  services: Service[];
}

export default function ServicesShowcase({ services }: Props) {
  return (
    <div className="mt-10">
      {/* Grid of Service Cards with Short, High-Impact Highlights for Home Page */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const displayItems = s.homeHighlights || s.items.slice(0, 3);
          const remainingCount = s.items.length > displayItems.length ? s.items.length - displayItems.length : 0;

          return (
            <ServiceCard
              key={s.title}
              index={i}
              title={s.title}
              desc={s.desc}
              items={displayItems}
              moreCount={remainingCount > 0 ? remainingCount : undefined}
              linkTo={s.slug ? `/services#${s.slug}` : "/services"}
            />
          );
        })}
      </div>
    </div>
  );
}
