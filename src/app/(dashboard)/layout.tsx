import { Header } from "@/components/layout/header";
import { Toaster } from "@/components/ui/sonner";

// Demo mode - skip authentication check
const DEMO_MODE = true;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Skip auth check in demo mode
  if (!DEMO_MODE) {
    // Auth check would go here when connected to database
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container py-6">{children}</main>
      <Toaster />
    </div>
  );
}
