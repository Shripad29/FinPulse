import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  success: "#16a34a",
  failed: "#dc2626",
  pending: "#d97706",
};

function PaymentStatusChart({ data }) {
  return (
    <div className="card p-6">
      <h2 className="heading text-lg font-semibold mb-5">
        Payment Status Distribution
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={100}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell
                key={entry.status}
                fill={COLORS[entry.status] || "#64748b"}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "8px",
              color: "#ffffff",
            }}
            labelStyle={{ color: "#ffffff" }}
            itemStyle={{ color: "#93c5fd" }}
          />
          <Legend
            wrapperStyle={{
              color: "#94a3b8",
              fontSize: "13px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PaymentStatusChart;
