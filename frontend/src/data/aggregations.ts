import { isNumber } from "chart.js/helpers";
import type { Stats } from "../types/Stats";


// ------------------------------------------------------------
// AVERAGES
// ------------------------------------------------------------

// ------------------------------------------------------------
// WEIGHTED AVERAGE 
// Accepts stats and type of measure, and returns avg of that measure weighted by moving time

type WeightableMetric = "cadence_avg" | "power_avg" | "watts_per_kg_avg";

export function weightedAverage(stats: Stats[], metric: WeightableMetric): number | null {

  // accumulators
  let duration = 0;
  let total = 0;

  for (const row of stats) {
    if (isNumber(row[metric]) && isNumber(row.moving_time) && row.moving_time > 0) {
      duration = duration + row.moving_time;
      total = total + (row[metric] * row.moving_time);
    }
  }

  return duration > 0 ? total / duration : null;

}


// ------------------------------------------------------------
// ARITHMETIC MEAN
// Accepts stats and metric type, and returns average

type MeanableMetric = "distance" | "elevation" | "moving_time";

export function arithmeticMean(stats: Stats[], metric: MeanableMetric): number | null {

  // accumulators
  let countableRows = 0;
  let total = 0;

  for (const row of stats) {
    if (isNumber(row[metric])) {
      countableRows = countableRows + 1;
      total = total + row[metric];
    }
  }

  return countableRows > 0 ? (total / countableRows) : null;

}



// ------------------------------------------------------------
// SUM MEASURES
// ------------------------------------------------------------
// sums rider measures that are appropriate to sum
// don't forget parenths on nullish coalescing!

export function sumMeasure(stats: Stats[], key: "distance" | "elevation" | "moving_time") {

  let runningTotal: number | null = null;

  for (const row of stats) {
    if (isNumber(row[key])) {
      runningTotal = (runningTotal ?? 0) + row[key];
    }
  }

  return runningTotal;

}



// ------------------------------------------------------------
// AGGREGATES
// ------------------------------------------------------------
export function aggregateMetrics(stats: Stats[]) {

  const rideCount = stats.length;

  const distance = sumMeasure(stats, "distance");
  const elevation = sumMeasure(stats, "elevation");
  const movingTime = sumMeasure(stats, "moving_time");

  const cadence = weightedAverage(stats, "cadence_avg");
  const power = weightedAverage(stats, "power_avg");
  const wattsPerKg = weightedAverage(stats, "watts_per_kg_avg");

  return {
    rideCount,
    distance,
    elevation,
    movingTime,
    cadence,
    power,
    wattsPerKg
  };

}