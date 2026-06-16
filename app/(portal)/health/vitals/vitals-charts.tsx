"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDate } from "@/lib/format";

export function VitalsChart({
  readings,
  unit,
  color = "hsl(var(--chart-1))",
}: {
  readings: { date: string; value: number; secondaryValue?: number }[];
  unit: string;
  color?: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const primaryId = `vital-primary-${rawId}`;
  const secondaryId = `vital-secondary-${rawId}`;
  const secondaryColor = "hsl(var(--chart-3))";
  const hasSecondary = readings.some((r) => r.secondaryValue !== undefined);

  return (
    <ResponsiveContainer width="100%" height={140}>
      <AreaChart data={readings} margin={{ top: 6, right: 4, bottom: 0, left: 4 }}>
        <defs>
          <linearGradient id={primaryId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
          {hasSecondary && (
            <linearGradient id={secondaryId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={secondaryColor} stopOpacity={0.2} />
              <stop offset="100%" stopColor={secondaryColor} stopOpacity={0} />
            </linearGradient>
          )}
        </defs>
        <XAxis dataKey="date" hide />
        <YAxis hide domain={["dataMin - 2", "dataMax + 2"]} />
        <Tooltip
          contentStyle={{
            borderRadius: "0.75rem",
            border: "1px solid hsl(var(--border))",
            background: "hsl(var(--card))",
            color: "hsl(var(--card-foreground))",
            fontSize: 12,
          }}
          labelFormatter={(value) => formatDate(String(value))}
          formatter={(value, name) => [
            `${value} ${unit}`,
            name === "secondaryValue" ? "Diastolic" : hasSecondary ? "Systolic" : "Value",
          ]}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${primaryId})`}
          dot={false}
          activeDot={{ r: 4 }}
        />
        {hasSecondary && (
          <Area
            type="monotone"
            dataKey="secondaryValue"
            stroke={secondaryColor}
            strokeWidth={2}
            fill={`url(#${secondaryId})`}
            dot={false}
            activeDot={{ r: 4 }}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );
}
