import { redirect } from "next/navigation";

// Demo mode - skip authentication
const DEMO_MODE = true;

export default async function Home() {
  // In demo mode, go directly to projects
  if (DEMO_MODE) {
    redirect("/projects");
  }

  // When database is connected, check auth
  redirect("/login");
}
