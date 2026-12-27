import { riderColors } from "../theme/riderColors";
import type { Stats } from "../types/Stats";

import { getRiderSummaries } from "../season/seasonRiderData";
import { formatDuration } from "../utils/formatters";

import { useRiders } from "../context/RiderContext";

import { Table, Group, Box } from "@mantine/core";



export function RiderSummaryTable({ stats }: { stats: Stats[] }) {

  const { riderLookup } = useRiders();
  
  const summaries = getRiderSummaries(stats);

  return (

    <Table highlightOnHover verticalSpacing="sm" horizontalSpacing="md">

      <Table.Thead>
        <	Table.Tr>
          <Table.Th>Rider</Table.Th>
          <Table.Th>Rides</Table.Th>
          <Table.Th>Distance (mi)</Table.Th>
          <Table.Th>Elevation (ft)</Table.Th>
          <Table.Th>Moving time</Table.Th>
          <Table.Th>Avg cadence (rpm)</Table.Th>
          <Table.Th>Avg power (W)</Table.Th>
          <Table.Th>Avg W/kg</Table.Th>
        </	Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {summaries.map(rider => (
          <Table.Tr key={rider.rider_id}>
            <Table.Th>
              <Group gap="xs" wrap="nowrap">
                <Box
                  w={10}
                  h={10}
                  bg={riderColors[rider.rider_id] ?? "#94a3b8"}
                  style={{ borderRadius: "50%" }}
                />
                {riderLookup.get(rider.rider_id)?.rider_firstname ?? `Rider ${rider.rider_id}`}
              </Group>
            </Table.Th>

            <Table.Th>{rider.rideCount}</Table.Th>
            <Table.Th>{rider.distance?.toFixed(1)}</Table.Th>
            <Table.Th>{rider.elevation?.toLocaleString()}</Table.Th>
            <Table.Th>{rider.movingTime == null ? "—" : formatDuration(rider.movingTime)}</Table.Th>
            <Table.Th>{rider.cadence?.toFixed(1) ?? "—"}</Table.Th>
            <Table.Th>{rider.power?.toFixed(0) ?? "—"}</Table.Th>
            <Table.Th>{rider.wattsPerKg?.toFixed(2) ?? "—"}</Table.Th>
          </Table.Tr>
        ))}
      </Table.Tbody>

    </Table>

  )
}