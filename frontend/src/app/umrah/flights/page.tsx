import { FLIGHT_INVENTORY } from "@/lib/flight-inventory";
import { FlightListingClient } from "@/components/FlightListingClient";

export default function UmrahFlightsPage() {
  const rows = FLIGHT_INVENTORY.filter((f) => f.category === "umrah");

  return (
    <FlightListingClient
      title="Umrah"
      highlight="Flights"
      subtitle="Direct and connecting Umrah group seat allocations from Kerala hubs."
      flights={rows}
      groupByRoute
      datePosition="left"
    />
  );
}
