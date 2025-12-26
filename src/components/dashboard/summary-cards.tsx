"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, TrendingDown, PieChart, AlertTriangle } from "lucide-react";
import { formatCurrency, formatPercent, type ProjectCalculations } from "@/lib/calculations";

interface SummaryCardsProps {
  metrics: ProjectCalculations;
  currency: string;
}

export function SummaryCards({ metrics, currency }: SummaryCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(metrics.totalPlanned > 0 ? metrics.totalPlanned : (metrics.totalActual + metrics.remainingBudget), currency)}
          </div>
          <p className="text-xs text-muted-foreground">
            Allocated project budget
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          <TrendingDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(metrics.totalActual, currency)}
          </div>
          <p className="text-xs text-muted-foreground">
            Actual costs incurred
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            {metrics.isOverBudget ? "Over Budget" : "Remaining"}
          </CardTitle>
          {metrics.isOverBudget ? (
            <AlertTriangle className="h-4 w-4 text-destructive" />
          ) : (
            <TrendingUp className="h-4 w-4 text-green-600" />
          )}
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${metrics.isOverBudget ? 'text-destructive' : 'text-green-600'}`}>
            {metrics.isOverBudget
              ? `-${formatCurrency(metrics.overAmount, currency)}`
              : formatCurrency(metrics.remainingBudget, currency)}
          </div>
          <p className="text-xs text-muted-foreground">
            {metrics.isOverBudget ? "Amount over budget" : "Available budget"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Budget Status</CardTitle>
          <PieChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Badge
              variant={metrics.isOverBudget ? "destructive" : "default"}
              className={!metrics.isOverBudget ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}
            >
              {metrics.isOverBudget ? "Over Budget" : "In Budget"}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {metrics.budgetUtilization.toFixed(1)}% utilized
            {metrics.variancePercent !== null && (
              <span className={metrics.variance > 0 ? "text-destructive" : "text-green-600"}>
                {" "}({formatPercent(metrics.variancePercent)} variance)
              </span>
            )}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
