import { FLIGHT_INVENTORY } from "@/lib/flight-inventory";
import { FlightListingClient } from "@/components/FlightListingClient";

export default function DeparturesPage() {
  const upcoming = FLIGHT_INVENTORY.filter((f) => f.inFiveDayWindow);

  return (
    <FlightListingClient
      title="International Flights in"
      highlight="5 Days"
      subtitle="All upcoming international series departures across every hub, with live date-wise fare calendar and filters."
      flights={upcoming}
      groupByRoute
      datePosition="left"
    />
  );
}
