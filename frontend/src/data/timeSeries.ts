import type { Stats } from "../types/Stats"
import type { RiderMeasure } from "../types/RiderMeasure"
import { groupEntries, sortGroupedEntriesById } from "./grouping"


export function getRiderTimeSeries(stats: Stats[], measureType: RiderMeasure) {

  const groupedEntries = sortGroupedEntriesById(groupEntries(stats, row => row.rider_id));

  const riderEntries = groupedEntries.map(([riderId, riderStats]) => ({
    rider_id: riderId,
    data: riderStats.map(row => ({
      date: new Date(row.date),
      value: row[measureType],
    })).sort((a, b) => a.date.getTime() - b.date.getTime())
  }))

  return riderEntries

}

