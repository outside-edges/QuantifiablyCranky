import type { Stats } from "../types/Stats";

import { aggregateMetrics } from "../data/aggregations";
import { groupEntries } from "../data/grouping";



// ------------------------------------------------------------
// RIDER SUMMARIES
export function getRiderSummaries(stats: Stats[]) {

  const groupedEntries = Array.from(groupEntries(stats, row => row.rider_id).entries())

  const riderSummaries = groupedEntries.map(([riderId, riderStats]) => ({
    rider_id: riderId,
    ...aggregateMetrics(riderStats),
  }))

  return riderSummaries

}



