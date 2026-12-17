import formatDate from "../../utils/formatDate";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Displays the number of transactions processed each day.
function TransactionVolumeChart({ data, dateFormat }) {
  return (
    <div className="card p-6">
      <h2 className="heading text-lg font-semibold mb-5">Transaction Volume</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />

          <XAxis
            dataKey="date"
            tickFormatter={(date) => formatDate(date, dateFormat)}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={{ stroke: "#64748b" }}
            tickLine={false}
          />

          <YAxis
            allowDecimals={false}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            labelFormatter={(date) => formatDate(date, dateFormat)}
            cursor={false}
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "8px",
              color: "#ffffff",
            }}
            labelStyle={{ color: "#ffffff" }}
            itemStyle={{ color: "#93c5fd" }}
          />

          <Bar dataKey="transactions" fill="#2563eb" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TransactionVolumeChart;
