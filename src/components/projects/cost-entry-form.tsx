"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { costEntrySchema, type CostEntryInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";

interface Phase {
  id: string;
  name: string;
}

interface CostEntryFormProps {
  projectId: string;
  phases: Phase[];
  onSuccess: () => void;
  disabled?: boolean;
}

const categories = [
  { value: "LABOR", label: "Labor" },
  { value: "TOOLS", label: "Tools" },
  { value: "CLOUD", label: "Cloud" },
  { value: "VENDOR", label: "Vendor" },
  { value: "MISC", label: "Miscellaneous" },
];

export function CostEntryForm({ projectId, phases, onSuccess, disabled }: CostEntryFormProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CostEntryInput>({
    resolver: zodResolver(costEntrySchema),
    defaultValues: {
      entryType: "ACTUAL",
      entryDate: new Date(),
    },
  });

  const onSubmit = async (data: CostEntryInput) => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/cost-entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          projectId,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to add cost entry");
      }

      toast.success("Cost entry added successfully");
      reset();
      setOpen(false);
      onSuccess();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button disabled={disabled}>
          <Plus className="mr-2 h-4 w-4" />
          Add Cost Entry
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Cost Entry</DialogTitle>
          <DialogDescription>
            Record a new cost entry for this project
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="phaseId">Phase *</Label>
              <Select onValueChange={(value) => setValue("phaseId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select phase" />
                </SelectTrigger>
                <SelectContent>
                  {phases.map((phase) => (
                    <SelectItem key={phase.id} value={phase.id}>
                      {phase.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.phaseId && (
                <p className="text-sm text-destructive">{errors.phaseId.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="entryType">Type *</Label>
              <Select
                defaultValue="ACTUAL"
                onValueChange={(value) => setValue("entryType", value as "PLANNED" | "ACTUAL")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ACTUAL">Actual</SelectItem>
                  <SelectItem value="PLANNED">Planned</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  {...register("amount", { valueAsNumber: true })}
                />
                {errors.amount && (
                  <p className="text-sm text-destructive">{errors.amount.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="entryDate">Date *</Label>
                <Input
                  id="entryDate"
                  type="date"
                  defaultValue={new Date().toISOString().split("T")[0]}
                  {...register("entryDate", {
                    setValueAs: (v) => new Date(v),
                  })}
                />
                {errors.entryDate && (
                  <p className="text-sm text-destructive">{errors.entryDate.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select onValueChange={(value) => setValue("category", value as CostEntryInput["category"])}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category (optional)" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Input
                id="notes"
                placeholder="Optional notes"
                {...register("notes")}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Entry
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
