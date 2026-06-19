import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = ["#3B82F6", "#6366F1", "#8B5CF6", "#22C55E", "#F59E0B", "#EF4444"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0B1220]/95 px-4 py-3 backdrop-blur-xl shadow-xl">
      <p className="text-sm font-medium text-white">{payload[0].name}</p>
      <p className="text-xs text-[#CBD5E1]">{payload[0].value}% share</p>
    </div>
  );
};

export default function TechChart({ data = [] }) {
  const chartData = data.length
    ? data
    : [{ name: "Unknown", value: 100 }];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.08)" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => <span className="text-xs text-[#CBD5E1]">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
