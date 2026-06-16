"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDate } from "@/lib/format";

const axisTick = { fontSize: 12, fill: "hsl(var(--muted-foreground))" } as const;

export function TrendChart({
  data,
  unit,
  referenceLow,
  referenceHigh,
}: {
  data: { date: string; value: number }[];
  unit?: string;
  referenceLow?: number;
  referenceHigh?: number;
}) {
  const hasReference = referenceLow !== undefined && referenceHigh !== undefined;

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
        <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={(value) => formatDate(String(value), { day: "numeric", month: "short" })}
          tick={axisTick}
          tickLine={false}
          axisLine={{ stroke: "hsl(var(--border))" }}
          minTickGap={16}
        />
        <YAxis
          width={52}
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          domain={["auto", "auto"]}
          label={
            unit
              ? {
                  value: unit,
                  angle: -90,
                  position: "insideLeft",
                  style: { ...axisTick, textAnchor: "middle" },
                }
              : undefined
          }
        />
        {hasReference && (
          <ReferenceArea
            y1={referenceLow}
            y2={referenceHigh}
            fill="hsl(var(--success))"
            fillOpacity={0.12}
            stroke="hsl(var(--success))"
            strokeOpacity={0.25}
          />
        )}
        <Tooltip
          contentStyle={{
            borderRadius: "0.75rem",
            border: "1px solid hsl(var(--border))",
            background: "hsl(var(--card))",
            color: "hsl(var(--card-foreground))",
            fontSize: 12,
          }}
          labelFormatter={(value) => formatDate(String(value))}
          formatter={(value) => [`${value}${unit ? ` ${unit}` : ""}`, "Result"]}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="hsl(var(--chart-1))"
          strokeWidth={2}
          dot={{ r: 3, fill: "hsl(var(--chart-1))", strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
