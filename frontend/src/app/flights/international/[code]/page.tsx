import { AIRPORT_MAP, FLIGHT_INVENTORY } from "@/lib/flight-inventory";
import { FlightListingClient } from "@/components/FlightListingClient";

export default async function InternationalDestinationPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const upperCode = code.toUpperCase();
  const airport = AIRPORT_MAP[upperCode];
  const matching = FLIGHT_INVENTORY.filter(
    (f) => f.category === "international" && f.destinationCode === upperCode
  );

  return (
    <FlightListingClient
      title={airport ? `Flights to ${airport.city}` : "Flights to"}
      highlight={`(${upperCode})`}
      subtitle={
        airport
          ? `${airport.name}, ${airport.country} — grouped by departure airport. No prior origin or date entry required.`
          : "Grouped by departure airport."
      }
      flights={matching}
      groupByRoute
      datePosition="left"
    />
  );
}
