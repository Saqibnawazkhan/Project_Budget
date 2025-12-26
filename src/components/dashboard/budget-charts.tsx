"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, type PhaseCalculations } from "@/lib/calculations";
import { CostEntry } from "@prisma/client";

interface BudgetChartsProps {
  phases: PhaseCalculations[];
  costEntries: CostEntry[];
  budgetTotal: number;
  currency: string;
}

export function BudgetCharts({ phases, costEntries, budgetTotal, currency }: BudgetChartsProps) {
  const barChartData = useMemo(() => {
    return phases.map((phase) => ({
      name: phase.phaseName,
      Planned: phase.plannedCost,
      Actual: phase.actualCost,
    }));
  }, [phases]);

  const lineChartData = useMemo(() => {
    const actualEntries = costEntries
      .filter((e) => e.entryType === "ACTUAL")
      .sort((a, b) => new Date(a.entryDate).getTime() - new Date(b.entryDate).getTime());

    if (actualEntries.length === 0) return [];

    let cumulative = 0;
    const dataPoints: { date: string; cumulative: number; budget: number }[] = [];

    actualEntries.forEach((entry) => {
      cumulative += entry.amount;
      const dateStr = new Date(entry.entryDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });

      const existingPoint = dataPoints.find((p) => p.date === dateStr);
      if (existingPoint) {
        existingPoint.cumulative = cumulative;
      } else {
        dataPoints.push({
          date: dateStr,
          cumulative,
          budget: budgetTotal,
        });
      }
    });

    return dataPoints;
  }, [costEntries, budgetTotal]);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Planned vs Actual by Phase</CardTitle>
          <CardDescription>
            Compare planned and actual costs for each SDLC phase
          </CardDescription>
        </CardHeader>
        <CardContent>
          {barChartData.length === 0 ? (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              No cost data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  interval={0}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  tickFormatter={(value) => formatCurrency(value, currency).replace(/\.\d+/, "")}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value), currency)}
                />
                <Legend />
                <Bar dataKey="Planned" fill="#94a3b8" name="Planned" />
                <Bar dataKey="Actual" fill="#3b82f6" name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cumulative Spend Over Time</CardTitle>
          <CardDescription>
            Track actual spending against budget over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          {lineChartData.length === 0 ? (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              No spending data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis
                  tickFormatter={(value) => formatCurrency(value, currency).replace(/\.\d+/, "")}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value), currency)}
                />
                <Legend />
                <ReferenceLine
                  y={budgetTotal}
                  stroke="#ef4444"
                  strokeDasharray="5 5"
                  label={{ value: "Budget", fill: "#ef4444", fontSize: 12 }}
                />
                <Line
                  type="monotone"
                  dataKey="cumulative"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6" }}
                  name="Cumulative Spend"
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
