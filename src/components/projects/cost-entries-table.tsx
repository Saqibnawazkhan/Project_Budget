"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MoreHorizontal, Trash2, Loader2 } from "lucide-react";
import { formatCurrency } from "@/lib/calculations";
import { toast } from "sonner";
import { CostEntry, Phase } from "@prisma/client";

interface CostEntriesTableProps {
  entries: (CostEntry & { phase: Phase })[];
  phases: Phase[];
  currency: string;
  onDelete: () => void;
  disabled?: boolean;
}

const categoryLabels: Record<string, string> = {
  LABOR: "Labor",
  TOOLS: "Tools",
  CLOUD: "Cloud",
  VENDOR: "Vendor",
  MISC: "Misc",
};

export function CostEntriesTable({
  entries,
  phases,
  currency,
  onDelete,
  disabled,
}: CostEntriesTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [filterPhase, setFilterPhase] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");

  const filteredEntries = entries.filter((entry) => {
    if (filterPhase !== "all" && entry.phaseId !== filterPhase) return false;
    if (filterType !== "all" && entry.entryType !== filterType) return false;
    return true;
  });

  const handleDelete = async (id: string) => {
    setDeletingId(id);

    try {
      const response = await fetch(`/api/cost-entries/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to delete entry");
      }

      toast.success("Cost entry deleted");
      onDelete();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="w-48">
          <Select value={filterPhase} onValueChange={setFilterPhase}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by phase" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Phases</SelectItem>
              {phases.map((phase) => (
                <SelectItem key={phase.id} value={phase.id}>
                  {phase.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-48">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="ACTUAL">Actual</SelectItem>
              <SelectItem value="PLANNED">Planned</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Phase</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Notes</TableHead>
              {!disabled && <TableHead className="w-[50px]"></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEntries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={disabled ? 6 : 7} className="text-center text-muted-foreground py-8">
                  No cost entries found
                </TableCell>
              </TableRow>
            ) : (
              filteredEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>
                    {new Date(entry.entryDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{entry.phase.name}</TableCell>
                  <TableCell>
                    <Badge variant={entry.entryType === "ACTUAL" ? "default" : "secondary"}>
                      {entry.entryType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {entry.category ? categoryLabels[entry.category] : "-"}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(entry.amount, currency)}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">
                    {entry.notes || "-"}
                  </TableCell>
                  {!disabled && (
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            {deletingId === entry.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4" />
                            )}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => handleDelete(entry.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
