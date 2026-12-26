import type { Stats } from "../types/Stats";

// ------------------------------------------------------------
// WORLDS & ROUTES PRESENT IN STATS

export function getLocationData(stats: Stats[]) {

  const uniqueWorlds = new Set(stats.map(row => row.world_id));

  const uniqueRoutes = new Set(stats.map(row => row.route_id));

  return { uniqueWorlds, uniqueRoutes };

}