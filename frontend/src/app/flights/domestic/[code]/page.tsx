import { AIRPORT_MAP, FLIGHT_INVENTORY } from "@/lib/flight-inventory";
import { FlightListingClient } from "@/components/FlightListingClient";

export default async function DomesticDestinationPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const upperCode = code.toUpperCase();
  const airport = AIRPORT_MAP[upperCode];
  const matching = FLIGHT_INVENTORY.filter(
    (f) => f.category === "domestic" && f.destinationCode === upperCode
  );

  return (
    <FlightListingClient
      title={airport ? `Domestic Flights to ${airport.city}` : "Domestic Flights to"}
      highlight={`(${upperCode})`}
      subtitle={airport ? `${airport.name}, India — grouped by departure airport.` : undefined}
      flights={matching}
      groupByRoute
      datePosition="left"
    />
  );
}
