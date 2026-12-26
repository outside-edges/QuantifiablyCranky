export interface Ride {
  ride_id: number;
  date: string;
  time: string;
  route_id: number | null;
  ride_type_id: number;
  world: string | null;
  route: string | null;
  ride_type: string;
}