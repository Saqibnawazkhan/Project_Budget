import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-data";

const DEMO_MODE = true;

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (DEMO_MODE) {
      // For demo mode, just return success
      return NextResponse.json({ id, ...body });
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error updating cost entry:", error);
    return NextResponse.json(
      { error: "Failed to update cost entry" },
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
      const deleted = mockDb.deleteCostEntry(id);
      if (!deleted) {
        return NextResponse.json({ error: "Cost entry not found" }, { status: 404 });
      }
      return NextResponse.json({ message: "Cost entry deleted successfully" });
    }

    return NextResponse.json({ error: "Database not connected" }, { status: 500 });
  } catch (error) {
    console.error("Error deleting cost entry:", error);
    return NextResponse.json(
      { error: "Failed to delete cost entry" },
      { status: 500 }
    );
  }
}
