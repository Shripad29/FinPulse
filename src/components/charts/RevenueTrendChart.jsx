import formatDate from "../../utils/formatDate";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Format revenue values for the Y-axis.

function formatRevenueAxis(value) {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`;
  }

  return `₹${Math.round(value / 1000)}k`;
}

// Receives prepared revenue data from its parent.
function RevenueTrendChart({ data, dateFormat }) {
  return (
    <div className="card p-6">
      <h2 className="heading text-lg font-semibold mb-5">Revenue Trend</h2>

      {/* Makes the chart responsive to its container. */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          {/* Displays horizontal grid lines. */}
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />

          {/* Displays dates on the horizontal axis. */}
          <XAxis
            dataKey="date"
            tickFormatter={(date) => formatDate(date, dateFormat)}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={{ stroke: "#64748b" }}
            tickLine={false}
          />

          {/* Displays revenue values on the vertical axis. */}
          <YAxis
            tickFormatter={formatRevenueAxis}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          {/* Shows data details when hovering over a point. */}
          <Tooltip
            labelFormatter={(date) => formatDate(date, dateFormat)}
            formatter={(value) => [
              `₹${Number(value).toLocaleString("en-IN")}`,
              "Revenue",
            ]}
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "8px",
              color: "#ffffff",
            }}
            labelStyle={{ color: "#ffffff" }}
            itemStyle={{ color: "#93c5fd" }}
          />

          {/* Draws the revenue line using the revenue property. */}
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueTrendChart;
