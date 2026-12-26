export interface Stats {
  data_id: number;
  ride_id: number;
  date: string;
  world_id: number;
  world: string;
  route_id: number;
  route: string;
  rider_id: number;
  cadence_avg: number | null;
  cadence_max: number | null;
  power_avg: number | null;
  power_weighted: number | null;
  watts_per_kg_avg: number | null;
  watts_per_kg_weighted: number | null;
  distance: number | null;
  elevation: number | null;
  moving_time: number | null;
  speed_avg: number | null;
  ride_type_id: number;
  ride_type: string;
  notes: string | null;
  rider_firstname: string;
  rider_lastname: string;
  rider_nickname: string | null;
}