import { MapPinIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { cityChipClass } from "./cityChipClass";
import { SectionHeader } from "@/shared/ui/SectionHeader";

/**
 * Cities (PD-24): compact wrapping chips, last on the page. A chip opens the
 * city page with its teams across leagues.
 */
export function CityChips({
  cities,
}: {
  cities: { id: string; name: string; to: string }[];
}) {
  return (
    <section aria-label="Cities">
      <SectionHeader title="Cities" />
      <div className="mt-3 flex flex-wrap gap-2">
        {cities.map((city) => (
          <Link key={city.id} to={city.to} className={cityChipClass}>
            <MapPinIcon weight="fill" data-icon="inline-start" />
            {city.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
