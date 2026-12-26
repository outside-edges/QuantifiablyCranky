import type { Stats } from "../types/Stats";
import type { Ride } from "../types/Ride";
import type { Attendance } from "../types/Attendance";

import { getWeekStart, countCalendarWeeks } from "../utils/dates";

import { season } from "./seasonDefinition";


// ------------------------------------------------------------
// SEASON RIDE METRICS
// ------------------------------------------------------------

export function getSeasonRideMetrics(
  rides: Ride[],
  attendance: Attendance[],
  asOfDate: string
) {

  const attendedRideIds = new Set(attendance.map(row => row.ride_id));

  const elapsedEndDate = asOfDate < season.endDate ? asOfDate : season.endDate;

  const completedRides = rides.filter(ride =>
    attendedRideIds.has(ride.ride_id) &&
    ride.date >= season.startDate &&
    ride.date <= elapsedEndDate
  );

  const activeWeeks = new Set(
    completedRides.map(ride =>
      getWeekStart(ride.date, season.weekStartsOn)
    )
  ).size;

  const totalWeeks = countCalendarWeeks(
    season.startDate,
    season.endDate,
    season.weekStartsOn
  );

  const elapsedWeeks = countCalendarWeeks(
    season.startDate,
    elapsedEndDate,
    season.weekStartsOn
  );

  const averageRidesPerWeek = elapsedWeeks > 0 ? completedRides.length / elapsedWeeks : null;
  const averageRidesPerActiveWeek = activeWeeks > 0 ? completedRides.length / activeWeeks : null;

  return {
    totalWeeks,
    elapsedWeeks,
    activeWeeks,
    averageRidesPerWeek,
    averageRidesPerActiveWeek
  };

}


// ------------------------------------------------------------
// SEASON PARTICIPATION METRICS
// ------------------------------------------------------------

export function getSeasonParticipationMetrics(stats: Stats[]) {

  // look through Stats table for list of all riders, with no duplicates
  const uniqueRiderList = new Set(stats.map(row => row.rider_id));
  const uniqueRiderCount = uniqueRiderList.size;


  // look through Stats table for list of all rides, with no duplicates
  const attendedRideList = new Set(stats.map(row => row.ride_id));
  const attendedRideCount = attendedRideList.size;

  const totalRideAttendance = stats.length;

  const averageAttendance = (attendedRideCount > 0 ? totalRideAttendance / attendedRideCount : null);

  return {
    uniqueRiderCount,
    attendedRideCount,
    totalRideAttendance,
    averageAttendance
  };

}