import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-data";

const DEMO_MODE = true;

export async function POST(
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

      if (project.status === "COMPLETED") {
        return NextResponse.json(
          { error: "Project is already completed" },
          { status: 400 }
        );
      }

      const completed = mockDb.completeProject(id);
      return NextResponse.json(completed);
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error completing project:", error);
    return NextResponse.json(
      { error: "Failed to complete project" },
      { status: 500 }
    );
  }
}
