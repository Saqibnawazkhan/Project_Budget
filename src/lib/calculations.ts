import { CostEntry, Phase } from "@prisma/client";

export interface PhaseWithEntries extends Phase {
  costEntries: CostEntry[];
}

export interface PhaseCalculations {
  phaseId: string;
  phaseName: string;
  plannedCost: number;
  actualCost: number;
  variance: number;
  variancePercent: number | null;
  plannedAllocation: number | null;
}

export interface ProjectCalculations {
  totalPlanned: number;
  totalActual: number;
  variance: number;
  variancePercent: number | null;
  remainingBudget: number;
  overAmount: number;
  budgetUtilization: number;
  isOverBudget: boolean;
  budgetStatus: "IN_BUDGET" | "OVER_BUDGET";
  phases: PhaseCalculations[];
}

export function calculatePhaseMetrics(phase: PhaseWithEntries): PhaseCalculations {
  const plannedCost = phase.costEntries
    .filter((e) => e.entryType === "PLANNED")
    .reduce((sum, e) => sum + e.amount, 0);

  const actualCost = phase.costEntries
    .filter((e) => e.entryType === "ACTUAL")
    .reduce((sum, e) => sum + e.amount, 0);

  const variance = actualCost - plannedCost;
  const variancePercent = plannedCost > 0 ? (variance / plannedCost) * 100 : null;

  return {
    phaseId: phase.id,
    phaseName: phase.name,
    plannedCost,
    actualCost,
    variance,
    variancePercent,
    plannedAllocation: phase.plannedAllocation,
  };
}

export function calculateProjectMetrics(
  budgetTotal: number,
  phases: PhaseWithEntries[]
): ProjectCalculations {
  const phaseMetrics = phases.map(calculatePhaseMetrics);

  const totalPlanned = phaseMetrics.reduce((sum, p) => sum + p.plannedCost, 0);
  const totalActual = phaseMetrics.reduce((sum, p) => sum + p.actualCost, 0);

  const variance = totalActual - budgetTotal;
  const variancePercent = budgetTotal > 0 ? (variance / budgetTotal) * 100 : null;
  const remainingBudget = Math.max(0, budgetTotal - totalActual);
  const overAmount = Math.max(0, totalActual - budgetTotal);
  const budgetUtilization = budgetTotal > 0 ? (totalActual / budgetTotal) * 100 : 0;
  const isOverBudget = totalActual > budgetTotal;

  return {
    totalPlanned,
    totalActual,
    variance,
    variancePercent,
    remainingBudget,
    overAmount,
    budgetUtilization,
    isOverBudget,
    budgetStatus: isOverBudget ? "OVER_BUDGET" : "IN_BUDGET",
    phases: phaseMetrics,
  };
}

export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercent(value: number | null): string {
  if (value === null) return "N/A";
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

export const DEFAULT_PHASES = [
  { name: "Requirements", orderIndex: 0 },
  { name: "Design", orderIndex: 1 },
  { name: "Development", orderIndex: 2 },
  { name: "Testing", orderIndex: 3 },
  { name: "Deployment", orderIndex: 4 },
  { name: "Maintenance", orderIndex: 5 },
];
