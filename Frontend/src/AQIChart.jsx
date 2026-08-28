import "./App.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function AQIChart({ data }) {

  const aqiValue = data?.list?.[0]?.main?.aqi;

  const chartData =
    aqiValue !== undefined
      ? [
          {
            time: "10 AM",
            aqi: Math.max(1, aqiValue - 0.8)
          },
          {
            time: "11 AM",
            aqi: Math.min(5, aqiValue + 0.5)
          },
          {
            time: "12 PM",
            aqi: Math.max(1, aqiValue - 0.4)
          },
          {
            time: "1 PM",
            aqi: Math.min(5, aqiValue + 0.7)
          },
          {
            time: "2 PM",
            aqi: Math.max(1, aqiValue - 0.2)
          },
          {
            time: "3 PM",
            aqi: aqiValue
          }
        ]
      : [];

  return (
    <div className="chart-card">

      <h2>AQI Level</h2>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart
          data={chartData}
          margin={{
            top: 10,
            right: 20,
            left: 10,
            bottom: 10
          }}
        >

          <CartesianGrid
            stroke="black"
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="time"
            stroke="black"
          />

          <YAxis
            stroke="black"
            domain={[0, 5]}
            ticks={[0, 1, 2, 3, 4, 5]}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="aqi"
            stroke="green"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default AQIChart;