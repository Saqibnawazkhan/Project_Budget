// Mock data for testing without database

export const mockUser = {
  id: "user-1",
  name: "Test User",
  email: "test@example.com",
  role: "PM",
};

type Phase = {
  id: string;
  name: string;
  orderIndex: number;
  plannedAllocation: number | null;
  notes: string | null;
  projectId: string;
  startDate: Date | null;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

type CostEntry = {
  id: string;
  phaseId: string;
  projectId: string;
  entryDate: Date;
  amount: number;
  entryType: "PLANNED" | "ACTUAL";
  category: "LABOR" | "TOOLS" | "CLOUD" | "VENDOR" | "MISC" | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export const mockPhases: Phase[] = [
  { id: "phase-1", name: "Requirements", orderIndex: 0, plannedAllocation: 5000, notes: null, projectId: "project-1", startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
  { id: "phase-2", name: "Design", orderIndex: 1, plannedAllocation: 8000, notes: null, projectId: "project-1", startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
  { id: "phase-3", name: "Development", orderIndex: 2, plannedAllocation: 25000, notes: null, projectId: "project-1", startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
  { id: "phase-4", name: "Testing", orderIndex: 3, plannedAllocation: 10000, notes: null, projectId: "project-1", startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
  { id: "phase-5", name: "Deployment", orderIndex: 4, plannedAllocation: 5000, notes: null, projectId: "project-1", startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
  { id: "phase-6", name: "Maintenance", orderIndex: 5, plannedAllocation: 7000, notes: null, projectId: "project-1", startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
];

export const mockCostEntries: CostEntry[] = [
  // Requirements phase entries
  { id: "entry-1", phaseId: "phase-1", projectId: "project-1", entryDate: new Date("2024-01-05"), amount: 2000, entryType: "PLANNED", category: "LABOR", notes: "Initial planning", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-2", phaseId: "phase-1", projectId: "project-1", entryDate: new Date("2024-01-10"), amount: 2500, entryType: "ACTUAL", category: "LABOR", notes: "Requirements gathering", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-3", phaseId: "phase-1", projectId: "project-1", entryDate: new Date("2024-01-15"), amount: 3000, entryType: "PLANNED", category: "LABOR", notes: "Documentation", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-4", phaseId: "phase-1", projectId: "project-1", entryDate: new Date("2024-01-20"), amount: 2800, entryType: "ACTUAL", category: "LABOR", notes: "Stakeholder meetings", createdAt: new Date(), updatedAt: new Date() },

  // Design phase entries
  { id: "entry-5", phaseId: "phase-2", projectId: "project-1", entryDate: new Date("2024-02-01"), amount: 4000, entryType: "PLANNED", category: "LABOR", notes: "UI/UX Design", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-6", phaseId: "phase-2", projectId: "project-1", entryDate: new Date("2024-02-05"), amount: 3500, entryType: "ACTUAL", category: "LABOR", notes: "Wireframes", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-7", phaseId: "phase-2", projectId: "project-1", entryDate: new Date("2024-02-10"), amount: 4000, entryType: "PLANNED", category: "TOOLS", notes: "Design tools", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-8", phaseId: "phase-2", projectId: "project-1", entryDate: new Date("2024-02-15"), amount: 4200, entryType: "ACTUAL", category: "LABOR", notes: "Prototyping", createdAt: new Date(), updatedAt: new Date() },

  // Development phase entries
  { id: "entry-9", phaseId: "phase-3", projectId: "project-1", entryDate: new Date("2024-03-01"), amount: 10000, entryType: "PLANNED", category: "LABOR", notes: "Backend development", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-10", phaseId: "phase-3", projectId: "project-1", entryDate: new Date("2024-03-10"), amount: 8000, entryType: "ACTUAL", category: "LABOR", notes: "API development", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-11", phaseId: "phase-3", projectId: "project-1", entryDate: new Date("2024-03-15"), amount: 15000, entryType: "PLANNED", category: "LABOR", notes: "Frontend development", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-12", phaseId: "phase-3", projectId: "project-1", entryDate: new Date("2024-03-20"), amount: 12000, entryType: "ACTUAL", category: "LABOR", notes: "UI implementation", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-13", phaseId: "phase-3", projectId: "project-1", entryDate: new Date("2024-03-25"), amount: 2000, entryType: "ACTUAL", category: "CLOUD", notes: "AWS services", createdAt: new Date(), updatedAt: new Date() },

  // Testing phase entries
  { id: "entry-14", phaseId: "phase-4", projectId: "project-1", entryDate: new Date("2024-04-01"), amount: 5000, entryType: "PLANNED", category: "LABOR", notes: "Unit testing", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-15", phaseId: "phase-4", projectId: "project-1", entryDate: new Date("2024-04-10"), amount: 4500, entryType: "ACTUAL", category: "LABOR", notes: "QA testing", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-16", phaseId: "phase-4", projectId: "project-1", entryDate: new Date("2024-04-15"), amount: 5000, entryType: "PLANNED", category: "TOOLS", notes: "Testing tools", createdAt: new Date(), updatedAt: new Date() },
  { id: "entry-17", phaseId: "phase-4", projectId: "project-1", entryDate: new Date("2024-04-20"), amount: 3000, entryType: "ACTUAL", category: "LABOR", notes: "Bug fixes", createdAt: new Date(), updatedAt: new Date() },
];

type Project = {
  id: string;
  name: string;
  description: string | null;
  budgetTotal: number;
  currency: string;
  status: "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED";
  startDate: Date | null;
  endDate: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  ownerId: string;
  phases: (Phase & { costEntries: CostEntry[] })[];
  costEntries: (CostEntry & { phase: Phase })[];
};

export const mockProjects: Project[] = [
  {
    id: "project-1",
    name: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration",
    budgetTotal: 60000,
    currency: "USD",
    status: "ACTIVE",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-06-30"),
    completedAt: null,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date(),
    ownerId: "user-1",
    phases: mockPhases.map(phase => ({
      ...phase,
      costEntries: mockCostEntries.filter(e => e.phaseId === phase.id),
    })),
    costEntries: mockCostEntries.map(entry => ({
      ...entry,
      phase: mockPhases.find(p => p.id === entry.phaseId)!,
    })),
  },
  {
    id: "project-2",
    name: "Mobile App Redesign",
    description: "Redesign of existing mobile application",
    budgetTotal: 35000,
    currency: "USD",
    status: "DRAFT",
    startDate: null,
    endDate: null,
    completedAt: null,
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date(),
    ownerId: "user-1",
    phases: [],
    costEntries: [],
  },
  {
    id: "project-3",
    name: "Internal CRM System",
    description: "Customer relationship management tool",
    budgetTotal: 45000,
    currency: "USD",
    status: "COMPLETED",
    startDate: new Date("2023-06-01"),
    endDate: new Date("2023-12-15"),
    completedAt: new Date("2023-12-15"),
    createdAt: new Date("2023-06-01"),
    updatedAt: new Date(),
    ownerId: "user-1",
    phases: [],
    costEntries: [],
  },
];

// In-memory store for demo mode
let projectsStore = [...mockProjects];
let entriesStore: CostEntry[] = [...mockCostEntries];
let phasesStore: Phase[] = [...mockPhases];

let nextProjectId = 4;
let nextEntryId = 20;
let nextPhaseId = 10;

export const mockDb = {
  getProjects: () => {
    return projectsStore.map(p => ({
      ...p,
      phases: phasesStore
        .filter(ph => ph.projectId === p.id)
        .map(phase => ({
          ...phase,
          costEntries: entriesStore.filter(e => e.phaseId === phase.id),
        })),
      costEntries: entriesStore
        .filter(e => e.projectId === p.id)
        .map(entry => ({
          ...entry,
          phase: phasesStore.find(ph => ph.id === entry.phaseId)!,
        })),
    }));
  },

  getProject: (id: string) => {
    const project = projectsStore.find(p => p.id === id);
    if (!project) return null;

    const phases = phasesStore
      .filter(ph => ph.projectId === id)
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map(phase => ({
        ...phase,
        costEntries: entriesStore.filter(e => e.phaseId === phase.id),
      }));

    const costEntries = entriesStore
      .filter(e => e.projectId === id)
      .map(entry => ({
        ...entry,
        phase: phasesStore.find(p => p.id === entry.phaseId)!,
      }));

    return { ...project, phases, costEntries };
  },

  createProject: (data: { name: string; description?: string; budgetTotal: number; currency: string; status: string; startDate?: Date | null; endDate?: Date | null }) => {
    const id = `project-${nextProjectId++}`;
    const defaultPhases: Phase[] = [
      { id: `phase-${nextPhaseId++}`, name: "Requirements", orderIndex: 0, plannedAllocation: null, notes: null, projectId: id, startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
      { id: `phase-${nextPhaseId++}`, name: "Design", orderIndex: 1, plannedAllocation: null, notes: null, projectId: id, startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
      { id: `phase-${nextPhaseId++}`, name: "Development", orderIndex: 2, plannedAllocation: null, notes: null, projectId: id, startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
      { id: `phase-${nextPhaseId++}`, name: "Testing", orderIndex: 3, plannedAllocation: null, notes: null, projectId: id, startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
      { id: `phase-${nextPhaseId++}`, name: "Deployment", orderIndex: 4, plannedAllocation: null, notes: null, projectId: id, startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
      { id: `phase-${nextPhaseId++}`, name: "Maintenance", orderIndex: 5, plannedAllocation: null, notes: null, projectId: id, startDate: null, endDate: null, createdAt: new Date(), updatedAt: new Date() },
    ];

    phasesStore.push(...defaultPhases);

    const project = {
      id,
      name: data.name,
      description: data.description || null,
      budgetTotal: data.budgetTotal,
      currency: data.currency,
      status: data.status as "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED",
      startDate: data.startDate || null,
      endDate: data.endDate || null,
      completedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      ownerId: "user-1",
      phases: defaultPhases.map(p => ({ ...p, costEntries: [] as CostEntry[] })),
      costEntries: [] as (CostEntry & { phase: Phase })[],
    };

    projectsStore.push(project);
    return project;
  },

  updateProject: (id: string, data: Partial<{ name: string; description: string; budgetTotal: number; currency: string; status: "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED"; startDate: Date | null; endDate: Date | null }>) => {
    const index = projectsStore.findIndex(p => p.id === id);
    if (index === -1) return null;

    projectsStore[index] = { ...projectsStore[index], ...data, updatedAt: new Date() } as Project;
    return mockDb.getProject(id);
  },

  completeProject: (id: string) => {
    const index = projectsStore.findIndex(p => p.id === id);
    if (index === -1) return null;

    projectsStore[index] = {
      ...projectsStore[index],
      status: "COMPLETED",
      completedAt: new Date(),
      updatedAt: new Date(),
    };
    return mockDb.getProject(id);
  },

  deleteProject: (id: string) => {
    const index = projectsStore.findIndex(p => p.id === id);
    if (index === -1) return false;

    projectsStore.splice(index, 1);
    entriesStore = entriesStore.filter(e => e.projectId !== id);
    phasesStore = phasesStore.filter(p => p.projectId !== id);
    return true;
  },

  createCostEntry: (data: { projectId: string; phaseId: string; entryDate: Date; amount: number; entryType: "PLANNED" | "ACTUAL"; category?: string | null; notes?: string }) => {
    const id = `entry-${nextEntryId++}`;
    const entry: CostEntry = {
      id,
      projectId: data.projectId,
      phaseId: data.phaseId,
      entryDate: data.entryDate,
      amount: data.amount,
      entryType: data.entryType,
      category: (data.category as CostEntry["category"]) || null,
      notes: data.notes || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    entriesStore.push(entry);
    return { ...entry, phase: phasesStore.find(p => p.id === data.phaseId)! };
  },

  deleteCostEntry: (id: string) => {
    const index = entriesStore.findIndex(e => e.id === id);
    if (index === -1) return false;

    entriesStore.splice(index, 1);
    return true;
  },

  getPhases: (projectId: string) => {
    return phasesStore.filter(p => p.projectId === projectId);
  },
};
