import type { Stats } from "../types/Stats";


// ------------------------------------------------------------
// MAIN GROUPING FUNCTION
// ------------------------------------------------------------

export function groupEntries<TKey>(stats: Stats[], keySelector: (row: Stats) => TKey): Map<TKey, Stats[]> {

  const groupedEntries = new Map<TKey, Stats[]>();

  for (const row of stats) {
    const key = keySelector(row);

    if (groupedEntries.has(key)) {
      groupedEntries.get(key)?.push(row);
    }
    else {
      groupedEntries.set(key, [row])
    }
  }

  return groupedEntries;

}



// ------------------------------------------------------------
// SORTING
// ------------------------------------------------------------

export function sortGroupedEntriesById<TValue>(groups: Map<number, TValue>) {

  const sortedEntries = Array.from(groups.entries()).sort(([a], [b]) => a - b);

  return sortedEntries;

}


// function getOrderedRiderGroups(stats: Stats[]) {

//   const groupedEntriesByRider = Array.from(groupEntries(stats, (row) => row.rider_id).entries());

//   const orderedStats = groupedEntriesByRider.sort((a, b) => a[0] - b[0]);

//   return orderedStats;

// }