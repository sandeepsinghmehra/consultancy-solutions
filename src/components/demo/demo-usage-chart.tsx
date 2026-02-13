"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type UsagePoint = {
  week: string;
  usage: number;
  automation: number;
};

type DemoUsageChartProps = {
  data: UsagePoint[];
};

export function DemoUsageChart({ data }: DemoUsageChartProps) {
  return (
    <div className="h-[290px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -14, bottom: 2 }}>
          <defs>
            <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.48} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="automationGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(129,140,248,0.18)" strokeDasharray="4 6" vertical={false} />
          <XAxis
            dataKey="week"
            tick={{ fill: "#9ca7c2", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#9ca7c2", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={42}
          />
          <Tooltip
            cursor={{ stroke: "rgba(129,140,248,0.35)", strokeWidth: 1 }}
            contentStyle={{
              background: "rgba(12, 21, 48, 0.95)",
              border: "1px solid rgba(129,140,248,0.3)",
              borderRadius: "12px",
              color: "#e2e8f0",
            }}
          />
          <Area
            type="monotone"
            dataKey="usage"
            stroke="#6366f1"
            fillOpacity={1}
            fill="url(#usageGradient)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="automation"
            stroke="#22d3ee"
            fillOpacity={1}
            fill="url(#automationGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
