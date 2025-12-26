import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-data";

const DEMO_MODE = true;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (DEMO_MODE) {
      const project = mockDb.getProject(id);
      if (!project) {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }
      return NextResponse.json(project);
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (DEMO_MODE) {
      const project = mockDb.getProject(id);
      if (!project) {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }

      if (project.status === "COMPLETED") {
        return NextResponse.json(
          { error: "Cannot edit a completed project" },
          { status: 400 }
        );
      }

      const updated = mockDb.updateProject(id, {
        ...body,
        budgetTotal: body.budgetTotal ? parseFloat(body.budgetTotal) : undefined,
        startDate: body.startDate ? new Date(body.startDate) : undefined,
        endDate: body.endDate ? new Date(body.endDate) : undefined,
      });
      return NextResponse.json(updated);
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (DEMO_MODE) {
      const deleted = mockDb.deleteProject(id);
      if (!deleted) {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }
      return NextResponse.json({ message: "Project deleted successfully" });
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
