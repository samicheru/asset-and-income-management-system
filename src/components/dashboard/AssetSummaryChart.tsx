"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const STATUS_LABELS: Record<string, string> = {
  IN_USE: "In use",
  IN_STORE: "In store",
  UNDER_MAINTENANCE: "Under maintenance",
  DISPOSED: "Disposed",
};

export function AssetSummaryChart({
  data,
}: {
  data: { status: string; count: number }[];
}) {
  const chartData = data.map((d) => ({
    name: STATUS_LABELS[d.status] ?? d.status,
    count: d.count,
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#DFE3DF" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12, fill: "#5B6B65" }}
          axisLine={{ stroke: "#DFE3DF" }}
          tickLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 12, fill: "#5B6B65" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: "1px solid #DFE3DF",
            fontSize: 12,
          }}
        />
        <Bar dataKey="count" fill="#0B4A3D" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
