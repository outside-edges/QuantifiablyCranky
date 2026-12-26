// Chart.js imports
import type { ChartOptions } from "chart.js";
import { Chart as ChartJS } from "chart.js";

// QC imports
import { formatDate } from "../utils/formatters";


// --------------------------------------------------
// CHART DEFAULTS
// --------------------------------------------------
ChartJS.defaults.responsive = true;
ChartJS.defaults.color = "#cbdfe1";
ChartJS.defaults.font.family = "inherit";

// ChartJS.defaults.plugins.legend.position = "bottom";

ChartJS.defaults.scale.grid.display = false;



// --------------------------------------------------
// CHART FUNCTIONS
// --------------------------------------------------
export function getTimeSeriesOptions(
  yAxisTitle: string,
  unit: string
): ChartOptions<"line"> {
  return {
    scales: {
      x: {
        type: "linear",
        bounds: "data",
        ticks: {
          callback: value => formatDate(value)
        }
      },
      y: {
        title: {
          display: true,
          text: yAxisTitle
        }
      }
    },
    plugins: {
      tooltip: {
        callbacks: {
          title: items => formatDate(items[0].parsed.x!),
          label: context =>
            `${context.dataset.label}: ${context.parsed.y} ${unit}`
        }
      }
    },
    spanGaps: false
  };
}