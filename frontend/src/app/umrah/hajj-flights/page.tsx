import { FLIGHT_INVENTORY } from "@/lib/flight-inventory";
import { FlightListingClient } from "@/components/FlightListingClient";

export default function HajjFlightsPage() {
  const rows = FLIGHT_INVENTORY.filter((f) => f.category === "hajj");

  return (
    <FlightListingClient
      title="Hajj"
      highlight="Flights"
      subtitle="Seasonal Hajj charter and group departure allocations."
      flights={rows}
      groupByRoute
      datePosition="left"
    />
  );
}
