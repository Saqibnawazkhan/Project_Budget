import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { phaseSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { projectId, ...phaseData } = body;

    const project = await prisma.project.findFirst({
      where: {
        id: projectId,
        ownerId: session.user.id,
      },
      include: {
        phases: true,
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (project.status === "COMPLETED") {
      return NextResponse.json(
        { error: "Cannot add phases to a completed project" },
        { status: 400 }
      );
    }

    const maxOrderIndex = Math.max(...project.phases.map(p => p.orderIndex), -1);

    const validatedData = phaseSchema.parse({
      ...phaseData,
      orderIndex: phaseData.orderIndex ?? maxOrderIndex + 1,
      plannedAllocation: phaseData.plannedAllocation ? parseFloat(phaseData.plannedAllocation) : null,
      startDate: phaseData.startDate ? new Date(phaseData.startDate) : null,
      endDate: phaseData.endDate ? new Date(phaseData.endDate) : null,
    });

    const phase = await prisma.phase.create({
      data: {
        ...validatedData,
        projectId,
      },
    });

    return NextResponse.json(phase, { status: 201 });
  } catch (error) {
    console.error("Error creating phase:", error);
    return NextResponse.json(
      { error: "Failed to create phase" },
      { status: 500 }
    );
  }
}
