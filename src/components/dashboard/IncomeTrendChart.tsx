"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { formatCurrency } from "@/lib/utils";

export function IncomeTrendChart({
  data,
}: {
  data: { month: string; amount: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C89B3C" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#C89B3C" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#DFE3DF" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12, fill: "#5B6B65" }}
          axisLine={{ stroke: "#DFE3DF" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#5B6B65" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${Math.round(v / 1000)}k`}
        />
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
          contentStyle={{ borderRadius: 8, border: "1px solid #DFE3DF", fontSize: 12 }}
        />
        <Area
          type="monotone"
          dataKey="amount"
          stroke="#A87F2C"
          strokeWidth={2}
          fill="url(#incomeFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
