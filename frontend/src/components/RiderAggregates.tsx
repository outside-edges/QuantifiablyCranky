import { SimpleGrid, Stack, Title } from "@mantine/core";

import { MeasureCard } from "./MeasureCard";

import { formatDuration } from "../utils/formatters";
import { aggregateMetrics } from "../data/aggregations";

import type { Stats } from "../types/Stats";


export function RiderAggregates({ stats }: { stats: Stats[] }) {

  const totals = aggregateMetrics(stats);

  return (
    <Stack gap="sm">
      <Title order={3}>Rider Aggregates</Title>
      <i>For riders with available data</i>

      <SimpleGrid cols={{ base: 1, sm: 3, lg: 4, xl: 7 }} spacing="lg">
      
        <MeasureCard
          label="Collective Distance"
          value={`${totals.distance?.toLocaleString("en-US", {
            maximumFractionDigits: 1
          })} mi`}
        />

        <MeasureCard
          label="Collective Elevation Gain"
          value={`${totals.elevation?.toLocaleString()} ft`}
        />

        <MeasureCard
          label="Collective Riding Time"
          value={formatDuration(totals.movingTime ?? 0)}
        />

      </SimpleGrid>
    </Stack>
  );

}