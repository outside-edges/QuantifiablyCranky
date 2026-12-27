import type { Stats } from "../types/Stats";
import type { RiderMeasure } from "../types/RiderMeasure";
import type { Rider } from "../types/Rider";
import { getRiderTimeSeries } from "../data/timeSeries";
import { riderColors } from "../theme/riderColors";

export function getRiderTimeSeriesDatasets(
  stats: Stats[],
  measure: RiderMeasure,
  riderLookup: Map<number, Rider>
) {

  const riderEntries = getRiderTimeSeries(stats, measure);

  const datasets = riderEntries.map((row) => ({
    label: riderLookup.get(row.rider_id)?.rider_firstname ?? `Rider ${row.rider_id}`,
    borderColor: riderColors[row.rider_id],
    backgroundColor: riderColors[row.rider_id],
    data: row.data.map((data) => ({
      x: data.date.getTime(),
      y: data.value
    })),
  }));

  console.log(datasets);
  return datasets;

}