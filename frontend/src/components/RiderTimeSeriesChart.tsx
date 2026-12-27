import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js"

import type { Stats } from "../types/Stats";
import type { RiderMeasure } from "../types/RiderMeasure";

import { Line } from "react-chartjs-2";
import { getTimeSeriesOptions } from "../charts/chartOptions";
import { getRiderTimeSeriesDatasets } from "../charts/chartData";

import { useRiders } from "../context/RiderContext";


ChartJS.register(
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);


export function RiderTimeSeriesChart({
  stats,
  measure,
  yAxisTitle,
  unit
}: {
    stats: Stats[];
    measure: RiderMeasure;
    yAxisTitle: string;
    unit: string
}) {

  const { riderLookup } = useRiders();
  
  const datasets = getRiderTimeSeriesDatasets(stats, measure, riderLookup);
  const options = getTimeSeriesOptions(yAxisTitle, unit);

  return <Line data={{ datasets }} options={options} />;

}