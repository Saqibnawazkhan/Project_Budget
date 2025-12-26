import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-data";

// Demo mode - using mock data instead of database
const DEMO_MODE = true;

export async function GET() {
  try {
    if (DEMO_MODE) {
      const projects = mockDb.getProjects();
      return NextResponse.json(projects);
    }

    // Database code would go here when connected
    return NextResponse.json([]);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (DEMO_MODE) {
      const project = mockDb.createProject({
        name: body.name,
        description: body.description,
        budgetTotal: parseFloat(body.budgetTotal),
        currency: body.currency || "USD",
        status: body.status || "DRAFT",
        startDate: body.startDate ? new Date(body.startDate) : null,
        endDate: body.endDate ? new Date(body.endDate) : null,
      });
      return NextResponse.json(project, { status: 201 });
    }

    // Database code would go here when connected
    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
