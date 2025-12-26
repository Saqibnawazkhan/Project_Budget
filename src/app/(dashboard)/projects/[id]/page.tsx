"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Loader2, CheckCircle, Settings, BarChart3, FileText, List } from "lucide-react";
import { toast } from "sonner";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { PhaseTable } from "@/components/dashboard/phase-table";
import { BudgetCharts } from "@/components/dashboard/budget-charts";
import { CostEntryForm } from "@/components/projects/cost-entry-form";
import { CostEntriesTable } from "@/components/projects/cost-entries-table";
import { calculateProjectMetrics, formatCurrency, type PhaseWithEntries } from "@/lib/calculations";
import { CostEntry, Phase } from "@prisma/client";

interface Project {
  id: string;
  name: string;
  description: string | null;
  budgetTotal: number;
  currency: string;
  status: "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED";
  startDate: string | null;
  endDate: string | null;
  completedAt: string | null;
  createdAt: string;
  phases: (Phase & { costEntries: CostEntry[] })[];
  costEntries: (CostEntry & { phase: Phase })[];
}

const statusColors = {
  DRAFT: "bg-gray-100 text-gray-800",
  ACTIVE: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
  ARCHIVED: "bg-yellow-100 text-yellow-800",
};

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const [completeDialogOpen, setCompleteDialogOpen] = useState(false);

  const fetchProject = useCallback(async () => {
    try {
      const response = await fetch(`/api/projects/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setProject(data);
      } else if (response.status === 404) {
        router.push("/projects");
      }
    } catch (error) {
      console.error("Error fetching project:", error);
    } finally {
      setIsLoading(false);
    }
  }, [params.id, router]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  const handleComplete = async () => {
    setIsCompleting(true);

    try {
      const response = await fetch(`/api/projects/${params.id}/complete`, {
        method: "POST",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to complete project");
      }

      toast.success("Project marked as completed");
      setCompleteDialogOpen(false);
      fetchProject();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsCompleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!project) {
    return null;
  }

  const metrics = calculateProjectMetrics(
    project.budgetTotal,
    project.phases as PhaseWithEntries[]
  );
  const isCompleted = project.status === "COMPLETED";

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
              <Badge className={statusColors[project.status]} variant="secondary">
                {project.status}
              </Badge>
            </div>
            {project.description && (
              <p className="text-muted-foreground mt-1">{project.description}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CostEntryForm
            projectId={project.id}
            phases={project.phases}
            onSuccess={fetchProject}
            disabled={isCompleted}
          />
          {!isCompleted && (
            <Dialog open={completeDialogOpen} onOpenChange={setCompleteDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Complete Project
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Complete Project</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to mark this project as completed? This will lock all cost entries and prevent further modifications.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <div className="rounded-lg bg-muted p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Final Budget</span>
                      <span className="font-medium">{formatCurrency(project.budgetTotal, project.currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Spent</span>
                      <span className="font-medium">{formatCurrency(metrics.totalActual, project.currency)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {metrics.isOverBudget ? "Over Budget" : "Under Budget"}
                      </span>
                      <span className={`font-medium ${metrics.isOverBudget ? 'text-destructive' : 'text-green-600'}`}>
                        {metrics.isOverBudget
                          ? `-${formatCurrency(metrics.overAmount, project.currency)}`
                          : formatCurrency(metrics.remainingBudget, project.currency)}
                      </span>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCompleteDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleComplete} disabled={isCompleting}>
                    {isCompleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Complete Project
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {isCompleted && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-4">
            <div className="flex items-center gap-2 text-green-800">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">
                Project completed on {new Date(project.completedAt!).toLocaleDateString()}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      <SummaryCards metrics={metrics} currency={project.currency} />

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">
            <BarChart3 className="h-4 w-4 mr-2" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="entries">
            <List className="h-4 w-4 mr-2" />
            Cost Entries
          </TabsTrigger>
          <TabsTrigger value="phases">
            <Settings className="h-4 w-4 mr-2" />
            Phases
          </TabsTrigger>
          {isCompleted && (
            <TabsTrigger value="report">
              <FileText className="h-4 w-4 mr-2" />
              Final Report
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <BudgetCharts
            phases={metrics.phases}
            costEntries={project.costEntries}
            budgetTotal={project.budgetTotal}
            currency={project.currency}
          />

          <Card>
            <CardHeader>
              <CardTitle>Phase Breakdown</CardTitle>
              <CardDescription>
                Planned vs actual costs for each SDLC phase
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PhaseTable phases={metrics.phases} currency={project.currency} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="entries">
          <Card>
            <CardHeader>
              <CardTitle>Cost Entries</CardTitle>
              <CardDescription>
                All cost entries for this project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CostEntriesTable
                entries={project.costEntries}
                phases={project.phases}
                currency={project.currency}
                onDelete={fetchProject}
                disabled={isCompleted}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="phases">
          <Card>
            <CardHeader>
              <CardTitle>SDLC Phases</CardTitle>
              <CardDescription>
                Project phases and their allocations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {project.phases.map((phase) => (
                  <div
                    key={phase.id}
                    className="flex items-center justify-between p-4 rounded-lg border"
                  >
                    <div>
                      <h4 className="font-medium">{phase.name}</h4>
                      {phase.notes && (
                        <p className="text-sm text-muted-foreground">{phase.notes}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {phase.costEntries.length} entries
                      </p>
                      {phase.plannedAllocation && (
                        <p className="font-medium">
                          {formatCurrency(phase.plannedAllocation, project.currency)} allocated
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {isCompleted && (
          <TabsContent value="report">
            <Card>
              <CardHeader>
                <CardTitle>Final Project Report</CardTitle>
                <CardDescription>
                  Summary of project budget and actual costs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-medium text-muted-foreground">Project Details</h4>
                    <div className="space-y-1">
                      <p><span className="text-muted-foreground">Name:</span> {project.name}</p>
                      {project.description && (
                        <p><span className="text-muted-foreground">Description:</span> {project.description}</p>
                      )}
                      <p><span className="text-muted-foreground">Completed:</span> {new Date(project.completedAt!).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-muted-foreground">Budget Summary</h4>
                    <div className="space-y-1">
                      <p><span className="text-muted-foreground">Total Budget:</span> {formatCurrency(project.budgetTotal, project.currency)}</p>
                      <p><span className="text-muted-foreground">Total Spent:</span> {formatCurrency(metrics.totalActual, project.currency)}</p>
                      <p>
                        <span className="text-muted-foreground">Final Status:</span>{" "}
                        <span className={metrics.isOverBudget ? 'text-destructive' : 'text-green-600'}>
                          {metrics.isOverBudget
                            ? `Over budget by ${formatCurrency(metrics.overAmount, project.currency)}`
                            : `Under budget by ${formatCurrency(metrics.remainingBudget, project.currency)}`}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium text-muted-foreground mb-4">Phase Breakdown</h4>
                  <PhaseTable phases={metrics.phases} currency={project.currency} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
