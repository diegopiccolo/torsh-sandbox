import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { MONTHLY_DATA, QUARTERLY_DATA } from "../../data/seseba";

interface Props { period: "monthly" | "quarterly" }

export function EvolutionChart({ period }: Props) {
  const data = period === "monthly" ? MONTHLY_DATA : QUARTERLY_DATA;
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#718096", fontFamily: "Nunito" }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 5]} ticks={[1,2,3,4,5]} tick={{ fontSize: 11, fill: "#718096" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontFamily: "Nunito" }}
          formatter={(v) => [`${v} / 5`, "Average Score"]}
        />
        <Bar dataKey="score" fill="#007890" radius={[6,6,0,0]} maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  );
}
