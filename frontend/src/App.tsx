import "./App.css"

import { useData } from "./hooks/useData";
import { getStats, getRides, getRiders } from "./services/api";

import { RiderSummaryTable } from "./components/RiderSummaryTable";
import { RiderTimeSeriesChart } from "./components/RiderTimeSeriesChart";
import { SeasonSummary } from "./components/SeasonSummary";
import { RiderAggregates } from "./components/RiderAggregates";

import { getTodayDate } from "./utils/dates";

import { AppShell, Title, SimpleGrid, Paper, Stack, Text } from "@mantine/core";

import { AppHeader } from "./components/layout/AppHeader";

function App() {

  const stats = useData(getStats).data;
  


  // const rides = useData(getRides).data;


  return (
    <>
      <AppShell header={{ height: 120 }} padding="lg">

        <AppHeader />

        <AppShell.Main>

          <Stack gap="xl">

            <SeasonSummary stats={stats} />

            <RiderAggregates stats={stats} />
            
            <Stack gap="sm">
              <Title order={2}>Rider Overview</Title>
              <Text><i>Data is from club virtual rides only, and does not include warmups, cooldowns, or other virtual rides outside of the club program.</i></Text>
              <Paper withBorder p="lg">
                <RiderSummaryTable stats={stats} />
              </Paper>
            </Stack>
          

            <SimpleGrid cols={{ base: 1, sm: 1, lg: 2, xl: 2 }} spacing="lg">
             
              <Paper withBorder p="lg">
                <RiderTimeSeriesChart
                  stats={stats}
                  measure="cadence_avg"
                  yAxisTitle="Average Cadence (rpm)"
                  unit="rpm"
                />
              </Paper>

              <Paper withBorder p="lg">
                <RiderTimeSeriesChart
                  stats={stats}
                  measure="power_avg"
                  yAxisTitle="Average Power (W)"
                  unit="watts"
                />
              </Paper>

            </SimpleGrid>

          
          </Stack>

          
        </AppShell.Main>

      </AppShell>

    </>
  );
}

export default App;