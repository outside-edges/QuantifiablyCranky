import type { Stats } from "../types/Stats";
import type { RiderMeasure } from "../types/RiderMeasure";
import { getRiderTimeSeries } from "../data/timeSeries";


export function getRiderTimeSeriesDatasets(
  stats: Stats[],
  measure: RiderMeasure
) {

  const riderEntries = getRiderTimeSeries(stats, measure);

  const datasets = riderEntries.map((row) => ({
    label: row.rider_id.toString(),
    data: row.data.map((data) => ({
      x: data.date.getTime(),
      y: data.value
    }))
  }));

  return datasets;

}