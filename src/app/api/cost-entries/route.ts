import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-data";

const DEMO_MODE = true;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (DEMO_MODE) {
      const project = mockDb.getProject(body.projectId);
      if (!project) {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }

      if (project.status === "COMPLETED") {
        return NextResponse.json(
          { error: "Cannot add entries to a completed project" },
          { status: 400 }
        );
      }

      const costEntry = mockDb.createCostEntry({
        projectId: body.projectId,
        phaseId: body.phaseId,
        entryDate: new Date(body.entryDate),
        amount: parseFloat(body.amount),
        entryType: body.entryType,
        category: body.category,
        notes: body.notes,
      });

      return NextResponse.json(costEntry, { status: 201 });
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error creating cost entry:", error);
    return NextResponse.json(
      { error: "Failed to create cost entry" },
      { status: 500 }
    );
  }
}
