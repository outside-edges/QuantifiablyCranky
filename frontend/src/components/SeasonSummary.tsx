import { SimpleGrid, Stack, Title } from "@mantine/core";

import type { Stats } from "../types/Stats";

import { MeasureCard } from "./MeasureCard";
import { getLocationData } from "../season/seasonLocations";
import { getSeasonParticipationMetrics } from "../season/seasonMetrics";



export function SeasonSummary({ stats } : {stats: Stats[]}) {

  const participationMetrics = getSeasonParticipationMetrics(stats);
  const locationData = getLocationData(stats);
  
  return (
    <Stack gap="sm">
      <Title order={3}>Season Summary</Title>

      <SimpleGrid cols={{ base: 1, sm: 3, lg: 3, xl: 3 }} spacing="lg">

        <MeasureCard
          label="Rides Completed"
          value={participationMetrics.attendedRideCount}
        />
        
        <MeasureCard
          label="Worlds Visited"
          value={locationData.uniqueWorlds.size}
        />

        <MeasureCard
          label="Unique Routes"
          value={locationData.uniqueRoutes.size}
        />

        <MeasureCard
          label="Unique Riders"
          value={participationMetrics.uniqueRiderCount}
        />

        <MeasureCard
          label="Total Attendance"
          value={participationMetrics.totalRideAttendance}
        />

        <MeasureCard
          label="Average Attendance per Ride"
          value={participationMetrics.averageAttendance ?? 0}
        />

      </SimpleGrid>
    </Stack>
  );

}