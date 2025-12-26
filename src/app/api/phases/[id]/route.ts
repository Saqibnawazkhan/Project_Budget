import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { phaseSchema } from "@/lib/validations";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const existingPhase = await prisma.phase.findFirst({
      where: { id },
      include: {
        project: true,
      },
    });

    if (!existingPhase || existingPhase.project.ownerId !== session.user.id) {
      return NextResponse.json({ error: "Phase not found" }, { status: 404 });
    }

    if (existingPhase.project.status === "COMPLETED") {
      return NextResponse.json(
        { error: "Cannot edit phases in a completed project" },
        { status: 400 }
      );
    }

    const validatedData = phaseSchema.partial().parse({
      ...body,
      plannedAllocation: body.plannedAllocation ? parseFloat(body.plannedAllocation) : undefined,
      startDate: body.startDate ? new Date(body.startDate) : undefined,
      endDate: body.endDate ? new Date(body.endDate) : undefined,
    });

    const phase = await prisma.phase.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json(phase);
  } catch (error) {
    console.error("Error updating phase:", error);
    return NextResponse.json(
      { error: "Failed to update phase" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const existingPhase = await prisma.phase.findFirst({
      where: { id },
      include: {
        project: true,
        costEntries: true,
      },
    });

    if (!existingPhase || existingPhase.project.ownerId !== session.user.id) {
      return NextResponse.json({ error: "Phase not found" }, { status: 404 });
    }

    if (existingPhase.project.status === "COMPLETED") {
      return NextResponse.json(
        { error: "Cannot delete phases from a completed project" },
        { status: 400 }
      );
    }

    if (existingPhase.costEntries.length > 0) {
      return NextResponse.json(
        { error: "Cannot delete a phase with cost entries. Please delete or move the entries first." },
        { status: 400 }
      );
    }

    await prisma.phase.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Phase deleted successfully" });
  } catch (error) {
    console.error("Error deleting phase:", error);
    return NextResponse.json(
      { error: "Failed to delete phase" },
      { status: 500 }
    );
  }
}
