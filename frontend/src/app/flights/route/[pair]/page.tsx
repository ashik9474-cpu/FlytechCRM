import { FLIGHT_INVENTORY } from "@/lib/flight-inventory";
import { FlightListingClient } from "@/components/FlightListingClient";

export default async function RouteSearchPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const [rawOrigin = "", rawDest = ""] = pair.toUpperCase().split("-");

  const matching = FLIGHT_INVENTORY.filter(
    (f) => f.originCode === rawOrigin && f.destinationCode === rawDest
  );

  return (
    <FlightListingClient
      title={`Route ${rawOrigin} →`}
      highlight={rawDest}
      subtitle="Compare dated fares, baggage allowances, and seat counts across all pre-allocated inventory batches."
      flights={matching}
      groupByRoute={false}
      datePosition="left"
    />
  );
}
