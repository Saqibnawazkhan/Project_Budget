"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatPercent, type PhaseCalculations } from "@/lib/calculations";

interface PhaseTableProps {
  phases: PhaseCalculations[];
  currency: string;
}

export function PhaseTable({ phases, currency }: PhaseTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Phase</TableHead>
            <TableHead className="text-right">Planned</TableHead>
            <TableHead className="text-right">Actual</TableHead>
            <TableHead className="text-right">Variance</TableHead>
            <TableHead className="text-right">Variance %</TableHead>
            <TableHead className="text-center">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {phases.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                No phases with cost entries yet
              </TableCell>
            </TableRow>
          ) : (
            phases.map((phase) => (
              <TableRow key={phase.phaseId}>
                <TableCell className="font-medium">{phase.phaseName}</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(phase.plannedCost, currency)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(phase.actualCost, currency)}
                </TableCell>
                <TableCell className={`text-right ${phase.variance > 0 ? 'text-destructive' : phase.variance < 0 ? 'text-green-600' : ''}`}>
                  {phase.variance > 0 ? '+' : ''}{formatCurrency(phase.variance, currency)}
                </TableCell>
                <TableCell className={`text-right ${phase.variance > 0 ? 'text-destructive' : phase.variance < 0 ? 'text-green-600' : ''}`}>
                  {formatPercent(phase.variancePercent)}
                </TableCell>
                <TableCell className="text-center">
                  {phase.variance > 0 ? (
                    <Badge variant="destructive">Over</Badge>
                  ) : phase.variance < 0 ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Under</Badge>
                  ) : (
                    <Badge variant="secondary">On Track</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
